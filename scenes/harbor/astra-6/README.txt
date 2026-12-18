汐待港・SUNSHOWER
A quiet, hand-made miniature harbour in a sun shower.

Open index.html directly. All assets and Three.js are included; no network is used.
Alternatively serve this directory with any local static HTTP server.

Mouse: left-drag rotates, wheel zooms, right-drag (or Shift-drag) pans.
Double-click returns to the opening view. There are no on-screen controls.

Video interface:
  window.videoExport.runs                         // ['tour']
  await window.videoExport.begin('tour',{fps:60})  // {frames:3840}
  await window.videoExport.frame(i)                // zero-based deterministic frame
  window.videoExport.end()
The tour is 64 seconds. At 3 fps, begin returns 192 frames.
The viewport controls output resolution, up to 3840 x 2160.

All scene meshes, textures, camera paths and animations were created for this work.
Three.js 0.160.1 is distributed locally under the MIT license in vendor/.
No sound, network, user data or analytics. Desktop WebGL required.
