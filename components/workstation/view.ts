import * as T from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  CSS3DObject,
  CSS3DRenderer,
} from "three/examples/jsm/renderers/CSS3DRenderer.js";
import { glass, glassWidth, makeWorkstation } from "./model";

export type Shot = "wide" | "desk" | "screen";
export function mountWorkstation(
  host: HTMLDivElement,
  frame: HTMLIFrameElement,
  settled: (shot: Shot) => void,
  lost: () => void,
  enter: () => void,
  approach: () => void,
) {
  const renderer = new T.WebGLRenderer({
    antialias: true,
    alpha: false,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.65));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.VSMShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  renderer.setClearColor(0xdcded8);
  host.append(renderer.domElement);
  const world = new T.Scene();
  world.fog = new T.FogExp2(0xdcded8, 0.021);
  world.add(makeWorkstation(), new T.HemisphereLight(0xf6f8fc, 0xa3a29c, 1.75));
  const sun = new T.DirectionalLight(0xfffbef, 1.85);
  sun.position.set(-4, 8, 4);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, {
    left: -5,
    right: 5,
    top: 5,
    bottom: -5,
    far: 24,
  });
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.radius = 6;
  sun.shadow.blurSamples = 12;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.012;
  world.add(sun);
  const floor = new T.Mesh(
    new T.PlaneGeometry(500, 500),
    new T.MeshStandardMaterial({ color: 0xc9c8c7, roughness: 1 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.004;
  floor.receiveShadow = true;
  world.add(floor);
  const css = new CSS3DRenderer();
  css.domElement.className = "monitor-layer";
  host.append(css.domElement);
  const panel = document.createElement("div");
  panel.className = "glass-panel";
  panel.append(frame);
  const hit = document.createElement("button");
  hit.className = "glass-target";
  hit.setAttribute("aria-label", "Enter the desktop");
  hit.onclick = enter;
  panel.append(hit);
  const screen = new CSS3DObject(panel);
  screen.position.copy(glass);
  screen.position.z += 0.012;
  screen.scale.setScalar(glassWidth / 960);
  const screenWorld = new T.Scene();
  screenWorld.add(screen);
  const camera = new T.PerspectiveCamera(34, 1, 0.035, 150);
  let shot: Shot = "wide",
    animation = 0,
    tick = 0,
    duration = 0,
    started = 0;
  const fromPos = new T.Vector3(),
    fromLook = new T.Vector3(),
    toPos = new T.Vector3(),
    toLook = new T.Vector3(),
    look = new T.Vector3();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = !reduced.matches;
  controls.dampingFactor = 0.14;
  controls.minDistance = 2.3;
  controls.maxDistance = 50;
  controls.maxPolarAngle = Math.PI * 0.47;
  controls.minPolarAngle = 0.14;
  controls.maxTargetRadius = 3;
  controls.cursor.set(0, 1.65, 0);
  let orbitFrame = 0,
    impulse = 0;
  function schedule() {
    if (controls.enabled && !orbitFrame)
      orbitFrame = requestAnimationFrame(orbit);
  }
  function orbit() {
    orbitFrame = 0;
    if (!controls.enabled) return;
    if (Math.abs(impulse) > 0.0005) {
      const step = reduced.matches ? impulse : impulse * 0.18;
      const delta = camera.position.clone().sub(controls.target);
      camera.position
        .copy(controls.target)
        .add(
          delta.setLength(
            T.MathUtils.clamp(
              delta.length() * Math.exp(step),
              controls.minDistance,
              controls.maxDistance,
            ),
          ),
        );
      impulse -= step;
    }
    const changed = controls.update();
    look.copy(controls.target);
    draw();
    if (changed || Math.abs(impulse) > 0.0005) schedule();
  }
  controls.addEventListener("change", schedule);
  function wheel(event: WheelEvent) {
    if (!controls.enabled) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    impulse = T.MathUtils.clamp(
      impulse + event.deltaY * (event.deltaMode === 1 ? 0.032 : 0.0016),
      -1,
      1,
    );
    schedule();
  }
  const canvas = renderer.domElement;
  canvas.addEventListener("wheel", wheel, { capture: true, passive: false });
  let x = 0,
    y = 0,
    dragged = false;
  canvas.onpointerdown = (e) => {
    if (e.isPrimary) {
      x = e.clientX;
      y = e.clientY;
      dragged = false;
    } else dragged = true;
  };
  canvas.onpointermove = (e) => {
    if (e.buttons && Math.hypot(e.clientX - x, e.clientY - y) > 5)
      dragged = true;
  };
  canvas.onclick = () => {
    if (!dragged && shot === "wide" && controls.enabled) approach();
  };
  function targets() {
    const aspect = host.clientWidth / host.clientHeight;
    if (shot === "screen") {
      toLook.copy(screen.position);
      toPos.copy(toLook);
      toPos.z +=
        Math.max(0.78 / 0.87, glassWidth / (aspect * 0.92)) /
        (2 * Math.tan(T.MathUtils.degToRad(17)));
    } else {
      const wide = shot === "wide";
      toLook.set(wide ? 0.03 : -0.21, wide ? 1.68 : 2.15, wide ? 0.35 : 0);
      const direction = wide
        ? new T.Vector3(-0.85, 0.53, 1.18)
        : new T.Vector3(-0.37, 0.21, 1);
      const distance = wide
        ? Math.max(15, (aspect < 1 ? 12.8 : 28) / aspect)
        : Math.max(4.65, 5.7 / aspect);
      toPos.copy(direction.normalize().multiplyScalar(distance)).add(toLook);
    }
  }
  function draw() {
    camera.lookAt(look);
    renderer.render(world, camera);
    panel.style.visibility =
      camera.position.z > glass.z + 0.18 ? "visible" : "hidden";
    css.render(screenWorld, camera);
  }
  function move(next: Shot, instant = false) {
    controls.enabled = false;
    cancelAnimationFrame(orbitFrame);
    orbitFrame = 0;
    impulse = 0;
    shot = next;
    targets();
    fromPos.copy(camera.position);
    fromLook.copy(look);
    started = performance.now();
    duration = instant || reduced.matches ? 0 : next === "wide" ? 1150 : 1350;
    cancelAnimationFrame(animation);
    const step = (now: number) => {
      const t = duration ? Math.min(1, (now - started) / duration) : 1;
      const mix = t * t * (3 - 2 * t);
      camera.position.lerpVectors(fromPos, toPos, mix);
      look.lerpVectors(fromLook, toLook, mix);
      draw();
      if (t < 1) animation = requestAnimationFrame(step);
      else {
        controls.target.copy(look);
        controls.enabled = shot !== "screen";
        if (controls.enabled) controls.update();
        settled(shot);
      }
    };
    step(started);
  }
  function resize() {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h);
    css.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    move(shot, true);
  }
  resize();
  const observer = new ResizeObserver(() => {
    cancelAnimationFrame(tick);
    tick = requestAnimationFrame(resize);
  });
  observer.observe(host);
  const onLost = (event: Event) => {
    event.preventDefault();
    lost();
  };
  renderer.domElement.addEventListener("webglcontextlost", onLost);
  return {
    move,
    destroy() {
      controls.dispose();
      cancelAnimationFrame(orbitFrame);
      canvas.removeEventListener("wheel", wheel, true);
      observer.disconnect();
      cancelAnimationFrame(animation);
      cancelAnimationFrame(tick);
      renderer.domElement.removeEventListener("webglcontextlost", onLost);
      world.traverse((obj) => {
        if (obj instanceof T.Mesh) {
          obj.geometry.dispose();
          obj.material.dispose();
        }
      });
      sun.shadow.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      css.domElement.remove();
    },
  };
}
