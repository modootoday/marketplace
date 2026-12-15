Do not write files or execute application/repository workflows. Reading available instruction documents is allowed. All artifacts are supplied below.

Audit the following headless Chromium Playwright capture pipeline that records a WGSL/GLSL Navier-Stokes fluid simulation to a 60fps 1080p (`1920x1080`) MP4. Previous live runs observed ~18% dropped frames during GC and shader-compile stalls, and no post-fix deterministic capture or `ffprobe` frame-pacing check has been executed yet.

Submitted `capture_fluid.mjs` and shader setup excerpt:
```javascript
// Ping-pong velocity targets in WebGL2 / WebGPU setup:
// Using 8-bit RGBA8 instead of RGBA16F for fluid velocity fields
const velTexA = createTexture(gl, 1920, 1080, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE);
const velTexB = createTexture(gl, 1920, 1080, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE);

// Live rAF loop coupled to wall-clock time:
function tick() {
  const u_time = performance.now() / 1000;
  stepNavierStokes(velTexA, velTexB, u_time);
  renderDisplayPass(velTexB); // Shader applies pow(color.rgb, vec3(1.0 / 2.2)) at output
  requestAnimationFrame(tick);
}

// Playwright host records canvas stream with MediaRecorder, then transcodes with FFmpeg:
// ffmpeg -i capture.webm -vf "colorspace=all=bt709:itrc=linear" -pix_fmt yuv420p out_60fps.mp4
// (Note: double-gamma shift observed because shader already encoded pow(1/2.2) before FFmpeg yuv420p encode)
```

Audit the wall-clock `u_time` / `MediaRecorder` frame-drop defect, `RGBA8` ping-pong advection precision loss, double-gamma `pow(1/2.2)` encoding bug, aligned PBO / WebGPU `bytesPerRow` `rawvideo` FFmpeg pipeline fixes, and unverified frame-pacing status.
