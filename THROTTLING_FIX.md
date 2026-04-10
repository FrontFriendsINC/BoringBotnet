# Troubleshooting: Connection Throttled Error

## What's Happening?

Your server has **connection throttling** enabled. This means the server blocks multiple connection attempts from the same IP address if they happen too quickly.

**Current Status:**
- ✗ Server is whitelisting bots (need to contact admin)
- ✗ Server has aggressive per-IP throttling (30-60+ seconds between connections)

## Solutions

### Option 1: Contact Server Admin (Recommended)
Message: **unrealmicikcz12** (as shown in the kick message)

Ask them to:
1. **Whitelist your bots** - adds `Bot_1`, `Bot_2`, etc to the whitelist
2. **Reduce throttle timer** - or disable connection throttling for your bots
3. **Whitelist your IP** - some servers have IP-based whitelists

### Option 2: Increase spawn_delay (Temporary Fix)
Edit `bot.js` and increase `spawn_delay`:

```javascript
spawn_delay: 10000,  // 10 seconds between each bot (was 5 seconds)
```

Or even higher:
```javascript
spawn_delay: 30000,  // 30 seconds between each bot
```

**Trade-off:** Takes longer to spawn all 100 bots
- At 5s/bot = ~500 seconds (~8 minutes)
- At 10s/bot = ~1000 seconds (~16 minutes)
- At 30s/bot = ~3000 seconds (~50 minutes)

### Option 3: Reduce Bot Count
Start with fewer bots:
```javascript
bot_count: 20,  // Instead of 100
```

This is less aggressive and may bypass throttling faster.

### Option 4: Use Different Connection Methods
Some servers allow:
- **Connecting from different machines** (different IPs)
- **Using a proxy/VPN** (not recommended for legitimate use)
- **Staggering connections over time** (which we're already doing)

## Current Settings

Your bot.js now has:
```javascript
spawn_delay: 5000,           // 5 seconds between bot spawns
reconnect_delay: 10000,      // 10 second initial wait on throttle
max_reconnect_attempts: 5    // Try 5 times before giving up
```

## Testing

Try one of these:

**Test 1: Few bots with long delay**
```javascript
bot_count: 5,
spawn_delay: 30000,  // 30 seconds
```

**Test 2: Few bots, normal delay**
```javascript
bot_count: 10,
spawn_delay: 5000,
```

**Test 3: Just connect once**
```javascript
bot_count: 1,
```

Then gradually increase if it works!

## Understanding Throttling

The server tracks connection attempts **per IP address** (not per username). So even though you're creating different bot usernames, they're all coming from your computer's IP.

Server's throttle logic might be:
- Max 1 connection every 30 seconds from same IP
- OR Max 5 connections per minute from same IP
- OR Max 10 connections total, then wait 5 minutes
- etc.

## Still Having Issues?

1. Check with server admin about throttle settings
2. Verify whitelist status
3. Try with `bot_count: 1` to see if it's whitelist vs throttle issue
4. Check if there's a server status page or discord with configuration details
