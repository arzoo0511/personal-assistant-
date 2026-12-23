# Arzoo OS

A daily checklist for learning AI. No timetable: each day takes the next unfinished steps, so nothing is ever "missed".

**Tabs:** Today, AI Skills, GRE, Projects, Master's, Progress. Settings and sync are behind the gear.

## Files

| File | What it holds |
| --- | --- |
| `js/data.js` | Skills, steps, links and the daily pattern. Edit this to change what you study. |
| `js/topics.js` | Topics for later skills |
| `js/lessons.js` | The exact video time, page or lesson for each step, and what a good answer mentions |
| `js/problems.js` | Coding problems: link, video and a one-line hint |
| `js/quiz.js` | Quick recall questions. Each unlocks when its step is finished |
| `js/words.js` | The GRE word deck |
| `js/store.js` | Saving, syncing, and bringing over data from the old site |
| `js/app.js` | The pages |
| `js/extras.js` | Focus screen, quick recall, words, voice recordings, treats and search |
| `sw.js` | Lets the site open without internet |
| `api/sync.js` | The small server function that keeps two devices matched |

There is nothing to install or build. When you change a file, raise `?v=11` in `index.html` so phones pick it up.

A finished step is remembered by its title. Add new steps freely, but don't rename finished ones.

## Turning on sync

1. In Vercel, open this project, then Storage, and add **Upstash for Redis** (free plan). Connect it to this project.
2. Redeploy the site.
3. On the site, open the gear and choose **Make a code**. Type the same code on your other device.

Everything is encrypted in the browser with that code before it is sent. Without storage connected, the site still works on each device by itself, and Settings has a backup button.

## Running it on a computer

`python -m http.server 8765` in this folder. Sync needs Vercel, so it stays off locally.

Voice recordings stay in the browser that made them. They aren't synced or included in backups.
