import {
    WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, Box3, Vector3, Shape, Path, Points, BufferGeometry, Float32BufferAttribute,
    IcosahedronGeometry, TorusGeometry, TorusKnotGeometry, OctahedronGeometry, BoxGeometry, DodecahedronGeometry,
    SphereGeometry, CylinderGeometry, ConeGeometry, RingGeometry, ExtrudeGeometry,
    MeshStandardMaterial, MeshBasicMaterial, PointsMaterial, AmbientLight, DirectionalLight, PointLight, BackSide, DoubleSide,
} from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const LIME = 0xcdd32c;
const INK = 0x230d0e;
const WHITE = 0xffffff;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Shared plumbing: renderer, resize, pointer, visibility-based pausing. Returns null when WebGL is unavailable. */
function createStage(host, { fov = 40, z = 7, onResize } = {}) {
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
    const camera = new PerspectiveCamera(fov, 1, 0.1, 80);
    camera.position.z = z;
    scene.add(new AmbientLight(0xffffff, 1.5));
    const key = new DirectionalLight(0xffffff, 2.4); key.position.set(4, 5, 6); scene.add(key);
    const rim = new PointLight(LIME, 22, 24); rim.position.set(-5, -2, 3); scene.add(rim);

    const pointer = { x: 0, y: 0, cx: -9999, cy: -9999 };
    const resize = () => {
        const { clientWidth: w, clientHeight: h } = host;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        onResize?.(camera, w, h);
        camera.updateProjectionMatrix();
    };
    resize();
    new ResizeObserver(resize).observe(host);
    addEventListener('pointermove', (e) => {
        pointer.x = (e.clientX / innerWidth) * 2 - 1;
        pointer.y = (e.clientY / innerHeight) * 2 - 1;
        pointer.cx = e.clientX; pointer.cy = e.clientY;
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

    return { scene, camera, run: (fn) => { onTick = fn; start(); } };
}

const std = (color, extra = {}) => new MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.15, ...extra });
const box = (w, h, d, color, extra) => new Mesh(new BoxGeometry(w, h, d), std(color, extra));
const at = (m, x, y, z = 0) => { m.position.set(x, y, z); return m; };
const lerp = (a, b, k) => a + (b - a) * k;

/* ---------- Hero ---------- */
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
    [
        [new OctahedronGeometry(0.28), INK, 2.4, 0.0, 0.9],
        [new BoxGeometry(0.34, 0.34, 0.34), LIME, 2.6, 2.1, 0.7],
        [new DodecahedronGeometry(0.26), WHITE, 2.3, 4.0, 1.1],
        [new TorusGeometry(0.2, 0.07, 12, 32), INK, 2.7, 5.2, 0.6],
        [new OctahedronGeometry(0.18), LIME, 2.1, 1.0, 1.3],
    ].forEach(([geo, color, radius, phase, speed]) => {
        const m = new Mesh(geo, std(color));
        m.userData = { radius, phase, speed };
        shapes.add(m);
    });
    scene.add(shapes);

    const pos = blobGeo.attributes.position;
    stage.run((t, dt, p) => {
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
    });
    return true;
}

/* ---------- CTA card ---------- */
export function mountCta(host) {
    const stage = createStage(host, { fov: 35, z: 6 });
    if (!stage) return false;
    const knot = new Mesh(new TorusKnotGeometry(1, 0.34, 180, 24), std(INK, { roughness: 0.25, metalness: 0.3 }));
    stage.scene.add(knot);
    stage.run((t, dt, p) => {
        knot.rotation.x += dt * 0.5;
        knot.rotation.y += dt * 0.7;
        knot.position.x += (p.x * 0.5 - knot.position.x) * 0.05;
        knot.position.y += (-p.y * 0.4 - knot.position.y) * 0.05;
    });
    return true;
}

/* ---------- Services page: one 3D object per service ---------- */
const SERVICE_MODELS = {
    // a browser window
    'website-development': (main, alt) => {
        const g = new Group();
        g.add(box(3, 2.1, 0.14, alt));
        g.add(at(box(3, 0.34, 0.18, main), 0, 0.88, 0.02));
        [0, 1, 2].forEach((i) => g.add(at(new Mesh(new SphereGeometry(0.07, 16, 16), std(alt)), -1.3 + i * 0.2, 0.88, 0.14)));
        g.add(at(box(2.5, 0.7, 0.2, main), 0, 0.2, 0.06));
        g.add(at(box(1.1, 0.5, 0.2, main), -0.65, -0.62, 0.06));
        g.add(at(box(1.1, 0.5, 0.2, 0xd9d9cc), 0.65, -0.62, 0.06));
        return g;
    },
    // three layered design cards
    'web-design-revamp': (main, alt) => {
        const g = new Group();
        [[-0.6, -0.2, alt], [0, 0, main], [0.6, 0.2, alt]].forEach(([z, r, c]) => {
            const m = box(2.4, 1.6, 0.1, c); m.position.z = z; m.rotation.z = r; g.add(m);
        });
        const dot = at(new Mesh(new CylinderGeometry(0.32, 0.32, 0.14, 40), std(WHITE)), 0.5, 0.25, 0.9);
        dot.rotation.x = Math.PI / 2;
        g.add(dot);
        return g;
    },
    // a calendar
    'event-management': (main, alt) => {
        const g = new Group();
        g.add(box(2.6, 2.4, 0.2, alt));
        g.add(at(box(2.6, 0.55, 0.26, main), 0, 0.92, 0.02));
        [-0.7, 0.7].forEach((x) => g.add(at(new Mesh(new TorusGeometry(0.15, 0.045, 12, 24), std(main)), x, 1.3, 0.05)));
        for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
            const hot = r === 1 && c === 2;
            g.add(at(box(0.38, 0.38, 0.1, hot ? main : 0xdcdccf), -0.95 + c * 0.63, 0.25 - r * 0.55, 0.14));
        }
        return g;
    },
    // a page and a pen
    'content-writing': (main, alt) => {
        const g = new Group();
        g.add(box(2.1, 2.7, 0.08, alt));
        [0.85, 0.45, 0.05, -0.35].forEach((y, i) => g.add(at(box(i === 0 ? 1.0 : 1.5, 0.08, 0.1, i === 0 ? main : 0xdcdccf), i === 0 ? -0.4 : 0, y, 0.08)));
        const pen = new Group();
        pen.add(new Mesh(new CylinderGeometry(0.15, 0.15, 2.2, 24), std(main)));
        pen.add(at(new Mesh(new ConeGeometry(0.15, 0.5, 24), std(INK)), 0, -1.35, 0));
        pen.rotation.z = 0.7; pen.position.set(0.9, -0.2, 0.4);
        g.add(pen);
        return g;
    },
};

export function mountService(host) {
    const build = SERVICE_MODELS[host.dataset.svc3d];
    if (!build) return false;
    const stage = createStage(host, { fov: 35, z: 8.4 });
    if (!stage) return false;
    const onInk = host.dataset.on === 'ink';
    const rig = new Group();
    rig.add(build(onInk ? LIME : INK, WHITE));
    stage.scene.add(rig);
    stage.run((t, dt, p) => {
        rig.rotation.y = Math.sin(t * 0.7) * 0.55 + p.x * 0.35;
        rig.rotation.x = Math.sin(t * 0.5) * 0.12 + p.y * 0.2;
        rig.position.y = Math.sin(t * 1.1) * 0.12;
    });
    return true;
}

/* ---------- Footer: extruded block-letter CRAVIO ---------- */
const H = 2, S = 0.56, GAP = 0.42;
const extrude = (shape, depth = 0.4) => new ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.04, bevelSegments: 3, curveSegments: 40 });
const poly = (pts) => { const s = new Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return s; };
const ring = (w, gap = 0) => {
    const rx = w / 2, ry = H / 2, s = new Shape();
    if (gap) {
        s.absellipse(rx, ry, rx, ry, gap, Math.PI * 2 - gap, false);
        s.absellipse(rx, ry, rx - S, ry - S, Math.PI * 2 - gap, gap, true);
        s.closePath();
    } else {
        s.absellipse(rx, ry, rx, ry, 0, Math.PI * 2, false);
        const hole = new Path(); hole.absellipse(rx, ry, rx - S, ry - S, 0, Math.PI * 2, true); s.holes.push(hole);
    }
    return [extrude(s)];
};
const LETTERS = {
    C: { w: 1.8, parts: () => ring(1.8, 0.62) },
    R: {
        w: 1.6,
        parts: () => {
            const w = 1.6, y0 = H * 0.44, r = (H - y0) / 2, cx = w - r, cy = y0 + r;
            const bowl = new Shape();
            bowl.moveTo(0, y0); bowl.lineTo(0, H); bowl.lineTo(cx, H);
            bowl.absarc(cx, cy, r, Math.PI / 2, -Math.PI / 2, true); bowl.lineTo(0, y0);
            const hole = new Path();
            hole.moveTo(S, y0 + S); hole.lineTo(cx, y0 + S);
            hole.absarc(cx, cy, r - S, -Math.PI / 2, Math.PI / 2, false); hole.lineTo(S, H - S);
            bowl.holes.push(hole);
            return [extrude(bowl), extrude(poly([[0, 0], [S, 0], [S, H], [0, H]])), extrude(poly([[w * 0.3, y0 + 0.05], [w * 0.3 + S * 1.1, y0 + 0.05], [w + 0.02, 0], [w - S * 1.1 + 0.02, 0]]))];
        },
    },
    A: {
        w: 2,
        parts: () => {
            const w = 2, m = w / 2, y0 = H * 0.26, xl = S + (m - S / 2) * (y0 / H);
            return [
                extrude(poly([[0, 0], [S, 0], [m + S / 2, H], [m - S / 2, H]])),
                extrude(poly([[w, 0], [w - S, 0], [m - S / 2, H], [m + S / 2, H]])),
                extrude(poly([[xl - 0.05, y0], [w - xl + 0.05, y0], [w - xl + 0.05, y0 + S * 0.7], [xl - 0.05, y0 + S * 0.7]])),
            ];
        },
    },
    V: {
        w: 2,
        parts: () => { const w = 2; return [extrude(poly([[0, H], [S * 1.05, H], [w / 2, S * 1.5], [w - S * 1.05, H], [w, H], [w / 2 + S * 0.6, 0], [w / 2 - S * 0.6, 0]]))]; },
    },
    I: { w: S, parts: () => [extrude(poly([[0, 0], [S, 0], [S, H], [0, H]]))] },
    O: { w: 1.9, parts: () => ring(1.9) },
};

export function mountWord(host) {
    let group;
    const fit = (camera) => {
        if (!group) return;
        const size = new Box3().setFromObject(group).getSize(new Vector3());
        const tan = Math.tan((camera.fov * Math.PI) / 360);
        camera.position.z = Math.max((size.x * 0.54) / (tan * camera.aspect), (size.y * 0.8) / tan);
    };
    const stage = createStage(host, { fov: 30, z: 30, onResize: fit });
    if (!stage) return false;

    group = new Group();
    const letters = [];
    let x = 0;
    'CRAVIO'.split('').forEach((ch) => {
        const def = LETTERS[ch];
        const letter = new Group();
        def.parts().forEach((geo) => letter.add(new Mesh(geo, std(LIME, { roughness: 0.38, metalness: 0.2 }))));
        letter.position.x = x;
        letter.userData = { cx: x + def.w / 2 };
        x += def.w + GAP;
        group.add(letter); letters.push(letter);
    });
    const size = new Box3().setFromObject(group).getSize(new Vector3());
    const c = new Box3().setFromObject(group).getCenter(new Vector3());
    letters.forEach((l) => { l.position.x -= c.x; l.position.y -= c.y; l.userData.cx -= c.x; l.userData.y0 = l.position.y; });
    stage.scene.add(group);
    fit(stage.camera);
    stage.camera.updateProjectionMatrix();

    const half = size.x / 2;
    stage.run((t, dt, p) => {
        const r = host.getBoundingClientRect();
        const inside = p.cy > r.top - 80 && p.cy < r.bottom + 80;
        const nx = inside ? ((p.cx - r.left) / r.width) * 2 - 1 : 9;
        letters.forEach((l, i) => {
            const d = nx - l.userData.cx / half;
            const near = Math.max(0, 1 - Math.abs(d) * 2.2);
            l.position.z = lerp(l.position.z, near * 1.1, 0.12);
            l.rotation.y = lerp(l.rotation.y, -d * 0.25 * near, 0.12);
            l.position.y = l.userData.y0 + Math.sin(t * 1.2 + i * 0.7) * 0.05;
        });
        group.rotation.x = lerp(group.rotation.x, inside ? p.y * 0.12 : 0, 0.05);
    });
    return true;
}

/* ---------- Page heroes: drifting shapes on the sides ---------- */
export function mountBackdrop(host) {
    const stage = createStage(host, { z: 12 });
    if (!stage) return false;
    const group = new Group();
    const geos = [() => new OctahedronGeometry(0.5), () => new BoxGeometry(0.7, 0.7, 0.7), () => new DodecahedronGeometry(0.5), () => new TorusGeometry(0.42, 0.14, 14, 36), () => new IcosahedronGeometry(0.5, 0)];
    const colors = [LIME, INK, LIME, WHITE, INK];
    for (let i = 0; i < 16; i++) {
        const m = new Mesh(geos[i % 5](), std(colors[i % 5]));
        const side = i % 2 ? 1 : -1;
        m.position.set(side * (10 + ((i * 37) % 70) / 10), ((i * 53) % 80) / 10 - 4, ((i * 29) % 40) / 10 - 3);
        m.userData = { s: 0.4 + ((i * 17) % 10) / 12, y0: m.position.y, ph: i };
        m.scale.setScalar(0.7 + ((i * 11) % 8) / 10);
        group.add(m);
    }
    const wire = new Mesh(new IcosahedronGeometry(2.6, 1), new MeshBasicMaterial({ color: INK, wireframe: true, transparent: true, opacity: 0.18 }));
    wire.position.set(15, 0.3, -2);
    group.add(wire);
    stage.scene.add(group);
    stage.run((t, dt, p) => {
        group.children.forEach((m) => {
            if (m === wire) return;
            m.rotation.x += dt * m.userData.s; m.rotation.y += dt * m.userData.s * 0.7;
            m.position.y = m.userData.y0 + Math.sin(t * 0.6 + m.userData.ph) * 0.35;
        });
        wire.rotation.y += dt * 0.15; wire.rotation.x += dt * 0.08;
        group.position.x = lerp(group.position.x, -p.x * 0.6, 0.04);
        group.position.y = lerp(group.position.y, p.y * 0.3, 0.04);
    });
    return true;
}

/* ---------- Process: one object that evolves as you scroll through the steps ---------- */
export function mountProcess(host) {
    const layout = host.closest('.process__layout');
    const steps = layout ? [...layout.querySelectorAll('.step')] : [];
    const stage = createStage(host, { fov: 35, z: 8 });
    if (!stage) return false;

    // 1 Discovery: a loose cloud of points
    const pts = [];
    for (let i = 0; i < 520; i++) {
        const u = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, r = 1.9 * Math.cbrt(Math.random()), s = Math.sqrt(1 - u * u);
        pts.push(r * s * Math.cos(a), r * u, r * s * Math.sin(a));
    }
    const cloudGeo = new BufferGeometry(); cloudGeo.setAttribute('position', new Float32BufferAttribute(pts, 3));
    const cloud = new Points(cloudGeo, new PointsMaterial({ color: LIME, size: 0.07 }));
    // 2 Strategy: a wireframe blueprint
    const blue = new Group();
    blue.add(new Mesh(new IcosahedronGeometry(1.8, 1), new MeshBasicMaterial({ color: LIME, wireframe: true })));
    blue.add(new Mesh(new TorusGeometry(2.4, 0.02, 8, 120), new MeshBasicMaterial({ color: WHITE })));
    // 3 Build: stacked blocks
    const blocks = new Group();
    [[3, -1.1], [2, -0.35], [1, 0.4]].forEach(([n, y], row) => {
        const d = 0.62;
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
            const b = box(0.55, 0.55, 0.55, (i + j + row) % 2 ? LIME : WHITE);
            b.position.set((i - (n - 1) / 2) * d, y, (j - (n - 1) / 2) * d);
            blocks.add(b);
        }
    });
    // 4 Launch: a rocket
    const rocket = new Group();
    rocket.add(new Mesh(new CylinderGeometry(0.38, 0.38, 1.7, 32), std(WHITE)));
    rocket.add(at(new Mesh(new ConeGeometry(0.38, 0.8, 32), std(LIME)), 0, 1.25, 0));
    rocket.add(at(new Mesh(new SphereGeometry(0.15, 16, 16), std(INK)), 0, 0.35, 0.36));
    [0, 1, 2].forEach((i) => { const f = box(0.08, 0.7, 0.55, LIME); const a = (i * Math.PI * 2) / 3; f.position.set(Math.cos(a) * 0.46, -0.85, Math.sin(a) * 0.46); f.rotation.y = -a; rocket.add(f); });
    const flame = new Mesh(new ConeGeometry(0.24, 0.8, 24), new MeshBasicMaterial({ color: LIME }));
    flame.position.y = -1.6; flame.rotation.x = Math.PI; rocket.add(flame);
    rocket.rotation.z = -0.35;

    const stages = [cloud, blue, blocks, rocket];
    const scales = [1, 0, 0, 0];
    stages.forEach((s, i) => { s.scale.setScalar(Math.max(scales[i], 0.0001)); stage.scene.add(s); });

    let current = 0;
    const setCurrent = (i) => { current = i; steps.forEach((el, k) => el.classList.toggle('is-current', k === i)); };
    setCurrent(0);
    if (steps.length) {
        const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) setCurrent(steps.indexOf(e.target)); }), { rootMargin: '-42% 0px -42% 0px' });
        steps.forEach((s) => io.observe(s));
    }

    stage.run((t, dt, p) => {
        stages.forEach((s, i) => {
            scales[i] = lerp(scales[i], i === current ? 1 : 0, 0.09);
            s.scale.setScalar(Math.max(scales[i], 0.0001));
            s.visible = scales[i] > 0.02;
            s.rotation.y += dt * (i === 3 ? 0.4 : 0.3);
        });
        cloud.rotation.x = t * 0.1;
        flame.scale.y = 1 + Math.sin(t * 22) * 0.15;
        rocket.position.y = Math.sin(t * 1.5) * 0.18;
        stage.scene.rotation.x = lerp(stage.scene.rotation.x, p.y * 0.2, 0.05);
    });
    return true;
}

/* ---------- Globe: UAE highlighted, honest about "worldwide" ---------- */
export function mountGlobe(host) {
    const stage = createStage(host, { fov: 35, z: 8.4 });
    if (!stage) return false;
    const R = 2.2, g = new Group();
    g.add(new Mesh(new SphereGeometry(R - 0.03, 48, 48), std(0x3a1a1c, { roughness: 0.8 })));
    g.add(new Mesh(new SphereGeometry(R * 1.12, 48, 48), new MeshBasicMaterial({ color: LIME, transparent: true, opacity: 0.1, side: BackSide })));

    const dots = [], n = 1600, golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
        const y = 1 - (i / (n - 1)) * 2, r = Math.sqrt(1 - y * y), a = i * golden;
        dots.push(Math.cos(a) * r * R, y * R, Math.sin(a) * r * R);
    }
    const dg = new BufferGeometry(); dg.setAttribute('position', new Float32BufferAttribute(dots, 3));
    g.add(new Points(dg, new PointsMaterial({ color: LIME, size: 0.075, transparent: true, opacity: 1 })));

    // UAE: 24.5N, 54.4E
    const lat = (24.5 * Math.PI) / 180, lon = (54.4 * Math.PI) / 180;
    const dir = new Vector3(Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon));
    const pin = new Mesh(new SphereGeometry(0.1, 20, 20), new MeshBasicMaterial({ color: WHITE }));
    pin.position.copy(dir).multiplyScalar(R + 0.02);
    const pulse = new Mesh(new RingGeometry(0.12, 0.17, 40), new MeshBasicMaterial({ color: LIME, side: DoubleSide, transparent: true }));
    pulse.position.copy(pin.position); pulse.lookAt(pin.position.clone().multiplyScalar(2));
    g.add(pin, pulse);
    [[1.6, 0.5], [1.6, -0.5]].forEach(([tilt, z], i) => {
        const orbit = new Mesh(new TorusGeometry(R * 1.28, 0.012, 8, 160), new MeshBasicMaterial({ color: i ? WHITE : LIME, transparent: true, opacity: 0.35 }));
        orbit.rotation.set(tilt, 0, z); stage.scene.add(orbit);
    });
    stage.scene.add(g);

    const face = -Math.atan2(dir.x, dir.z); // rotate so the UAE faces the camera
    stage.run((t, dt, p) => {
        g.rotation.y = face + Math.sin(t * 0.4) * 0.32 + p.x * 0.25;
        g.rotation.x = lerp(g.rotation.x, 0.25 + p.y * 0.2, 0.05);
        const k = (t % 2) / 2;
        pulse.scale.setScalar(1 + k * 3);
        pulse.material.opacity = 1 - k;
    });
    return true;
}
