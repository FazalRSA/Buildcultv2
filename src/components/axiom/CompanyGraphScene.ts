import * as THREE from 'three';

const CYAN = '#00DFD8';
const VIOLET = '#7928CA';
/** Lighter than the card the scene sits on, so the blocks read as solid against it. */
const BLOCK = '#171717';
const EDGE = '#4a4a4a';
const LINK = '#2e2e2e';
const NODE_RADIUS = 3.7;
/** How many small lights travel along each link, outward from the company. */
const PULSES_PER_LINK = 2;
/**
 * Where the nodes sit around the company, as angles on the floor plane: six, 60 degrees apart. The
 * first is turned 15 degrees so that, seen from the corner, no two nodes share a column except the
 * top and bottom pair, which are kept apart by height.
 */
const ANGLES = Array.from({ length: 6 }, (_, i) => ((-15 + i * 60) * Math.PI) / 180);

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
 * Draws the company at the centre with six nodes joined to it, and moves the given label elements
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
  const grid = new THREE.GridHelper(12, 12, '#222222', '#141414');
  world.add(grid);

  world.add(block(1.5, 1.6, BLOCK, CYAN));
  const nodes: THREE.Vector3[] = [];
  const pulses: THREE.Mesh[] = [];
  const pulseGeometry = new THREE.SphereGeometry(0.09, 12, 8);
  const pulseMaterial = new THREE.MeshBasicMaterial({ color: CYAN });
  ANGLES.forEach((angle, index) => {
    const at = new THREE.Vector3(Math.cos(angle) * NODE_RADIUS, 0, Math.sin(angle) * NODE_RADIUS);
    nodes.push(at);
    // Every second node has a violet edge.
    const node = block(0.95, 0.8, BLOCK, index % 2 === 1 ? VIOLET : EDGE);
    node.position.x = at.x;
    node.position.z = at.z;
    world.add(node);
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0.05, 0), new THREE.Vector3(at.x, 0.05, at.z)]),
      new THREE.LineBasicMaterial({ color: LINK }),
    );
    world.add(line);
    for (let n = 0; n < PULSES_PER_LINK; n += 1) {
      const pulse = new THREE.Mesh(pulseGeometry, pulseMaterial);
      pulse.visible = animate;
      world.add(pulse);
      pulses.push(pulse);
    }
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
    let halfH = 3.4;
    let halfW = halfH * aspect;
    if (halfW < 4.6) {
      halfW = 4.6;
      halfH = halfW / aspect;
    }
    camera.left = -halfW;
    camera.right = halfW;
    camera.top = halfH;
    camera.bottom = -halfH;
    camera.updateProjectionMatrix();

    // A slow sway, not a full spin, so each label stays in its own corner.
    world.rotation.y = animate ? Math.sin(t * 0.25) * 0.1 : 0;
    world.updateMatrixWorld(true);
    pulses.forEach((pulse, i) => {
      // Always outward: from the company to the node, then again from the company.
      const link = Math.floor(i / PULSES_PER_LINK);
      const lane = i % PULSES_PER_LINK;
      const k = (t * 0.3 + lane / PULSES_PER_LINK + link * 0.17) % 1;
      pulse.position.set(nodes[link].x * k, 0.12, nodes[link].z * k);
      pulse.scale.setScalar(Math.max(0.2, Math.sin(Math.PI * k)));
    });
    renderer.render(scene, camera);
    place(centreLabel, 0, 1.3, 0, w, h);
    // Each label sits just beyond its node, away from the company, so none covers the centre.
    nodes.forEach((n, i) => place(nodeLabels[i], n.x * 1.1, 0.9, n.z * 1.1, w, h));
  };

  let frame = 0;
  let running = false;
  let contextLost = false;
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
    // Stop drawing first, so nothing keeps moving the labels once the caller has put them back.
    contextLost = true;
    running = false;
    cancelAnimationFrame(frame);
    onLost();
  };
  canvas.addEventListener('webglcontextlost', lost);
  redraw();

  return {
    setRunning(next) {
      if (contextLost || next === running) return;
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
