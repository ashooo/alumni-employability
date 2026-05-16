const bcrypt = require('bcrypt');
const { getPrisma, getDatabaseSetupStatus } = require('../config/db');

const username = String(process.env.BOOTSTRAP_SUPERADMIN_USERNAME || '').trim();
const password = String(process.env.BOOTSTRAP_SUPERADMIN_PASSWORD || '');
const emailRaw = String(process.env.BOOTSTRAP_SUPERADMIN_EMAIL || '').trim();
const firstName = String(process.env.BOOTSTRAP_SUPERADMIN_FIRST_NAME || 'System').trim();
const lastName = String(process.env.BOOTSTRAP_SUPERADMIN_LAST_NAME || 'Superadmin').trim();

const fail = (message) => {
  console.error(message);
  process.exit(1);
};

const run = async () => {
  const setupStatus = getDatabaseSetupStatus();
  if (!setupStatus.ready) {
    fail(setupStatus.message);
  }

  if (!username) {
    fail('BOOTSTRAP_SUPERADMIN_USERNAME is required.');
  }

  if (!password || password.length < 8) {
    fail('BOOTSTRAP_SUPERADMIN_PASSWORD is required and must be at least 8 characters.');
  }

  const prisma = getPrisma();
  const email = emailRaw || null;

  const existingSuperadmin = await prisma.user.findFirst({
    where: { role: 'SUPERADMIN' },
    select: { id: true, username: true }
  });

  if (existingSuperadmin) {
    console.log(`Superadmin already exists (${existingSuperadmin.username}). Skipping bootstrap.`);
    return;
  }

  const conflictingUser = await prisma.user.findUnique({
    where: { username },
    select: { id: true, role: true }
  });

  if (conflictingUser) {
    fail(`Username "${username}" already exists with role ${conflictingUser.role}. Choose another username.`);
  }

  if (email) {
    const emailConflict = await prisma.user.findFirst({
      where: { email },
      select: { id: true, username: true }
    });

    if (emailConflict) {
      fail(`Email "${email}" is already used by "${emailConflict.username}".`);
    }
  }

  const passwordHash = await bcrypt.hash(password, 10);

  await prisma.user.create({
    data: {
      username,
      email,
      password_hash: passwordHash,
      role: 'SUPERADMIN',
      first_name: firstName || 'System',
      last_name: lastName || 'Superadmin',
      middle_name: null,
      suffix: null
    }
  });

  console.log(`Superadmin account created: ${username}`);
};

run()
  .catch((error) => {
    console.error('Failed to bootstrap superadmin:', error);
    process.exit(1);
  })
  .finally(async () => {
    const prisma = getPrisma();
    await prisma.$disconnect().catch(() => {});
  });
