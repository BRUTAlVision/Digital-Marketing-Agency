const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Nav state, scroll progress, back-to-top
const nav = $('#nav'), bar = $('#progress'), toTop = $('#toTop');
const onScroll = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle('nav--scrolled', y > 10);
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    toTop.classList.toggle('is-on', y > 700);
};
onScroll();
addEventListener('scroll', onScroll, { passive: true });
toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

// Mobile menu
const burger = $('#burger');
const setMenu = (open) => {
    nav.classList.toggle('nav--open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? burger.dataset.closeLabel : burger.dataset.openLabel);
    document.body.classList.toggle('no-scroll', open);
};
burger.addEventListener('click', () => setMenu(!nav.classList.contains('nav--open')));
$$('#navLinks a, .nav__cta').forEach((a) => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('nav--open')) { setMenu(false); burger.focus(); } });
addEventListener('resize', () => innerWidth > 760 && setMenu(false));
$('.nav__mobile-foot .btn')?.addEventListener('click', () => setMenu(false));

// Reveal on scroll
const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
}), { threshold: 0.15 });
$$('.reveal').forEach((el) => io.observe(el));

// Rotating hero word
const rot = $('#rotator');
if (rot && !calm) {
    const words = JSON.parse(rot.dataset.words);
    let i = 0;
    setInterval(() => {
        rot.classList.add('is-out');
        setTimeout(() => { i = (i + 1) % words.length; rot.textContent = words[i]; rot.classList.remove('is-out'); }, 350);
    }, 2400);
}

// Process line fills as you scroll
const steps = $('#steps'), fill = $('#stepsFill');
if (steps) {
    const upd = () => {
        const r = steps.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (innerHeight * 0.75 - r.top) / (r.height || 1)));
        fill.style.setProperty('--p', p);
    };
    upd(); addEventListener('scroll', upd, { passive: true });
}

if (fine && !calm) {
    // Spotlight follows cursor on cards
    $$('.spot').forEach((el) => el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', e.clientX - r.left + 'px');
        el.style.setProperty('--my', e.clientY - r.top + 'px');
        if (el.matches('.card, .step')) {
            el.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 8 + 'deg');
            el.style.setProperty('--rx', (0.5 - (e.clientY - r.top) / r.height) * 8 + 'deg');
        }
    }));
    $$('.spot').forEach((el) => el.addEventListener('pointerleave', () => {
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
    }));
    // Magnetic buttons
    $$('.magnetic').forEach((el) => {
        el.addEventListener('pointermove', (e) => {
            const r = el.getBoundingClientRect();
            el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
        });
        el.addEventListener('pointerleave', () => (el.style.transform = ''));
    });
    // Hero parallax
    const hero = $('#home');
    hero?.addEventListener('pointermove', (e) => {
        const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
        hero.style.setProperty('--px', x.toFixed(3));
        hero.style.setProperty('--py', y.toFixed(3));
    });
}

// Contact form -> mailto (no backend needed)
const form = $('#contactForm');
form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameEl = $('#cName'), nameErr = $('#cNameErr'), btn = $('#cBtn'), status = $('#cStatus');
    if (!nameEl.value.trim()) {
        nameErr.textContent = 'Please tell us your name so we know who to reply to.';
        nameEl.setAttribute('aria-invalid', 'true');
        nameEl.focus();
        return;
    }
    btn.classList.add('is-loading');
    status.textContent = 'Opening your email app… if nothing happens, email us at ' + form.dataset.email;
    setTimeout(() => btn.classList.remove('is-loading'), 3000);
    const topics = $$('input[name=topic]:checked', form).map((c) => c.value);
    const name = $('#cName').value.trim(), msg = $('#cMsg').value.trim();
    const body = `Hi Cravio,\n\n${name ? `I'm ${name}. ` : ''}I'd like to book a free strategy call.\n\n` +
        `Interested in: ${topics.join(', ') || 'Not sure yet'}\n\n${msg}`;
    location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent('Free Strategy Call')}&body=${encodeURIComponent(body)}`;
});

$('#cName')?.addEventListener('input', (e) => {
    e.target.removeAttribute('aria-invalid');
    $('#cNameErr').textContent = '';
});

// Sticky mobile CTA: show after the hero, hide near the page end
const sticky = $('#stickyCta');
if (sticky) {
    const tick = () => {
        const max = document.documentElement.scrollHeight - innerHeight;
        sticky.classList.toggle('is-on', scrollY > 500 && scrollY < max - 500);
    };
    tick(); addEventListener('scroll', tick, { passive: true });
}

// Services jump bar: highlight the service in view
const jumps = $$('[data-jump]');
if (jumps.length) {
    const jio = new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting) jumps.forEach((a) => a.classList.toggle('is-active', a.hash === '#' + e.target.id));
    }), { rootMargin: '-40% 0px -50% 0px' });
    jumps.forEach((a) => { const t = document.querySelector(a.hash); t && jio.observe(t); });
}

// Soft glow that follows the cursor (desktop only)
const glow = $('#cursorGlow');
if (glow && fine && !calm) {
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y;
    addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; glow.classList.add('is-on'); }, { passive: true });
    document.addEventListener('pointerleave', () => glow.classList.remove('is-on'));
    const loop = () => {
        x += (tx - x) * 0.12; y += (ty - y) * 0.12;
        glow.style.transform = `translate(${x - 200}px, ${y - 200}px)`;
        requestAnimationFrame(loop);
    };
    loop();
}

// 3D scenes (Three.js): each one loads on demand as it scrolls near; skipped on phones and without WebGL
const SCENES = {
    '[data-hero3d]': 'mountHero', '[data-svc3d]': 'mountService', '[data-word3d]': 'mountWord',
    '[data-bg3d]': 'mountBackdrop', '[data-process3d]': 'mountProcess', '[data-globe3d]': 'mountGlobe',
};
const conn = navigator.connection || {};
const weakDevice = conn.saveData || /(^|-)(2g|3g)$/.test(conn.effectiveType || '')
    || (navigator.deviceMemory && navigator.deviceMemory < 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4);
if (!matchMedia('(max-width: 600px)').matches && !weakDevice) {
    const boot = () => {
        let lib;
        const mount = (el, fn) => (lib ??= import('./scene3d.js'))
            .then((m) => m[fn](el))
            .then((ok) => el.classList.add(ok ? 'has-3d' : 'no-3d'))
            .catch(() => el.classList.add('no-3d'));
        const io = new IntersectionObserver((entries) => entries.forEach((e) => {
            if (!e.isIntersecting) return;
            io.unobserve(e.target);
            mount(e.target, e.target.dataset.scene);
        }), { rootMargin: '300px' });
        Object.entries(SCENES).forEach(([sel, fn]) => $$(sel).forEach((el) => {
            if (el.offsetParent === null) return; // hidden at this breakpoint
            el.dataset.scene = fn;
            io.observe(el);
        }));
    };
    // Only after the page has fully loaded and the browser is idle, so 3D never competes with first paint
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 800));
    document.readyState === 'complete' ? idle(boot) : addEventListener('load', () => idle(boot), { once: true });
}
