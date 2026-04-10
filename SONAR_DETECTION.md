# Sonar Anti-Bot Detection

## What's Happening

The server `huhnsmp.com:25560` is running **Sonar** anti-bot protection, which:

✓ Successfully connects bots to the server  
✗ Detects that connections are automatedMineflayer bots  
✗ Kicks bots with verification challenges

## Kick Messages

**First bot attempt:**
```
You have failed the bot verification.
```

**Subsequent attempts (IP temporary ban):**
```
You are currently denied from entering the server.
Please wait a few minutes to be able to join the server again.
```

**Discord:** https://jonesdev.xyz/discord/

## Your Options

### Option 1: Contact Server Admin (Recommended)
Message the admins and ask to:
- Whitelist your bot accounts
- Disable Sonar for your bots
- Get access to a bot testing area

### Option 2: Wait & Retry Later
Sonar temporarily blocks IPs after too many failed attempts. Options:
- Wait 30+ minutes before trying again
- Use a different internet connection/IP
- Use a VPN (may trigger more blocks)

### Option 3: Use a Different Server
Find a server without anti-bot protection, or one that:
- Allows bot testing
- Has bot-friendly policies
- Whitelists bots

### Option 4: Understand Bot Detection

Sonar detects bots by looking for:
- Suspicious movement patterns
- Chat behavior patterns
- Connection patterns (multiple accounts same IP)
- Client modifications (Mineflayer sends different packets than real client)

It's **very difficult** to bypass modern anti-bot (Sonar, Geyser, etc.) without significant reverse engineering.

## Current Status

✓ Configuration is correct  
✓ Version 1.21.1 works  
✓ Port 25560 is accessible  
✗ Server blocks bot activity (intended security feature)

**Recommendation:** Contact server admin or use a test server.
