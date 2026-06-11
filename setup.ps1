$ErrorActionPreference = "Stop"

Write-Host "[1/6] Checking required tools..."
$tools = @("node", "npm", "python")
foreach ($tool in $tools) {
  if (-not (Get-Command $tool -ErrorAction SilentlyContinue)) {
    throw "Missing required tool: $tool"
  }
}

if (-not (Test-Path "server/.env")) {
  Write-Host "[2/6] Creating server/.env from template values..."
@'
PORT=5000
DATABASE_URL="mysql://root:password@localhost:3306/alumni_tracer_refactor"
JWT_SECRET="replace-with-a-secure-random-string"
EMAIL_USER="your-gmail@gmail.com"
EMAIL_PASS="your-gmail-app-password"
'@ | Set-Content "server/.env"
  Write-Host "Created server/.env. Update credentials before running in shared environments."
} else {
  Write-Host "[2/6] server/.env already exists, keeping current values."
}

Write-Host "[3/6] Installing frontend and backend dependencies..."
npm run install:all

Write-Host "[4/6] Generating Prisma client..."
Push-Location server
npm run prisma:generate

Write-Host "[5/6] Applying DB migrations (no seed)..."
npm run prisma:migrate:deploy
Pop-Location

Write-Host "[6/6] Bootstrap initial superadmin account..."
$superadminUsername = Read-Host "Enter superadmin username"
$superadminEmail = Read-Host "Enter superadmin email (optional)"
$securePassword = Read-Host "Enter superadmin password (min 8 chars)" -AsSecureString
$securePasswordConfirm = Read-Host "Confirm superadmin password" -AsSecureString

$bstr = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($securePassword)
$bstrConfirm = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($securePasswordConfirm)
try {
  $superadminPassword = [System.Runtime.InteropServices.Marshal]::PtrToStringBSTR($bstr)
  $superadminPasswordConfirm = [System.Runtime.InteropServices.Marshal]::PtrToStringBSTR($bstrConfirm)
} finally {
  [System.Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)
  [System.Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstrConfirm)
}

if (-not $superadminUsername) {
  throw "Superadmin username is required."
}

if ($superadminPassword -ne $superadminPasswordConfirm) {
  throw "Superadmin password confirmation does not match."
}

if ($superadminPassword.Length -lt 8) {
  throw "Superadmin password must be at least 8 characters."
}

$env:BOOTSTRAP_SUPERADMIN_USERNAME = $superadminUsername
$env:BOOTSTRAP_SUPERADMIN_PASSWORD = $superadminPassword
$env:BOOTSTRAP_SUPERADMIN_EMAIL = $superadminEmail

Push-Location server
node scripts/bootstrap_superadmin.js
Pop-Location

Remove-Item Env:BOOTSTRAP_SUPERADMIN_USERNAME -ErrorAction SilentlyContinue
Remove-Item Env:BOOTSTRAP_SUPERADMIN_PASSWORD -ErrorAction SilentlyContinue
Remove-Item Env:BOOTSTRAP_SUPERADMIN_EMAIL -ErrorAction SilentlyContinue

Write-Host "Setup complete."
Write-Host "Run .\start.ps1 to launch frontend + backend."
