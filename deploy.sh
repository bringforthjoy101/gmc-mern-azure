#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# deploy.sh — Build React + bundle into Express, then push to Azure
#
# Run this script from the repo root before every deployment:
#   chmod +x deploy.sh
#   ./deploy.sh
#
# What it does:
#   1. Installs client dependencies
#   2. Builds the React app for production (creates client/build/)
#   3. Copies the build output into server/public/
#      (Express serves static files from this directory)
#   4. Installs server dependencies
#   5. Commits and pushes to Azure (or GitHub, whichever remote is configured)
# ─────────────────────────────────────────────────────────────────────────────

set -e   # exit immediately on any error

echo "────────────────────────────────────────────────────────────"
echo "  Step 1 — Install React dependencies"
echo "────────────────────────────────────────────────────────────"
cd client
npm install

echo ""
echo "────────────────────────────────────────────────────────────"
echo "  Step 2 — Build React for production"
echo "────────────────────────────────────────────────────────────"
npm run build

echo ""
echo "────────────────────────────────────────────────────────────"
echo "  Step 3 — Copy build into server/public/"
echo "────────────────────────────────────────────────────────────"
cd ..
rm -rf server/public
cp -r client/build server/public
echo "  ✅  server/public/ updated"

echo ""
echo "────────────────────────────────────────────────────────────"
echo "  Step 4 — Install server dependencies"
echo "────────────────────────────────────────────────────────────"
cd server
npm install
cd ..

echo ""
echo "────────────────────────────────────────────────────────────"
echo "  Step 5 — Commit and push to remote"
echo "────────────────────────────────────────────────────────────"
git add -A
git commit -m "Deploy: production build $(date '+%Y-%m-%d %H:%M')" || echo "  (nothing to commit)"
git push

echo ""
echo "════════════════════════════════════════════════════════════"
echo "  ✅  Deploy script complete"
echo "  👉  Check Azure Portal → App Service → Overview for URL"
echo "════════════════════════════════════════════════════════════"
