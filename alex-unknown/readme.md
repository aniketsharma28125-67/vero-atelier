# The Boy No One Remembered

A 30-second vertical animated story, rendered from three continuous 10-second acts.
The people are flat 2D illustrated animation cels; the bedroom, living room, street,
bathroom, furniture, mirror, and photograph are dimensional 3D props and sets.

## Renders

- `renders/story-30s.mp4` — continuous story, 9:16
- `renders/part-1-parents.mp4` — 0–10 seconds
- `renders/part-2-friend-photo.mp4` — 10–20 seconds
- `renders/part-3-mirror.mp4` — 20–30 seconds

Run `.\export-parts.ps1` after rendering the continuous MP4 to create the three
exactly 10-second cuts.

## Source

- `src/core/cel.js` — flat 2D cel characters and puppet poses
- `src/shots.js` — 3D sets, props, camera moves, and timeline
- `tools/capture.mjs` — frame-exact capture and MP4 encoding
