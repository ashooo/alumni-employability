$ErrorActionPreference = "Stop"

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

@"
BOOTSTRAP_SUPERADMIN_USERNAME=$superadminUsername
BOOTSTRAP_SUPERADMIN_PASSWORD=$superadminPassword
BOOTSTRAP_SUPERADMIN_EMAIL=$superadminEmail
"@ | Set-Content .env.docker

Write-Host "Created .env.docker for Docker bootstrap."
Write-Host "Starting Docker containers..."
docker compose --env-file .env.docker up -d

Write-Host "Done. Frontend: http://localhost:5173 | Backend: http://localhost:5000"
