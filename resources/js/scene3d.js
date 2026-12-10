import {
    WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh,
    IcosahedronGeometry, TorusGeometry, TorusKnotGeometry, OctahedronGeometry, BoxGeometry, DodecahedronGeometry,
    MeshStandardMaterial, AmbientLight, DirectionalLight, PointLight,
} from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const LIME = 0xcdd32c;
const INK = 0x230d0e;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Shared plumbing: renderer, resize, pointer, visibility-based pausing. Returns null when WebGL is unavailable. */
function createStage(host, { fov = 40, z = 7 } = {}) {
    let renderer;
    try {
        renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (e) {
        return null;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.domElement.setAttribute('aria-hidden', 'true');
    host.prepend(renderer.domElement);

    const scene = new Scene();
    const camera = new PerspectiveCamera(fov, 1, 0.1, 50);
    camera.position.z = z;
    scene.add(new AmbientLight(0xffffff, 1.5));
    const key = new DirectionalLight(0xffffff, 2.4); key.position.set(4, 5, 6); scene.add(key);
    const rim = new PointLight(LIME, 40, 20); rim.position.set(-5, -2, 3); scene.add(rim);

    const pointer = { x: 0, y: 0 };
    const resize = () => {
        const { clientWidth: w, clientHeight: h } = host;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
    };
    resize();
    new ResizeObserver(resize).observe(host);
    addEventListener('pointermove', (e) => {
        pointer.x = (e.clientX / innerWidth) * 2 - 1;
        pointer.y = (e.clientY / innerHeight) * 2 - 1;
    }, { passive: true });

    let visible = true, last = performance.now(), frame = 0, onTick = () => {};
    const loop = (now) => {
        frame = 0;
        if (!visible || document.hidden) return;
        const dt = Math.min((now - last) / 1000, 0.05); last = now;
        onTick(now / 1000, dt, pointer);
        renderer.render(scene, camera);
        if (!calm) frame = requestAnimationFrame(loop);
    };
    const start = () => { if (!frame) { last = performance.now(); frame = requestAnimationFrame(loop); } };
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); }).observe(host);
    document.addEventListener('visibilitychange', start);

    return { scene, camera, start, run: (fn) => { onTick = fn; start(); } };
}

const std = (color, extra = {}) => new MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.15, ...extra });

/** Hero: a living lime blob inside orbiting rings, with floating shapes. */
export function mountHero(host) {
    const stage = createStage(host, { z: 9.6 });
    if (!stage) return false;
    const { scene } = stage;

    let blobGeo = new IcosahedronGeometry(1.55, 14);
    blobGeo.deleteAttribute('normal'); blobGeo.deleteAttribute('uv');
    blobGeo = mergeVertices(blobGeo); // shared vertices => smooth shading
    blobGeo.computeVertexNormals();
    const base = blobGeo.attributes.position.array.slice();
    const blob = new Mesh(blobGeo, std(LIME, { roughness: 0.45 }));
    scene.add(blob);

    const ringA = new Mesh(new TorusGeometry(2.3, 0.055, 16, 140), std(INK, { roughness: 0.5 }));
    const ringB = new Mesh(new TorusGeometry(2.65, 0.03, 12, 140), std(LIME));
    ringA.rotation.x = 1.2; ringB.rotation.set(0.5, 0.6, 0);
    scene.add(ringA, ringB);

    const shapes = new Group();
    const defs = [
        [new OctahedronGeometry(0.28), INK, 2.4, 0.0, 0.9],
        [new BoxGeometry(0.34, 0.34, 0.34), LIME, 2.6, 2.1, 0.7],
        [new DodecahedronGeometry(0.26), 0xffffff, 2.3, 4.0, 1.1],
        [new TorusGeometry(0.2, 0.07, 12, 32), INK, 2.7, 5.2, 0.6],
        [new OctahedronGeometry(0.18), LIME, 2.1, 1.0, 1.3],
    ].map(([geo, color, radius, phase, speed]) => {
        const m = new Mesh(geo, std(color));
        m.userData = { radius, phase, speed };
        shapes.add(m);
        return m;
    });
    scene.add(shapes);

    const pos = blobGeo.attributes.position;
    const tick = (t, dt, p) => {
        const k = calm ? 0 : 1;
        for (let i = 0; i < pos.count; i++) {
            const x = base[i * 3], y = base[i * 3 + 1], z = base[i * 3 + 2];
            const n = Math.sin(x * 1.6 + t * 0.9) + Math.sin(y * 1.9 + t * 1.1) + Math.sin(z * 1.7 + t * 0.7);
            const s = 1 + n * 0.055 * k;
            pos.setXYZ(i, x * s, y * s, z * s);
        }
        pos.needsUpdate = true;
        blobGeo.computeVertexNormals();

        const scroll = Math.min(scrollY / 800, 1);
        blob.rotation.y += dt * 0.25;
        blob.rotation.x += (p.y * 0.4 - blob.rotation.x) * 0.05;
        ringA.rotation.z += dt * 0.35;
        ringB.rotation.y += dt * 0.25;
        ringA.rotation.x = 1.2 + p.y * 0.3 + scroll;
        shapes.children.forEach((m) => {
            const { radius, phase, speed } = m.userData;
            const a = phase + t * speed * 0.35;
            m.position.set(Math.cos(a) * radius, Math.sin(a * 0.8) * 1.4, Math.sin(a) * radius * 0.5);
            m.rotation.x += dt * speed; m.rotation.y += dt * speed * 0.8;
        });
        scene.rotation.y += (p.x * 0.45 - scene.rotation.y) * 0.05;
    };
    stage.run(tick);
    return true;
}

/** CTA card: a spinning ink torus knot that follows the cursor. */
export function mountCta(host) {
    const stage = createStage(host, { fov: 35, z: 6 });
    if (!stage) return false;
    const knot = new Mesh(new TorusKnotGeometry(1, 0.34, 180, 24), std(INK, { roughness: 0.25, metalness: 0.3 }));
    stage.scene.add(knot);
    stage.scene.background = null;
    stage.run((t, dt, p) => {
        knot.rotation.x += dt * 0.5;
        knot.rotation.y += dt * 0.7;
        knot.position.x += (p.x * 0.5 - knot.position.x) * 0.05;
        knot.position.y += (-p.y * 0.4 - knot.position.y) * 0.05;
    });
    return true;
}
