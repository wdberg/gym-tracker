# Gym Guide & Tracker

A trek-training workout tracker you can install on your phone. Gym and at-work strength days, easy runs, long runs, long walks and recovery days, with a log, progress stats and a separate 14-day kettlebell plan.

It is a web app that works offline and updates itself. It is live at <https://wdberg.github.io/gym-tracker/>, and syncs between your phone and tablet when you sign in (Setup → Sync across devices).

## Sync across devices

Sign in under **Setup** with your email and password. Your log, plan, colours and 14-day progress are stored in Supabase (project `gym-tracker`) and kept the same on every device you sign in on. Edits made on two devices are combined, also on the same day; where both changed the same thing, the device used last wins. Edits made offline sync when you're back online. Signing out affects only that device, and its log stays on it.

The first time you sign in on a new device, your account's plan and colours replace the ones on that device.

- Tables: `logs` (one row per day) and `settings` (plan, colours, 14-day progress). Row-level security means each account can only read and write its own rows.
- The key in `index.html` is Supabase's public anon key. It is safe to publish; the security rules above are what protect the data.
- The sync library is bundled in `vendor/supabase.js` (supabase-js 2.45.4, MIT licence) so the app keeps working offline.

## Features

- **Program length, 2 to 12 weeks.** Pick it in **Setup**, along with the start date. Run and walk targets and the weekly focus build up across whatever length you choose. Changing the length or start date never deletes what you have logged.
- **Workouts tab.** Ready-made workouts in Kettlebell, Calisthenics, Gym lifting, CrossFit style, Hyrox, Mobility & stretching, Running & walking, Cycling, Swimming and Hiking, plus 10 quick sessions, 6 yoga flows and the 14-day plan. **Build your own** from a list of about 440 exercises in those ten sections (including 50 each for kettlebell, calisthenics, gym lifting, mobility, running and walking, cycling, swimming, and hiking) (search, sets and reps, reorder), save it to **My workouts**, tick exercises off and log weights, mark it done (it then shows up in Today and Stats), or add it to your plan so it can go on a day of the week.
- **Workout styles.** Filter workouts by style, or pick one when you build your own: EMOM, E2MOM, E3MOM, AMRAP, For time, RFT, Chipper, Ladder, Tabata, Intervals, Death by and Hyrox simulation. Each gets its own timer with sounds and a spoken countdown, and saves your score. **What do the terms mean?** explains CrossFit and Hyrox words.
- **Guide tab.** Gym and at-work routines, and runs and walks. Exercises here and in Workouts have a **How to** button with position pictures or an effort chart, steps, a tip and a video link, or just the video link.
- **Timers.** A workout timer on Today (start, pause, finish & log fills in your minutes, adding to them if you train twice in a day; keeps the screen on) and a rest timer that starts when you tick off a strength exercise, with +15s and skip. Choose the sound it plays when rest is over (beep, chime, bell, boxing bell, whistle, buzzer or off) and its volume in Setup, along with the default rest time, auto-start and a spoken "3, 2, 1" countdown at the end of each rest, in a voice you choose from those on your device.
- **Music.** A button to open your Spotify playlist, set once and synced across devices.
- **Plan tab.**
  - *Routines*: add, rename, reorder and delete exercises in any routine, for both the gym version and the at-work version, and create new routines.
  - *Week*: choose what happens on each day of the week (any routine, a run, a long run, a long walk, recovery or rest).
  - *Runs & walks*: edit names, tips and the week-by-week targets.
- **Colours.** 8 preset themes, or choose the main colour, at-work colour, background, cards and text yourself. The original theme can follow your phone's light or dark mode, or stay fixed on one.
- **Auto update.** Every push to `main` redeploys the app, and installed copies update themselves the next time they are opened.
- **Backup.** Download, copy or import a backup of your log, plan, colours and 14-day progress under **Stats**, or download the log as a spreadsheet.

## Put your own copy online (one-time setup)

1. On GitHub, open the repo → **Settings → Pages** → under *Build and deployment* set **Source** to **GitHub Actions**.
2. Push to `main`. The **Deploy to GitHub Pages** workflow publishes the app at
   `https://<your-username>.github.io/gym-tracker/`.
3. Open that link on your phone and choose **Add to Home Screen** (iPhone: Share → Add to Home Screen; Android: ⋮ → Install app).

## Run it locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Files

| File | What it does |
| --- | --- |
| `index.html` | The whole app (layout, styles and logic) |
| `sw.js` | Service worker for offline use and auto-update |
| `vendor/supabase.js` | Supabase client used for sign-in and sync |
| `manifest.webmanifest`, `icons/` | Make the app installable |
| `.github/workflows/deploy.yml` | Publishes to GitHub Pages on every push to `main` |

When you release changes, bump `APP_VERSION` in `index.html` and `CACHE_VERSION` in `sw.js` to the same number. Setup shows it.

`icons/icon.svg` is the source of the PNG icons. iOS needs PNGs, so render them again (180, 192 and 512 pixels, square and without transparency) if you change it.
