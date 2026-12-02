import * as THREE from 'three';

const ACCENT = '#ff3200';
const NODE_RADIUS = 3.5;
/** Where the four nodes sit around the company, as angles on the floor plane. */
const ANGLES = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];

export interface GraphHandle {
  dispose: () => void;
  setRunning: (running: boolean) => void;
}

function block(size: number, height: number, color: string, edge: string): THREE.Group {
  const group = new THREE.Group();
  const geometry = new THREE.BoxGeometry(size, height, size);
  group.add(new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color, roughness: 0.6, metalness: 0.2 })));
  group.add(new THREE.LineSegments(new THREE.EdgesGeometry(geometry), new THREE.LineBasicMaterial({ color: edge })));
  group.position.y = height / 2;
  return group;
}

/**
 * Draws the company at the centre with four nodes joined to it, and moves the given label elements
 * so that each sits over its node. Returns a handle to pause and to free the WebGL resources.
 * `animate` false draws one still frame (reduced motion).
 */
export function startCompanyGraph(
  container: HTMLElement,
  canvas: HTMLCanvasElement,
  centreLabel: HTMLElement,
  nodeLabels: HTMLElement[],
  animate: boolean,
  onLost: () => void,
): GraphHandle {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 60);
  camera.position.set(8, 6.5, 8);
  camera.lookAt(0, 0.9, 0);

  scene.add(new THREE.AmbientLight('#ffffff', 1.1));
  const sun = new THREE.DirectionalLight('#ffffff', 1.6);
  sun.position.set(4, 8, 2);
  scene.add(sun);

  const world = new THREE.Group();
  scene.add(world);
  const grid = new THREE.GridHelper(12, 12, '#2a2a2a', '#161616');
  world.add(grid);

  world.add(block(1.5, 1.6, '#1a1a1a', ACCENT));
  const nodes: THREE.Vector3[] = [];
  const pulses: THREE.Mesh[] = [];
  const pulseGeometry = new THREE.SphereGeometry(0.09, 12, 8);
  const pulseMaterial = new THREE.MeshBasicMaterial({ color: ACCENT });
  ANGLES.forEach((angle) => {
    const at = new THREE.Vector3(Math.cos(angle) * NODE_RADIUS, 0, Math.sin(angle) * NODE_RADIUS);
    nodes.push(at);
    const node = block(0.95, 0.8, '#141414', '#ffffff');
    node.position.x = at.x;
    node.position.z = at.z;
    world.add(node);
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0.05, 0), new THREE.Vector3(at.x, 0.05, at.z)]),
      new THREE.LineBasicMaterial({ color: ACCENT }),
    );
    world.add(line);
    const pulse = new THREE.Mesh(pulseGeometry, pulseMaterial);
    pulse.visible = animate;
    world.add(pulse);
    pulses.push(pulse);
  });

  const point = new THREE.Vector3();
  const place = (el: HTMLElement, x: number, y: number, z: number, w: number, h: number) => {
    point.set(x, y, z).applyMatrix4(world.matrixWorld).project(camera);
    // Keep the whole label inside the frame, whatever the window shape.
    const halfLabel = el.offsetWidth / 2 + 6;
    const left = Math.min(Math.max(((point.x + 1) / 2) * w, halfLabel), w - halfLabel);
    el.style.transform = `translate(-50%, -50%) translate(${left}px, ${((1 - point.y) / 2) * h}px)`;
  };

  const draw = (t: number) => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (w === 0 || h === 0) return;
    if (canvas.width !== Math.floor(w * renderer.getPixelRatio()) || canvas.height !== Math.floor(h * renderer.getPixelRatio())) {
      renderer.setSize(w, h, false);
    }
    const aspect = w / h;
    let halfH = 3.7;
    let halfW = halfH * aspect;
    if (halfW < 4.5) {
      halfW = 4.5;
      halfH = halfW / aspect;
    }
    camera.left = -halfW;
    camera.right = halfW;
    camera.top = halfH;
    camera.bottom = -halfH;
    camera.updateProjectionMatrix();

    // A slow sway, not a full spin, so each label stays in its own corner.
    world.rotation.y = animate ? Math.sin(t * 0.25) * 0.22 : 0;
    world.updateMatrixWorld(true);
    pulses.forEach((pulse, i) => {
      // Out from the company to the node and back again.
      const phase = (t * 0.35 + i * 0.25) % 1;
      const k = phase < 0.5 ? phase * 2 : 2 - phase * 2;
      pulse.position.set(nodes[i].x * k, 0.12, nodes[i].z * k);
    });
    renderer.render(scene, camera);
    place(centreLabel, 0, 0.9, 0, w, h);
    // Each label sits just beyond its node, away from the company, so none covers the centre.
    nodes.forEach((n, i) => place(nodeLabels[i], n.x * 1.12, 1.55, n.z * 1.12, w, h));
  };

  let frame = 0;
  let running = false;
  const start = performance.now();
  const loop = (now: number) => {
    draw((now - start) / 1000);
    if (running && animate) frame = requestAnimationFrame(loop);
  };
  const redraw = () => draw((performance.now() - start) / 1000);
  const resize = new ResizeObserver(redraw);
  resize.observe(container);
  const lost = (event: Event) => {
    event.preventDefault();
    onLost();
  };
  canvas.addEventListener('webglcontextlost', lost);
  redraw();

  return {
    setRunning(next) {
      if (next === running) return;
      running = next;
      cancelAnimationFrame(frame);
      if (running && animate) frame = requestAnimationFrame(loop);
    },
    dispose() {
      running = false;
      cancelAnimationFrame(frame);
      resize.disconnect();
      canvas.removeEventListener('webglcontextlost', lost);
      scene.traverse((object) => {
        const mesh = object as THREE.Mesh;
        mesh.geometry?.dispose?.();
        const material = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(material)) material.forEach((m) => m.dispose());
        else material?.dispose?.();
      });
      renderer.dispose();
    },
  };
}
