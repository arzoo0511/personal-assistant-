# Arzoo OS

A daily checklist for learning AI. No timetable: each day takes the next unfinished steps, so nothing is ever "missed".

**Tabs:** Today, AI Skills, GRE, Projects, Master's, Progress. Settings and sync are behind the gear.

## Files

| File | What it holds |
| --- | --- |
| `js/data.js` | Skills, steps, links and the daily pattern. Edit this to change what you study. |
| `js/topics.js` | Topics for later skills |
| `js/gre.js` | The GRE path, from the first look to full tests |
| `js/career.js` | Interview practice, and the targets for each week and month |
| `js/lessons.js` | The exact video time, page or lesson for each step, and what a good answer mentions |
| `js/problems.js` | Coding problems: link, video and a one-line hint |
| `js/quiz.js` | Quick recall questions. Each unlocks when its step is finished |
| `js/words.js` | The GRE word deck: about 1,300 words, in themed sets of roughly ten |
| `js/store.js` | Saving, syncing, and bringing over data from the old site |
| `js/app.js` | The pages |
| `js/extras.js` | Focus screen, quick recall, words, voice recordings, treats and search |
| `sw.js` | Lets the site open without internet |
| `api/sync.js` | The small server function that keeps two devices matched |

There is nothing to install or build. When you change a file, raise `?v=13` in `index.html` so phones pick it up.

A finished step is remembered by its title. Add new steps freely, but don't rename finished ones.

## Turning on sync

1. In Vercel, open this project, then Storage, and add **Upstash for Redis** (free plan). Connect it to this project.
2. Redeploy the site.
3. On the site, open the gear and choose **Make a code**. Type the same code on your other device.

Everything is encrypted in the browser with that code before it is sent. Without storage connected, the site still works on each device by itself, and Settings has a backup button.

## Running it on a computer

`python -m http.server 8765` in this folder. Sync needs Vercel, so it stays off locally.

Voice recordings stay in the browser that made them. They aren't synced or included in backups.

## How the day is chosen

- `SIZES` in `js/data.js` lists what each kind of day contains.
- Start picks one idea, one thing to build, the words and one coding problem first, then whatever has waited longest (`inOrder` in `js/app.js`).
- `NEEDS` in `js/data.js` holds a project step back until its lesson is finished.
- Hard coding problems come after every pattern has been met once.
- The first day back after three or more days away is a short one.
- Words have their own row every day. Finishing them ticks it.
- GRE mistakes come back in the warm-up until they've been right three times.
- A skill counts as finished once its steps are done and there's a link and an explanation to show for it.

## Targets

- The day's target depends on the size of the day: `aim` in `SIZES`, `js/data.js`.
- The week's and month's targets are in `WEEK` and `MONTHS`, `js/career.js`. They count what's already ticked, so there's nothing extra to fill in.
- Unfinished goals from an earlier month stay open. Nothing is ever marked as missed.
- Saved jobs and applications live only in the browser and in encrypted sync. They're never in these files.
