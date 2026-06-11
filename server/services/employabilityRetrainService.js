const fs = require('fs');
const path = require('path');
const { getPrisma, getDatabaseSetupStatus } = require('../config/db');
const { runMlScript } = require('../utils/mlRunner');

const TRAINING_REPORT_PATH = path.resolve(
  __dirname,
  '../../ml/models/employability/training_report.json'
);

const DEFAULT_THRESHOLD = 25;
const DEFAULT_INTERVAL_MS = 60 * 60 * 1000; // 1 hour
const DEFAULT_TRAIN_TIMEOUT_MS = 15 * 60 * 1000; // 15 minutes

let schedulerHandle = null;
let retrainInProgress = false;

const parsePositiveInt = (value, fallback) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

const parseBoolean = (value, fallback) => {
  if (value === undefined || value === null || value === '') {
    return fallback;
  }

  const normalized = String(value).trim().toLowerCase();
  if (['1', 'true', 'yes', 'on'].includes(normalized)) return true;
  if (['0', 'false', 'no', 'off'].includes(normalized)) return false;
  return fallback;
};

const loadLastTrainedAt = () => {
  try {
    if (!fs.existsSync(TRAINING_REPORT_PATH)) {
      return new Date(0);
    }

    const raw = fs.readFileSync(TRAINING_REPORT_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    const trainedAt = new Date(parsed?.trained_at);
    return Number.isNaN(trainedAt.getTime()) ? new Date(0) : trainedAt;
  } catch (error) {
    console.warn('[Retrain] Failed to read training report timestamp:', error?.message || error);
    return new Date(0);
  }
};

const countNewEmployedSubmissions = async (sinceDate) => {
  const setup = getDatabaseSetupStatus();
  if (!setup.ready) {
    throw new Error(setup.message);
  }

  const prisma = getPrisma();
  return prisma.surveySubmission.count({
    where: {
      branch_path: 'EMPLOYED',
      status: 'COMPLETED',
      submitted_at: {
        gt: sinceDate
      }
    }
  });
};

const runRetrainIfNeeded = async () => {
  if (retrainInProgress) {
    return;
  }

  const threshold = parsePositiveInt(
    process.env.EMPLOYABILITY_RETRAIN_NEW_EMPLOYED_THRESHOLD,
    DEFAULT_THRESHOLD
  );
  const timeoutMs = parsePositiveInt(
    process.env.EMPLOYABILITY_RETRAIN_TIMEOUT_MS,
    DEFAULT_TRAIN_TIMEOUT_MS
  );

  const lastTrainedAt = loadLastTrainedAt();
  const newEmployedCount = await countNewEmployedSubmissions(lastTrainedAt);

  if (newEmployedCount < threshold) {
    console.log(
      `[Retrain] Skipped: ${newEmployedCount}/${threshold} new employed survey submissions since ${lastTrainedAt.toISOString()}.`
    );
    return;
  }

  retrainInProgress = true;
  console.log(
    `[Retrain] Triggered: ${newEmployedCount} new employed submissions reached threshold ${threshold}.`
  );

  try {
    const result = await runMlScript({
      scriptPath: 'training/employability/employability.py',
      timeoutMs
    });

    if (result.code !== 0) {
      console.error('[Retrain] Training failed:', result.stderr || result.stdout);
      return;
    }

    console.log('[Retrain] Training completed successfully.');
  } catch (error) {
    console.error('[Retrain] Training execution error:', error?.message || error);
  } finally {
    retrainInProgress = false;
  }
};

const startEmployabilityRetrainScheduler = () => {
  const enabled = parseBoolean(process.env.EMPLOYABILITY_RETRAIN_ENABLED, true);
  if (!enabled) {
    console.log('[Retrain] Scheduler disabled via EMPLOYABILITY_RETRAIN_ENABLED.');
    return;
  }

  if (schedulerHandle) {
    return;
  }

  const intervalMs = parsePositiveInt(
    process.env.EMPLOYABILITY_RETRAIN_CHECK_INTERVAL_MS,
    DEFAULT_INTERVAL_MS
  );

  console.log(
    `[Retrain] Scheduler started. Check interval: ${intervalMs}ms, threshold: ${parsePositiveInt(
      process.env.EMPLOYABILITY_RETRAIN_NEW_EMPLOYED_THRESHOLD,
      DEFAULT_THRESHOLD
    )}.`
  );

  runRetrainIfNeeded().catch((error) => {
    console.error('[Retrain] Initial check failed:', error?.message || error);
  });

  schedulerHandle = setInterval(() => {
    runRetrainIfNeeded().catch((error) => {
      console.error('[Retrain] Scheduled check failed:', error?.message || error);
    });
  }, intervalMs);
};

module.exports = {
  startEmployabilityRetrainScheduler,
  runRetrainIfNeeded
};

