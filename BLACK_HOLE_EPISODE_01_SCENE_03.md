# HistoryForge Black Hole Mysteries — Episode 01

## Scene 03: Penrose's Discovery

A dedicated 12-second Remotion composition for the 00:18–00:30 section of the Short.

- Composition ID: `BlackHoleScene03`
- Canvas: 1080 × 1920 (vertical 9:16)
- Frame rate: 30 fps
- Duration: 360 frames / 12 seconds

### Timeline

| Time | Duration | Visual |
|---|---:|---|
| 00:00–00:03 | 3s | Einstein field equation presentation |
| 00:03–00:07 | 4s | Approved 4-second Google Flow gravitational-collapse animation (`public/videos/blackhole_scene03_flow.mp4`) |
| 00:07–00:12 | 5s | Roger Penrose research card and 1965 paper citation |

### Scientific source shown in the composition

Roger Penrose, “Gravitational Collapse and Space-Time Singularities,” *Physical Review Letters* 14, 57–59 (1965). DOI: 10.1103/PhysRevLett.14.57.

The theorem is described carefully as a result about gravitational collapse and geodesic incompleteness. The composition does not claim that Penrose directly proved the existence of a physically infinite-density point.

### Current media status / next integration step

This branch was created without changing the original Photon Short project. The repository still needs the user's approved 4-second Google Flow MP4 at `public/videos/blackhole_scene03_flow.mp4`. The scene composition now reads that exact file for Shot 02; Shot 01 (equation) and Shot 03 (Penrose portrait + 1965 paper) are made in Remotion. No voice-over is included yet. The Penrose portrait is sourced from Wikimedia Commons: “Roger Penrose-6Nov2005 (headshot).jpg,” photograph by Festival della Scienza, licensed CC BY-SA 2.0. The Remotion composition is ready for the actual Flow clip, but cannot render successfully until that MP4 is added at the path above.

Upload/commit the approved 4-second Flow MP4 as `public/videos/blackhole_scene03_flow.mp4`, then render. Add voice-over only after the user supplies it. Keep the portrait credit visible and preserve the paper title, journal, volume, page range, year, and DOI as shown.

### Preview / render

```bash
npm install
npm run start
```

Choose `BlackHoleScene03` in Remotion Studio.

```bash
npx remotion render src/index.ts BlackHoleScene03 out/HistoryForge_BlackHole_Scene03.mp4
```

The original `HistoryForgeHF001` Photon compositions remain registered and unchanged on this branch.


### Portrait source and license

- File: [Roger Penrose-6Nov2005 (headshot).jpg](https://commons.wikimedia.org/wiki/File:Roger_Penrose-6Nov2005_(headshot).jpg)
- Photographer / credit: Festival della Scienza
- License: [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- The composition includes an on-screen credit. The image is loaded from Wikimedia Commons at render time, so a network connection is required during rendering.
