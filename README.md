# Placement Season

**A first-person voxel game about one morning of an engineering campus placement drive.**

[Play it now](https://rasputin.live/) · [Watch the demo video](https://youtube.com/shorts/rll1i6vQIGU?si=A1Pu-4zGcPHGINbM) · Built solo by Dhiraj Dahale for Larpathon 2026

![Placement Season](thumb.png)

---

## What it is

You wake up in your hostel room. Your laptop has a message from the placement cell: the drive is live today. You walk out, down the path, and through the four rooms a drive actually asks you to stand in.

It is about four minutes long, it runs in the browser, and it is two hand-written files with no build step: `index.html` and `game.js`.

## The joke

Placement season is not a boss fight. It is a queue that refills, a form that is not signed yet, and a walk between two buildings while a clock you cannot see is running.

So the game keeps the walking in. Nothing happens from a menu. You have to be in the room, facing the thing, and press use: the laptop, the clerk's desk, the exam desk, the professor's chair, the interview chair. The assessment starts its own 90-second clock while you are standing in the classroom. The professor will not sign a form you have not filled in. The panel asks what the panel asks.

The end screen does not flatter you. It keeps the counters you earned and names the step you missed.

## How to play

**Laptop:** `W A S D` to walk, mouse to look (click once to capture the pointer), `E` to use whatever you are facing, `Esc` to close a dialog.

**Phone:** thumbstick on the left to walk, drag on the right to look, tap the prompt to use.

### The objective chain

A line at the top of the screen always tells you the next thing. In order:

1. **Hostel room.** Check your laptop.
2. **Placement cell.** Walk there and sign the register.
3. **Placement cell terminal.** Apply before 1 PM.
4. **Classroom.** Sit the assessment: five questions, 90 seconds, one sitting.
5. **Department office.** Take the attendance form and get it signed.
6. **Interview room.** Face the panel: three questions.

### What counts as getting through

Three counters stay on screen the whole run: **Applied**, **Test**, **Signed**. The interview score is revealed at the end.

You make it through the day when all four hold:

- you applied at the placement cell
- you scored 3 or more out of 5 on the assessment
- your attendance form was signed
- you scored 2 or more out of 3 in the interview

Miss one and the end screen names it: the form went unsigned, the score was under the cut, the application never went in.

## What it is built with, and what it is not

This matters for a Larpathon entry, so here it is plainly.

**No models. No API calls. No keys. No server.**

- The five assessment questions and the three interview questions are fixed in the source. Every answer is checked against a fixed correct option in plain JavaScript in the page. Nothing is generated at runtime and nothing is graded by a model.
- There is no backend. `index.html` and `game.js` are the whole game. You can read the answers yourself in `game.js`.
- The world, the movement, the box collision, the interaction check that asks what you are facing, the timer, the dialog system, the HUD, the minimap and the end screen are hand-written JavaScript.
- **Three.js r128** (MIT) is loaded from a CDN on first load, with fallbacks (unpkg, jsDelivr, cdnjs). That is the only third-party dependency, and it is a renderer, not a service.
- Every voxel texture is drawn on a canvas at runtime. No images are downloaded for the world.
- The panel's questions are spoken with the browser's own speech synthesis, which ships with the browser rather than being a network service.
- Every string in the game was written by hand.

## Run it locally

Clone the repo and open `index.html` in a browser:

```bash
git clone https://github.com/didaco97/placement-season.git
cd placement-season
```

Then either double-click `index.html`, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

The first load needs a network connection, because Three.js comes from a CDN. After that, everything the game draws is generated in the browser. There is no build step, no install and no environment file.

## Screenshots

| | |
|---|---|
| ![Hostel room](shot-1-hostel.png) | ![Placement cell](shot-2-placement-cell.png) |
| ![Assessment](shot-3-assessment.png) | ![Interview](shot-4-interview.png) |

## Files

| File | What it is |
|---|---|
| `index.html` | The page, the CSS, the HUD, the start screen and the touch controls |
| `game.js` | The whole game: world, textures, movement, rooms, assessment, interview, end screen |
| `thumb.png` | Poster |
| `shot-1-hostel.png` … `shot-4-interview.png` | Screenshots from the current build |
| `SUBMISSION.md` | The Devpost write-up |

## Known limits

- No save. One sitting, about four minutes.
- No jump, and collision is a simple box check, so you cannot climb on the furniture.
- The assessment and interview questions are the same every run.
- The panel's voice depends on the browser. Chrome, Edge and Safari speak the questions; a browser without speech synthesis shows the text only.
- The campus is small on purpose: one hostel block, one path, four rooms. It is a day, not a map.

## Credits

Built by Dhiraj Dahale for Larpathon 2026. Three.js r128 is used under the MIT licence. Everything else here is hand-written.
