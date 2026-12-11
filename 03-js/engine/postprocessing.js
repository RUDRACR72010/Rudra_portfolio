/**
 * RUDRA.PORTFOLIO // 3D DIGITAL DEVELOPER LABORATORY
 * Post-Processing Pipeline (HDR Bloom Pyramid & ACES Composite)
 */

(function (global) {
  'use strict';

  const { QUAD_VS, POST_BRIGHT_FS, POST_BLUR_FS, POST_COMP_FS } = global.LabShaders;

  class LabPostProcessing {
    constructor(renderer, scene, camera) {
      this.renderer = renderer;
      this.scene = scene;
      this.camera = camera;
      this.enabled = true;
      this.levels = [];

      this.init();
    }

    init() {
      const w = this.renderer.domElement.width;
      const h = this.renderer.domElement.height;

      this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), null);
      this.quad.frustumCulled = false;
      this.qScene = new THREE.Scene();
      this.qScene.add(this.quad);

      // Target options with half float HDR precision
      const O = {
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        type: THREE.HalfFloatType,
        depthBuffer: false,
        stencilBuffer: false
      };

      try {
        this.sceneTarget = new THREE.WebGLRenderTarget(w, h, Object.assign({}, O, { depthBuffer: true }));

        // 4 Mip-levels for bloom downsample/upsample
        let lw = Math.max(2, w >> 1);
        let lh = Math.max(2, h >> 1);
        for (let i = 0; i < 4; i++) {
          this.levels.push({
            a: new THREE.WebGLRenderTarget(lw, lh, O),
            b: new THREE.WebGLRenderTarget(lw, lh, O),
            w: lw,
            h: lh
          });
          lw = Math.max(2, lw >> 1);
          lh = Math.max(2, lh >> 1);
        }

        // Shaders
        this.brightMat = new THREE.ShaderMaterial({
          uniforms: {
            tS: { value: null },
            uThr: { value: 0.78 },
            uKnee: { value: 0.45 }
          },
          vertexShader: QUAD_VS,
          fragmentShader: POST_BRIGHT_FS
        });

        this.blurMat = new THREE.ShaderMaterial({
          uniforms: {
            tS: { value: null },
            uDir: { value: new THREE.Vector2(1, 0) }
          },
          vertexShader: QUAD_VS,
          fragmentShader: POST_BLUR_FS
        });

        this.upMat = new THREE.ShaderMaterial({
          uniforms: {
            tS: { value: null },
            uAmt: { value: 1.0 }
          },
          vertexShader: QUAD_VS,
          fragmentShader: `
            uniform sampler2D tS;
            uniform float uAmt;
            varying vec2 vUv;
            void main() {
              gl_FragColor = vec4(texture2D(tS, vUv).rgb * uAmt, 1.0);
            }
          `,
          blending: THREE.AdditiveBlending,
          transparent: true,
          depthTest: false,
          depthWrite: false
        });

        this.compMat = new THREE.ShaderMaterial({
          uniforms: {
            tS: { value: null },
            tB: { value: null },
            uRes: { value: new THREE.Vector2(w, h) },
            uT: { value: 0 },
            uBloom: { value: 0.38 },
            uCA: { value: 0.8 },
            uGrain: { value: 0.018 },
            uVig: { value: 1.0 },
            uExp: { value: 0.95 },
            uFade: { value: 1.0 },
            uSat: { value: 1.08 }
          },
          vertexShader: QUAD_VS,
          fragmentShader: POST_COMP_FS
        });
      } catch (err) {
        console.warn('HDR Post-processing disabled due to hardware constraints', err);
        this.enabled = false;
      }
    }

    pass(material, target) {
      this.quad.material = material;
      this.renderer.setRenderTarget(target);
      this.renderer.render(this.qScene, this.cam);
    }

    setSize(w, h) {
      if (!this.enabled || !this.sceneTarget) return;
      this.sceneTarget.setSize(w, h);
      this.compMat.uniforms.uRes.value.set(w, h);

      let lw = Math.max(2, w >> 1);
      let lh = Math.max(2, h >> 1);
      this.levels.forEach((lvl) => {
        lvl.a.setSize(lw, lh);
        lvl.b.setSize(lw, lh);
        lvl.w = lw;
        lvl.h = lh;
        lw = Math.max(2, lw >> 1);
        lh = Math.max(2, lh >> 1);
      });
    }

    render(time) {
      if (!this.enabled) {
        this.renderer.setRenderTarget(null);
        this.renderer.render(this.scene, this.camera);
        return;
      }

      // 1. Render primary scene to HDR target
      this.renderer.setRenderTarget(this.sceneTarget);
      this.renderer.render(this.scene, this.camera);

      // 2. Extract bright threshold
      this.brightMat.uniforms.tS.value = this.sceneTarget.texture;
      this.pass(this.brightMat, this.levels[0].a);

      // 3. Downscale and blur through mip levels
      const N = this.levels.length;
      for (let i = 0; i < N; i++) {
        const src = i === 0 ? this.levels[0].a : this.levels[i - 1].a;
        const cur = this.levels[i];

        // Horizontal blur
        this.blurMat.uniforms.tS.value = src.texture;
        this.blurMat.uniforms.uDir.value.set(1.4 / cur.w, 0);
        this.pass(this.blurMat, cur.b);

        // Vertical blur
        this.blurMat.uniforms.tS.value = cur.b.texture;
        this.blurMat.uniforms.uDir.value.set(0, 1.4 / cur.h);
        this.pass(this.blurMat, cur.a);
      }

      // 4. Accumulate upsample
      for (let i = N - 1; i > 0; i--) {
        const higher = this.levels[i - 1];
        const lower = this.levels[i];
        this.upMat.uniforms.tS.value = lower.a.texture;
        this.upMat.uniforms.uAmt.value = 0.85;

        this.quad.material = this.upMat;
        this.renderer.setRenderTarget(higher.a);
        this.renderer.autoClear = false;
        this.renderer.render(this.qScene, this.cam);
        this.renderer.autoClear = true;
      }

      // 5. Final Composite to Screen
      this.compMat.uniforms.tS.value = this.sceneTarget.texture;
      this.compMat.uniforms.tB.value = this.levels[0].a.texture;
      this.compMat.uniforms.uT.value = time;
      this.pass(this.compMat, null);
    }
  }

  global.LabPostProcessing = LabPostProcessing;
})(window);
