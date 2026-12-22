# Larpathon 2026 submission: Placement Season

Paste-ready, in the order Devpost asks for it.

## Project name

Placement Season

## Tagline

One day of an engineering placement season, as a game: deadlines, rejections, assessments, and a morale bar.

## Built with

HTML5, JavaScript, CSS3, Web Audio API, single-file web app, no dependencies, GitHub Pages.

## Try it out

https://didaco97.github.io/placement-season/

## Repository

https://github.com/didaco97/placement-season

## Demo video

60-90 seconds, with narration. Upload to YouTube as public so it embeds for judges. The file is `placement-season-demo-voiced.mp4` (67 seconds, 1280x720).

## Story

### What it is

Placement Season is a three-minute browser game about one day of an engineering placement season. You are a final-year student at 9 AM with three roles open, each with a deadline, and a day that only runs out. Every application costs 18 energy and 20 minutes. Rejections land on their own timer and cost morale. Assessments open with their own countdown, and sitting one blocks every other application until it ends. Chai buys morale with time, sleep refills energy while the deadlines keep moving, and the run ends at midnight or when morale hits zero. The score is how many real opportunities you closed.

### The twist

The game is not about ambition, it is about the queue. The queue refills faster than you can clear it, so the only real decision is what to spend the day on and what to let go. Energy, morale and time are three currencies and every action spends at least two of them. Sleeping is the strongest move and the most expensive, because the day does not stop while you do. The company names and role titles are real ones from one placement season in 2026; nothing else about those applications is in the game.

### How I made it and checked it

One hand-written HTML file: no framework, no build step, no CDN, no fonts, no API calls, no models. The day is a small simulation (clock, energy, morale, queue, assessment scheduler, rejection timer) drawn as DOM and CSS, with sound synthesised in the browser through the Web Audio API, so the whole game is one file that works offline once loaded.

I checked it by playing it, not by reading it. Every build was played end to end in a real browser at phone size (390x844) and at desktop size, and the paths that matter were driven directly: a batch of deadlines expiring at once, an assessment opening and expiring while the queue was full, sleeping through a deadline, burnout, and the midnight win. That found one real bug, fixed in the shipped build: after several deadlines expired together the queue could briefly show zero roles, because replacements only spawned once the expired cards had animated out. The queue now refills the moment a role leaves.

There are no puzzles in this game and no models or API calls in it. Everything on screen is written by hand.

## Image gallery

Four screenshots, in this order:

1. `ps-shot-1-start.png`: the start screen and the rules.
2. `ps-shot-2-queue.png`: the queue with deadlines, energy and morale.
3. `ps-shot-3-assessment.png`: an assessment open, blocking applications.
4. `ps-shot-4-end.png`: the end screen and the score.

## Thumbnail

`placement-season-thumb.png`, 3:2, 1200x800, 180 KB.

## Known limits

One run is one day, about three minutes, with no save or progression. The rejection cadence is random, not modelled on real reply rates. The queue is capped at three visible roles so a phone screen stays readable. Tested in Chrome and Safari at phone and desktop sizes.
