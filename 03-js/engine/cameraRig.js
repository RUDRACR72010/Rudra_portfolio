/**
 * RUDRA.PORTFOLIO // 3D DIGITAL DEVELOPER LABORATORY
 * Scroll-Driven Camera Rig & Spline Trajectory (Kage Architecture)
 */

(function (global) {
  'use strict';

  const { clamp, lerp, smooth } = global.LabMath;

  // 8 Waypoints calibrated to the 8 portfolio scenes
  const CAM_WAYPOINTS = [
    { p: [0.0, 3.8, 12.5],  t: [0.0, 2.2, -6.0],  fov: 38 }, // 0 Hero / Boot
    { p: [-2.8, 2.8, 7.5],  t: [0.0, 2.0, -4.0],  fov: 42 }, // 1 Developer Identity
    { p: [0.0, 3.2, 0.5],   t: [0.0, 2.8, -8.0],  fov: 44 }, // 2 Skills Tech Lab
    { p: [-4.2, 3.6, -9.0], t: [-6.5, 3.8, -16.0],fov: 46 }, // 3 Project 1 (JARVIS)
    { p: [0.0, 3.8, -18.0], t: [0.0, 3.8, -26.0], fov: 46 }, // 4 Project 2 (Attendance) / About
    { p: [0.0, 4.6, -26.0], t: [0.0, 4.2, -34.0], fov: 44 }, // 5 Pipeline Conduit
    { p: [0.0, 5.2, -34.0], t: [0.0, 5.0, -42.0], fov: 42 }, // 6 Current Focus Monitor
    { p: [0.0, 6.5, -40.0], t: [0.0, 9.5, -58.0], fov: 40 }  // 7 Contact / Sky Horizon
  ];

  class LabCameraRig {
    constructor(camera) {
      this.camera = camera;
      this.waypoints = CAM_WAYPOINTS;

      this.prog = 0;       // target scroll progress
      this.smoothProg = 0; // dampened smoothed progress
      this.intro = 0;      // 0 = intro start, 1 = fully booted
      this.mx = 0;         // mouse x [-1, 1]
      this.my = 0;         // mouse y [-1, 1]
      this.tmx = 0;
      this.tmy = 0;

      this._p = new THREE.Vector3();
      this._t = new THREE.Vector3();
      this._d = new THREE.Vector3();

      this.initSplines();
    }

    initSplines() {
      const ptsP = this.waypoints.map(w => new THREE.Vector3(w.p[0], w.p[1], w.p[2]));
      const ptsT = this.waypoints.map(w => new THREE.Vector3(w.t[0], w.t[1], w.t[2]));

      this.curveP = new THREE.CatmullRomCurve3(ptsP, false, 'catmullrom', 0.42);
      this.curveT = new THREE.CatmullRomCurve3(ptsT, false, 'catmullrom', 0.42);
    }

    aspectFix() {
      const aspect = window.innerWidth / Math.max(window.innerHeight, 1);
      return clamp((1.62 - aspect) / 1.05, 0, 1);
    }

    fitAspect(p, t, fov) {
      const nf = this.aspectFix();
      if (nf <= 0) return fov;
      this._d.subVectors(p, t).normalize();
      p.addScaledVector(this._d, nf * 7.5);
      p.y += nf * 1.0;
      return fov * (1 + nf * 0.38);
    }

    setPointer(normX, normY) {
      this.tmx = normX;
      this.tmy = normY;
    }

    setProgress(targetProgress) {
      this.prog = clamp(targetProgress, 0, this.waypoints.length - 1);
    }

    update(dt) {
      // Smooth progress dampening
      this.smoothProg += (this.prog - this.smoothProg) * Math.min(1.0, dt * 4.2);

      // Smooth mouse parallax
      this.mx += (this.tmx - this.mx) * Math.min(1.0, dt * 5.0);
      this.my += (this.tmy - this.my) * Math.min(1.0, dt * 5.0);

      // Intro dolly-in transition
      if (this.intro < 1.0) {
        this.intro = Math.min(1.0, this.intro + dt * 0.75);
      }

      const N = this.waypoints.length - 1;
      const u = clamp(this.smoothProg / N, 0, 1);

      this.curveP.getPoint(u, this._p);
      this.curveT.getPoint(u, this._t);

      const i = clamp(Math.floor(this.smoothProg), 0, N - 1);
      const f = clamp(this.smoothProg - i, 0, 1);
      let fov = lerp(this.waypoints[i].fov, this.waypoints[i + 1].fov, f);

      fov = this.fitAspect(this._p, this._t, fov);

      // Boot dolly effect: start slightly further back and ease into position
      const io = 1.0 - this.intro;
      this._p.z += io * 4.5;
      this._p.y += io * 0.5;
      fov += io * 6.0;

      // Restrained environmental parallax
      const par = 1.0 - smooth(0, 1.8, this.smoothProg) * 0.45;
      this._p.x += this.mx * 0.55 * par;
      this._p.y += this.my * 0.28 * par;
      this._t.x -= this.mx * 0.18 * par;
      this._t.y -= this.my * 0.10 * par;

      this.camera.position.copy(this._p);
      this.camera.lookAt(this._t);

      if (Math.abs(this.camera.fov - fov) > 1e-4) {
        this.camera.fov = fov;
        this.camera.updateProjectionMatrix();
      }
    }
  }

  global.LabCameraRig = LabCameraRig;
})(window);
