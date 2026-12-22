# Placement Season

A three-minute browser game about one day of an engineering placement season. Built for Larpathon 2026.

You are a final-year student. It is 9 AM. Three roles are open, each with its own deadline. Applying costs 18 energy and 20 minutes of the day. Rejections arrive on their own schedule. Assessments open with their own clock, and sitting one blocks everything else. Sleep refills your energy, and the day keeps moving while you do it.

Close 10 opportunities before midnight without morale hitting zero.

## Play

Open `index.html` in any browser, or play the hosted version: https://didaco97.github.io/placement-season/

No build step, no dependencies, no network calls. One file, works offline once loaded, works on a phone.

## Rules

- **Applications.** Each one costs 18 energy and 20 minutes. Clearing a role before its deadline adds an opportunity. Missing the deadline costs morale and the role is gone.
- **Rejections.** They land without warning and take 6 morale each. You cannot apply your way out of them.
- **Assessments.** They open during the day with their own deadline. Sitting one costs energy and up to 90 minutes of the day, and blocks applications until it ends. Miss it and you lose 14 morale.
- **Chai break.** Restores morale, with diminishing returns, for 30 minutes of the day.
- **Sleep.** Energy back to full and a little morale, for three hours. Every deadline keeps moving while you sleep.

The day runs from 09:00 to midnight in about three minutes.

## Why this

The brief asked for a real problem from daily life, shown as a playable game. This one is real: a placement season is not a queue you clear, it is a queue that refills. The game keeps the three pressures that actually decide the day, energy, morale and time, and makes each one cost the other two.

Company names and role titles come from a real placement season in 2026. Nothing else about the applications is included.

## Built by

Dhiraj Dahale, for Larpathon 2026.
