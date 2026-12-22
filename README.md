# Placement Season

A first-person voxel game about one morning of an engineering campus placement drive. Built for Larpathon 2026 by Dhiraj Dahale.

**Play:** https://didaco97.github.io/placement-season/

## What it is

You wake up in your hostel room. Your laptop has a WhatsApp message from the placement cell: the campus drive is live today. You walk out of the hostel, down the path, and through the four rooms a drive actually asks you to stand in.

- **Hostel room.** The laptop, the notification, the decision to go.
- **Placement cell.** The clerk's desk. You apply.
- **Classroom.** The assessment: five questions, 90 seconds, one sitting.
- **Department office.** The professor signs your attendance form.
- **Interview room.** Three questions from the panel.

One file. No build step. No network calls at runtime. WASD and the mouse on a laptop, thumb and drag on a phone. About four minutes to walk the whole day.

## The twist

Most games about placements are a queue you clear on a menu. This one is a place you have to walk through. Nothing happens until you are physically in the room, facing the thing, and you press use: the laptop, the clerk's desk, the exam desk, the professor's chair, the interview chair.

The day is mostly walking, waiting, and finding the right room, and the game keeps that in instead of cutting it. The assessment closes on its own clock while you are still standing in the classroom. The professor does not sign a form you have not filled in. The panel asks what the panel asks.

## How it is scored

Three counters sit at the top of the screen the whole time: **Applied**, **Test**, **Signed**. The interview score is revealed at the end.

You make it through the drive when all four hold:

- you applied at the placement cell
- the assessment score is 3 or more out of 5
- the attendance form is signed
- the interview score is 2 or more out of 3

The end screen keeps honest counters and one line built from what you actually did, so a missed step is named: the form went unsigned, the assessment score was under the cut, you never got the application in.

## How the puzzles are checked

Plainly: there are no puzzles.

There are five assessment questions (speed, ratio, a data structure, a number series, percentages) and three interview questions. Both sets are fixed, and every answer is checked against a fixed correct option in plain JavaScript in the page. Nothing is generated at runtime, nothing is graded by a model, and there is no server to check anything. You can read the whole thing in `index.html` and `game.js`.

## The free models used

None.

There is no model, no API call, and no key anywhere in the client. The game is hand-written JavaScript in `index.html` and `game.js`. Three.js r128 (MIT) is fetched from a CDN on first load, with fallbacks (unpkg, jsDelivr, cdnjs), so the page needs a network connection the first time it opens; every game asset after that is generated in the browser. The voxel textures are pixel textures drawn on a canvas at runtime, not downloaded images. Every string in the game was written by hand. The panel's questions are spoken with the browser's own speech synthesis, which is part of the browser, not a network service.

## Known limits

- No save. One sitting, about four minutes.
- No jump, and collision is a simple box check, so you cannot climb on the furniture.
- The five assessment questions and three interview questions are the same every run.
- The panel voice depends on the browser. Chrome, Edge and Safari speak the questions; a browser without speech synthesis shows the text only.
- Phone controls need a touch screen. On a phone the assessment options are the main thing that gets tight in portrait.
- The campus is small on purpose: one hostel block, one path, four rooms. It is a day, not a map.

## Built by

Dhiraj Dahale, for Larpathon 2026.

Three.js r128 is loaded from a CDN under the MIT licence. Everything else in the file, the world, the controls, the rooms, the assessment, the interview and the end screen, is hand-written.
