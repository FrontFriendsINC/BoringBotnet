#!/bin/bash
# Quick setup script for Windows

echo "Mineflayer Bot Farm - Quick Setup"
echo "=================================="
echo ""
echo "This script will help you set up the bot farm."
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "[ERROR] Node.js/npm is not installed!"
    echo "Please download and install Node.js from: https://nodejs.org/"
    pause
    exit 1
fi

echo "[✓] Node.js is installed: $(node --version)"
echo "[✓] npm is installed: $(npm --version)"
echo ""

# Install dependencies
echo "[SETUP] Installing mineflayer dependency..."
npm install

if [ $? -eq 0 ]; then
    echo ""
    echo "[✓] Installation complete!"
    echo ""
    echo "Next steps:"
    echo "1. Edit bot.js and change CONFIG.server.host to your server IP"
    echo "2. Set CONFIG.bot_count to the number of bots you want"
    echo "3. Run: npm start"
    echo ""
else
    echo "[ERROR] Installation failed!"
    exit 1
fi
