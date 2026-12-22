# Larpathon 2026 submission, paste-ready

Everything below is in Devpost order. Copy each block into the matching field.

## Project name

Placement Season

## Tagline

One morning, one campus, one drive. Walk it.

## Built with

JavaScript, Three.js, HTML5 Canvas, WebGL, CSS, mobile touch controls

## Try it out

https://didaco97.github.io/placement-season/

## GitHub repo

https://github.com/didaco97/placement-season

## Video

https://youtube.com/shorts/rll1i6vQIGU?si=A1Pu-4zGcPHGINbM

## Thumbnail and gallery

- Thumbnail (3:2, JPG/PNG, under 5 MB): `thumb.png`
- Gallery image 1: `shot-1-hostel.png`
- Gallery image 2: `shot-2-placement-cell.png`
- Gallery image 3: `shot-3-assessment.png`
- Gallery image 4: `shot-4-interview.png`

All five files sit in the root of the repo next to `index.html`.

## Project story

### What it is

Placement Season is a first-person voxel game about one morning of an engineering campus placement drive. You wake up in your hostel room, your laptop lights up with a WhatsApp message from the placement cell, and the drive is live today. From there you walk the campus and do the four things a drive actually asks of you: apply at the placement cell, sit the assessment in the classroom, get your attendance form signed at the department office, and face the panel in the interview room.

It is two hand-written files, `index.html` and `game.js`. No build step, no install, no network calls at runtime. WASD and the mouse on a laptop; on a phone, a thumbstick on the left and drag to look on the right. About four minutes to walk the whole day.

### The twist

Most games about placements are a queue you clear on a menu. This one is a place you have to walk through.

Nothing in the game happens from a menu. You have to be in the room, facing the thing, and press use: the laptop, the clerk's desk, the exam desk, the professor's chair, the interview chair. The walking, the waiting and the finding-the-right-room are kept in, because that is where most of a placement day actually goes. The assessment runs its own 90-second clock while you stand in the classroom. The professor will not sign a form you have not filled in. The panel asks what the panel asks.

The end screen does not flatter you. It keeps the counters you earned and names the step you missed: the form went unsigned, the assessment score was under the cut, you never got the application in.

### How I made it

The campus is a small voxel build: one hostel block, a path, a placement cell, a classroom, a department office and an interview room, all box geometry with pixel textures drawn on a canvas at runtime, so nothing is downloaded. Three.js r128 (MIT) is loaded from a CDN with fallbacks on first load, so the page needs a connection the first time it opens; the game itself is two hand-written files, index.html and game.js. The whole game is hand-written JavaScript: player movement, box collision, the interaction check that asks what you are facing, the five-question assessment with its timer, the three-question interview, and the end-screen logic.

### How the puzzles are checked

There are no puzzles, and I would rather say that than dress one up.

The game has five assessment questions and three interview questions. Both sets are fixed in the source, and each answer is checked against a fixed correct option in plain JavaScript in the page. Nothing is generated at runtime and nothing is graded by a model. You can read the answers in `game.js` yourself.

Scoring is equally plain. Three counters stay on screen the whole run: Applied, Test, Signed. You make it through the drive when you applied, scored 3 or more out of 5 on the assessment, got the form signed, and scored 2 or more out of 3 in the interview. Anything short of that ends the day with the missing step named.

### Free models used

None. No model, no API call, no key in the client. The panel's questions are spoken with the browser's own speech synthesis, which ships with the browser rather than being a service. Every string in the game is hand-written.

### What is hard about it

The honest answer is that a placement season is not a queue you clear, it is a queue that refills, and the part that costs you is the part nobody puts in a game: the walk between rooms while a clock you cannot see is running.
