# Placement Season

A three-minute browser game about one day of an engineering placement season. Built for Larpathon 2026.

Play it: https://didaco97.github.io/placement-season/

## What it does

You are a final-year engineering student. It is 9 AM. Three roles are open, each with its own deadline, and the day is the only thing you cannot get back.

- **Applications.** Each one costs 18 energy and 20 minutes of the day. Clearing a role before its deadline counts as an opportunity closed. Let the deadline pass and the role is gone, and your morale takes the hit.
- **Rejections.** They land on their own timer, 14 to 22 seconds apart, and cost 6 morale each. You cannot apply your way out of them.
- **Assessments.** Three open during the day (11:00, 13:40, 16:20) with their own countdown. Sitting one costs energy and up to 90 minutes of the day, and blocks every other application until it ends. Miss one and you lose 14 morale.
- **Chai.** Buys morale with 30 minutes of the day, with diminishing returns.
- **Sleep.** Energy back to full and a little morale, for three hours. Every deadline keeps moving while you sleep.

The run ends at midnight or when morale hits zero. The HUD is the clock, time left, energy, morale and opportunities closed.

## The twist

Most student games about placements are about ambition. This one is about the queue. The queue refills: clear a role and another takes its place, so the only real decision is what to spend the day on and what to let go. Energy, morale and time are three currencies and every action spends at least two of them. Sleeping is the strongest move in the game and also the most expensive, because the day does not stop while you do.

The company names and role titles are real ones from one placement season in 2026. Nothing else about those applications is in the game.

## The scoring

One point per opportunity closed: a role cleared before its deadline, or an assessment sat and finished. Ten points is a clean day and the win state. The end screen reports opportunities closed, rejections absorbed, roles missed, assessments sat and assessments missed. Morale hitting zero ends the run wherever it is, with whatever score you had.

## How the puzzles are checked

There are no puzzles in this game, so nothing here is puzzle-checked. What is checked is the economy, and it is checked by playing:

- Every mechanic runs through the same game loop, and the loop was played end to end in a real browser at phone size and at desktop size before each build.
- The scoring, energy, morale and clock paths were exercised directly: batch deadline expiry, an assessment opening and expiring while the queue was full, sleeping through a deadline, burnout, and the midnight win.
- One real bug was found this way and fixed: after a batch of deadlines expired at once, the queue could briefly show zero roles, because replacements were only spawned once expired cards had animated out. The queue now refills the moment a role leaves.

## Free models used

None. The game is hand-written HTML, CSS and JavaScript in one file. No framework, no build step, no external fonts, no CDN, no API calls, no model inference at runtime or at build time. Sound is synthesised in the browser with the Web Audio API, so the whole game is one file that works offline once loaded.

## Known limits

- One day is one run, about three minutes, and there is no save or progression between runs.
- The rejection cadence is random, not modelled on real reply rates.
- The queue is capped at three visible roles so a phone screen stays readable; a real season runs dozens at once.
- Tested in Chrome and Safari at phone and desktop sizes. No touch gestures beyond tapping.

## Run it

Open `index.html` in a browser. That is the whole build. To serve it locally, `python3 -m http.server` in this folder.

## Built with

HTML5, CSS3, JavaScript, Web Audio API, GitHub Pages. No libraries.

## Built by

Dhiraj Dahale, for Larpathon 2026.
