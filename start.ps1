$ErrorActionPreference = "Stop"

if (-not (Test-Path "server/.env")) {
  throw "server/.env not found. Run .\setup.ps1 first."
}

npm run dev
