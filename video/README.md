# The career film: "Every job added a node"

67.5 seconds, drawn by code: `src/film.js` paints any moment `t` of the film on a canvas, so every frame is exact and every number on screen is real (3,008 dots, 14 agents, 96 tools with 27 in gold). The words are in `src/copy.js`, the timing in `src/timeline.js`. The music is made by `audio/score.py`: each part of the system has its own bell note, on the beat it lands.

Four films: English and Arabic, wide (1920x1080) and tall (1080x1350).

```bash
cd video
uv run --with numpy --with scipy audio/score.py out/score.wav
ffmpeg -y -i out/score.wav -af "volume=0.1dB,alimiter=limit=0.82:level=0:attack=3:release=60" -ar 48000 out/score-master.wav
node src/render.mjs en wide 60 3        # then: en tall, ar wide, ar tall
src/encode.sh en-wide 30.5              # then the other three
node src/shots.mjs en wide posters 3    # the poster frame, for each film
node src/publish.mjs .. posters         # hashed names into site/public/media, prints the `files` block for content/story.ts
```

To change a word, edit `src/copy.js`, render, encode and publish. Keep `content/story.ts` (chapters and transcript) the same as the screen.
