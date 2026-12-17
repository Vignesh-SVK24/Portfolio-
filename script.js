// ===== PRELOADER =====
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('preloader').classList.add('hidden');
        animateHero();
    }, 1200);
});

// ===== CUSTOM CURSOR =====
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mouseX = 0, mouseY = 0, posX = 0, posY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    if (cursor) { cursor.style.left = mouseX + 'px'; cursor.style.top = mouseY + 'px'; }
});

function animateCursor() {
    posX += (mouseX - posX) * 0.1;
    posY += (mouseY - posY) * 0.1;
    if (follower) { follower.style.left = posX + 'px'; follower.style.top = posY + 'px'; }
    requestAnimationFrame(animateCursor);
}
animateCursor();

// Hover effects on interactive elements
document.querySelectorAll('a, button, .project-card, .dot').forEach(el => {
    el.addEventListener('mouseenter', () => {
        if (follower) { follower.style.width = '60px'; follower.style.height = '60px'; follower.style.borderColor = 'rgba(142,202,230,0.5)'; }
    });
    el.addEventListener('mouseleave', () => {
        if (follower) { follower.style.width = '40px'; follower.style.height = '40px'; follower.style.borderColor = 'rgba(255,255,255,0.5)'; }
    });
});

// ===== HERO ANIMATION (Slow Mask Rise) =====
function animateHero() {
    const heroSection = document.getElementById('hero');
    if (heroSection) {
        requestAnimationFrame(() => {
            heroSection.classList.add('hero-revealed');
        });
    }
}

// ===== "V" LOGO NAVIGATION DRAWER =====
const navLogoToggle = document.getElementById('navLogoToggle');
const sideNav = document.getElementById('sideNav');
const sideNavClose = document.getElementById('sideNavClose');
const navBackdrop = document.getElementById('navBackdrop');

function openSideNav() {
    if (!sideNav) return;
    sideNav.classList.add('open');
    if (navLogoToggle) {
        navLogoToggle.classList.add('active');
        navLogoToggle.setAttribute('aria-expanded', 'true');
    }
    if (navBackdrop) navBackdrop.classList.add('open');
}

function closeSideNav() {
    if (!sideNav) return;
    sideNav.classList.remove('open');
    if (navLogoToggle) {
        navLogoToggle.classList.remove('active');
        navLogoToggle.setAttribute('aria-expanded', 'false');
    }
    if (navBackdrop) navBackdrop.classList.remove('open');
}

if (navLogoToggle) {
    navLogoToggle.addEventListener('click', () => {
        if (sideNav && sideNav.classList.contains('open')) {
            closeSideNav();
        } else {
            openSideNav();
        }
    });
}
if (sideNavClose) sideNavClose.addEventListener('click', closeSideNav);
if (navBackdrop) navBackdrop.addEventListener('click', closeSideNav);

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => closeSideNav());
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sideNav && sideNav.classList.contains('open')) {
        closeSideNav();
    }
});

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const delay = parseFloat(entry.target.dataset.delay || 0) * 1000;
            setTimeout(() => entry.target.classList.add('visible'), delay);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.section [data-animate]').forEach(el => observer.observe(el));

// ===== ACTIVE NAV & DOTS =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    sections.forEach(section => {
        const top = section.offsetTop - 200;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        if (scrollY >= top && scrollY < top + height) {
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            const active = document.querySelector(`.nav-link[data-section="${id}"]`);
            if (active) active.classList.add('active');
            document.querySelectorAll('.dot').forEach(d => d.classList.remove('active'));
            const activeDot = document.querySelector(`.dot[data-target="${id}"]`);
            if (activeDot) activeDot.classList.add('active');
        }
    });
});

// Dot click navigation
document.querySelectorAll('.dot').forEach(dot => {
    dot.addEventListener('click', () => {
        const target = document.getElementById(dot.dataset.target);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

// ===== COUNTER ANIMATION =====
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counters = entry.target.querySelectorAll('.stat-number');
            counters.forEach(counter => {
                const target = parseInt(counter.dataset.count);
                let current = 0;
                const increment = target / 40;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) { current = target; clearInterval(timer); }
                    counter.textContent = Math.floor(current);
                }, 40);
            });
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.about-stats');
if (statsSection) counterObserver.observe(statsSection);

// ===== SMOOTH SCROLL FOR NAV LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== SECURITY: EMAIL DEOBFUSCATION =====
// Email is split across data attributes to prevent bot scraping
document.addEventListener('DOMContentLoaded', () => {
    const emailEls = document.querySelectorAll('.email-protected');
    emailEls.forEach(el => {
        const user = el.dataset.user;
        const domain = el.dataset.domain;
        if (user && domain) {
            const email = user + '@' + domain;
            el.textContent = email;
            el.removeAttribute('data-user');
            el.removeAttribute('data-domain');
        }
    });
});

// ===== SECURITY: RIGHT-CLICK CONTEXT MENU PROTECTION =====
// Prevents casual copying of content/images
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    return false;
});

// ===== SECURITY: KEYBOARD SHORTCUT BLOCKING =====
// Blocks common DevTools and view-source shortcuts
document.addEventListener('keydown', (e) => {
    // F12 — DevTools
    if (e.key === 'F12') { e.preventDefault(); return false; }
    // Ctrl+Shift+I — DevTools
    if (e.ctrlKey && e.shiftKey && e.key === 'I') { e.preventDefault(); return false; }
    // Ctrl+Shift+J — Console
    if (e.ctrlKey && e.shiftKey && e.key === 'J') { e.preventDefault(); return false; }
    // Ctrl+U — View Source
    if (e.ctrlKey && e.key === 'u') { e.preventDefault(); return false; }
    // Ctrl+S — Save page
    if (e.ctrlKey && e.key === 's') { e.preventDefault(); return false; }
    // Ctrl+Shift+C — Element inspector
    if (e.ctrlKey && e.shiftKey && e.key === 'C') { e.preventDefault(); return false; }
});

// ===== SECURITY: IMAGE DRAG PROTECTION =====
// Prevents dragging images to save them
document.querySelectorAll('img').forEach(img => {
    img.setAttribute('draggable', 'false');
    img.addEventListener('dragstart', (e) => e.preventDefault());
});

// ===== SECURITY: TEXT SELECTION PROTECTION =====
// Prevents casual copy-pasting of content (CSS-based)
document.body.style.webkitUserSelect = 'none';
document.body.style.userSelect = 'none';
// Re-enable selection for specific elements if needed
document.querySelectorAll('.skill-tag, .project-tags span').forEach(el => {
    el.style.webkitUserSelect = 'text';
    el.style.userSelect = 'text';
});

// ===== SECURITY: CONSOLE WARNING =====
// Warns visitors who open the console
console.log(
    '%c⚠️ WARNING!',
    'color: #ff4444; font-size: 40px; font-weight: bold; text-shadow: 2px 2px 0 #000;'
);
console.log(
    '%cThis is a browser feature intended for developers.\nIf someone told you to paste something here, it is likely a scam.\nDo NOT paste any code here!',
    'color: #ffffff; font-size: 16px; background: #1a1a1a; padding: 12px; border-radius: 8px;'
);

// ===== SECURITY: LINK SAFETY AUDIT =====
// Ensure all external links have security attributes
document.querySelectorAll('a[target="_blank"]').forEach(link => {
    if (!link.getAttribute('rel') || !link.getAttribute('rel').includes('noopener')) {
        link.setAttribute('rel', 'noopener noreferrer');
    }
});

// ==========================================
// ===== 3D GRAPHICS & THREE.JS ENGINE =====
// ==========================================

function initThreeScene() {
    const canvas = document.getElementById('bg-3d-canvas');
    if (!canvas || typeof THREE === 'undefined') return;
    const isMobile = window.innerWidth <= 768;

    // --- Scene, Camera & Renderer ---
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 3000);
    camera.position.z = 700;

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    // --- Dynamic 3D Lights ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const cyanLight = new THREE.PointLight(0x00f2fe, 1.8, 1200);
    cyanLight.position.set(200, 200, 300);
    scene.add(cyanLight);

    const goldLight = new THREE.PointLight(0xd4af37, 1.4, 1000);
    goldLight.position.set(-250, -100, 250);
    scene.add(goldLight);

    // --- 3D Floating Holographic Geometric Elements ---
    const floatingGroup = new THREE.Group();
    scene.add(floatingGroup);

    // 1. Hero 3D Crystal & Gyroscope
    const crystalGroup = new THREE.Group();
    const icoGeo = new THREE.IcosahedronGeometry(isMobile ? 50 : 70, 1);
    const icoEdges = new THREE.EdgesGeometry(icoGeo);
    const icoLine = new THREE.LineSegments(
        icoEdges,
        new THREE.LineBasicMaterial({ color: 0x00f2fe, transparent: true, opacity: 0.45 })
    );
    const innerGeo = new THREE.IcosahedronGeometry(isMobile ? 40 : 55, 0);
    const innerMat = new THREE.MeshPhongMaterial({
        color: 0x071e33,
        emissive: 0x00f2fe,
        emissiveIntensity: 0.22,
        transparent: true,
        opacity: 0.65,
        shininess: 90
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    crystalGroup.add(innerMesh);
    crystalGroup.add(icoLine);

    const ringGeo = new THREE.TorusGeometry(isMobile ? 75 : 105, 1.8, 16, 80);
    const ringMat = new THREE.MeshBasicMaterial({
        color: 0x8ecae6,
        transparent: true,
        opacity: 0.38,
        wireframe: true
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 3;
    crystalGroup.add(ringMesh);

    crystalGroup.position.set(isMobile ? 120 : 340, 140, -80);
    floatingGroup.add(crystalGroup);

    // 2. Satellite Octahedron (About/Background margin)
    const satGroup = new THREE.Group();
    const octGeo = new THREE.OctahedronGeometry(isMobile ? 38 : 52, 0);
    const octEdges = new THREE.EdgesGeometry(octGeo);
    const octLine = new THREE.LineSegments(
        octEdges,
        new THREE.LineBasicMaterial({ color: 0xd4af37, transparent: true, opacity: 0.42 })
    );
    const octCore = new THREE.Mesh(
        new THREE.OctahedronGeometry(isMobile ? 28 : 40, 0),
        new THREE.MeshPhongMaterial({
            color: 0x1f1604,
            emissive: 0xd4af37,
            emissiveIntensity: 0.25,
            transparent: true,
            opacity: 0.7
        })
    );
    satGroup.add(octCore);
    satGroup.add(octLine);
    satGroup.position.set(isMobile ? -140 : -360, -680, -140);
    floatingGroup.add(satGroup);

    // 3. Projects Torus Knot (Projects margin)
    const tkGeo = new THREE.TorusKnotGeometry(isMobile ? 32 : 48, 10, 64, 16);
    const tkMat = new THREE.MeshStandardMaterial({
        color: 0x00f2fe,
        wireframe: true,
        transparent: true,
        opacity: 0.32,
        roughness: 0.3
    });
    const tkMesh = new THREE.Mesh(tkGeo, tkMat);
    tkMesh.position.set(isMobile ? 130 : 380, -1500, -110);
    floatingGroup.add(tkMesh);

    // --- 3D Ambient Particle Constellation ---
    const particleCount = isMobile ? 350 : 750;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const particleData = [];

    const colorPalette = [
        new THREE.Color(0x8ecae6), // Soft sky blue
        new THREE.Color(0x00f2fe), // Electric Cyan
        new THREE.Color(0xffffff), // Pure Starlight
        new THREE.Color(0xd4af37)  // Subtle Gold
    ];

    for (let i = 0; i < particleCount; i++) {
        const x = (Math.random() - 0.5) * 2000;
        const y = (Math.random() - 0.5) * 3200;
        const z = (Math.random() - 0.5) * 1200;
        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;

        particleData.push({
            originX: x,
            originY: y,
            speed: 0.15 + Math.random() * 0.45,
            phase: Math.random() * Math.PI * 2,
            radius: 8 + Math.random() * 18
        });

        const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
        colors[i * 3] = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Crisp soft particle texture
    const pCanvas = document.createElement('canvas');
    pCanvas.width = 32;
    pCanvas.height = 32;
    const pCtx = pCanvas.getContext('2d');
    const radGrad = pCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
    radGrad.addColorStop(0, 'rgba(255,255,255,1)');
    radGrad.addColorStop(0.3, 'rgba(142,202,230,0.8)');
    radGrad.addColorStop(0.7, 'rgba(0,242,254,0.25)');
    radGrad.addColorStop(1, 'rgba(0,0,0,0)');
    pCtx.fillStyle = radGrad;
    pCtx.beginPath();
    pCtx.arc(16, 16, 16, 0, Math.PI * 2);
    pCtx.fill();
    const particleTex = new THREE.CanvasTexture(pCanvas);

    const particleMat = new THREE.PointsMaterial({
        size: isMobile ? 3.5 : 4.5,
        map: particleTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.75,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const starParticles = new THREE.Points(particleGeo, particleMat);
    scene.add(starParticles);

    // --- Mouse Parallax & Scroll Physics ---
    let targetMouseX = 0, targetMouseY = 0;
    let smoothMouseX = 0, smoothMouseY = 0;

    window.addEventListener('mousemove', (e) => {
        targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
        targetMouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    });

    // Resize Handler
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Pause when tab is inactive to save battery
    let isPageVisible = true;
    document.addEventListener('visibilitychange', () => {
        isPageVisible = !document.hidden;
    });

    // --- Animation Loop ---
    let clock = new THREE.Clock();

    function render3D() {
        requestAnimationFrame(render3D);
        if (!isPageVisible) return;

        const elapsedTime = clock.getElapsedTime();

        // Smooth mouse damping
        smoothMouseX += (targetMouseX - smoothMouseX) * 0.04;
        smoothMouseY += (targetMouseY - smoothMouseY) * 0.04;

        // Camera scroll tracking
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const scrollFrac = maxScroll > 0 ? window.scrollY / maxScroll : 0;
        const targetCamY = -scrollFrac * 2000;

        camera.position.x += (smoothMouseX * 60 - camera.position.x) * 0.04;
        camera.position.y += (targetCamY + smoothMouseY * 40 - camera.position.y) * 0.05;
        camera.rotation.y = -smoothMouseX * 0.04;
        camera.rotation.x = smoothMouseY * 0.04;

        // Interactive 3D Cursor Point Light
        cyanLight.position.x = smoothMouseX * 450;
        cyanLight.position.y = camera.position.y + smoothMouseY * 350;
        cyanLight.position.z = 250 + Math.sin(elapsedTime * 2) * 40;

        // Floating 3D Geometries Animations
        crystalGroup.rotation.x = elapsedTime * 0.22;
        crystalGroup.rotation.y = elapsedTime * 0.32;
        ringMesh.rotation.z = -elapsedTime * 0.45;
        crystalGroup.position.y = 140 + Math.sin(elapsedTime * 1.1) * 18;

        satGroup.rotation.x = -elapsedTime * 0.28;
        satGroup.rotation.y = elapsedTime * 0.36;
        satGroup.position.y = -680 + Math.cos(elapsedTime * 0.95) * 16;

        tkMesh.rotation.x = elapsedTime * 0.18;
        tkMesh.rotation.y = elapsedTime * 0.26;
        tkMesh.position.y = -1500 + Math.sin(elapsedTime * 0.85) * 20;

        // Gentle particle motion
        const posAttr = starParticles.geometry.attributes.position;
        const posArray = posAttr.array;
        for (let i = 0; i < particleCount; i++) {
            const data = particleData[i];
            posArray[i * 3 + 1] = data.originY + Math.sin(elapsedTime * data.speed + data.phase) * data.radius;
            posArray[i * 3] = data.originX + Math.cos(elapsedTime * (data.speed * 0.5) + data.phase) * (data.radius * 0.5);
        }
        posAttr.needsUpdate = true;
        starParticles.rotation.y = elapsedTime * 0.01;

        renderer.render(scene, camera);
    }

    render3D();
}

// ===== 3D CARD INTERACTIVE TILT & SPECULAR SHEEN =====
function initCard3DTilt() {
    if (window.innerWidth < 768) return; // Touch devices keep standard smooth performance
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const tiltCards = document.querySelectorAll('.work-card');

    tiltCards.forEach(card => {
        let glare = card.querySelector('.card-3d-glare');
        if (!glare) {
            glare = document.createElement('div');
            glare.className = 'card-3d-glare';
            card.appendChild(glare);
        }

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-8px) scale3d(1.02, 1.02, 1.02)`;

            const glareX = (x / rect.width) * 100;
            const glareY = (y / rect.height) * 100;
            glare.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 65%)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0) scale3d(1, 1, 1)';
            card.style.transition = 'transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1), border-color 0.35s, box-shadow 0.35s';
        });

        card.addEventListener('mouseenter', () => {
            card.style.transition = 'none';
        });
    });
}

// ===== HERO MULTI-PLANE 3D PARALLAX (Background + Typography + Portrait) =====
function initHero3DParallax() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const heroSection = document.getElementById('hero');
    const heroBgImg = document.querySelector('.hero-bg-img');
    const heroSky = document.querySelector('.hero-anime-sky');
    const heroTypo = document.querySelector('.hero-editorial-typo');
    const heroPortraitImg = document.querySelector('.hero-portrait img');

    if (!heroSection || !heroPortraitImg) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let currentScroll = 0;
    let targetScroll = 0;
    let rafId = null;

    const updateScrollTarget = () => {
        const heroHeight = heroSection.offsetHeight || window.innerHeight;
        const clampedY = Math.min(Math.max(window.scrollY, 0), heroHeight);
        targetScroll = clampedY / heroHeight;
        startLoop();
    };

    const tick = () => {
        const ease = 0.095;
        currentX += (targetX - currentX) * ease;
        currentY += (targetY - currentY) * ease;
        currentScroll += (targetScroll - currentScroll) * ease;

        const isDesktop = window.innerWidth >= 768;
        const px = isDesktop ? currentX : currentX * 0.55;
        const py = isDesktop ? currentY : currentY * 0.55;

        // Plane 1: Background (slowest counter-motion, 6-8px + subtle scroll)
        const bgX = (px * -7).toFixed(2);
        const bgY = (py * -6 + currentScroll * 28).toFixed(2);
        if (heroBgImg) {
            heroBgImg.style.transform = `scale(1.06) translate3d(${bgX}px, ${bgY}px, 0)`;
        }
        if (heroSky) {
            heroSky.style.transform = `translate3d(${(px * -9).toFixed(2)}px, ${(py * -7 + currentScroll * 20).toFixed(2)}px, 0)`;
        }

        // Plane 2: Background Typography (counter-depth separation behind portrait)
        if (heroTypo) {
            const typoX = (px * -13).toFixed(2);
            const typoY = (py * -10 + currentScroll * 48).toFixed(2);
            heroTypo.style.transform = `translate3d(${typoX}px, ${typoY}px, 0)`;
        }

        // Plane 3: Foreground Portrait (prominent 3D depth, tilt, lift & dynamic shadow)
        const rotY = isDesktop ? (px * 6.5).toFixed(2) : (px * 3.5).toFixed(2);
        const rotX = isDesktop ? (-py * 4.5).toFixed(2) : (-py * 2.5).toFixed(2);
        const portX = (px * 26).toFixed(2);
        const portY = (py * 18 + currentScroll * -22).toFixed(2);
        const shadowX = (-px * 18).toFixed(1);
        const shadowY = (14 - py * 10).toFixed(1);
        heroPortraitImg.style.transform = `perspective(850px) rotateY(${rotY}deg) rotateX(${rotX}deg) translate3d(${portX}px, ${portY}px, 36px) scale(1.03)`;
        heroPortraitImg.style.filter = `contrast(1.04) brightness(0.99) drop-shadow(${shadowX}px ${shadowY}px 28px rgba(30, 43, 28, 0.28))`;

        const settled =
            Math.abs(targetX - currentX) < 0.001 &&
            Math.abs(targetY - currentY) < 0.001 &&
            Math.abs(targetScroll - currentScroll) < 0.001;

        if (!settled) {
            rafId = requestAnimationFrame(tick);
        } else {
            rafId = null;
        }
    };

    const startLoop = () => {
        if (!rafId) {
            rafId = requestAnimationFrame(tick);
        }
    };

    const setPointerFromClient = (clientX, clientY) => {
        const rect = heroSection.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        targetX = Math.max(-0.5, Math.min(0.5, (clientX - rect.left) / rect.width - 0.5)) * 2;
        targetY = Math.max(-0.5, Math.min(0.5, (clientY - rect.top) / rect.height - 0.5)) * 2;
        startLoop();
    };

    heroSection.addEventListener('mousemove', (e) => {
        setPointerFromClient(e.clientX, e.clientY);
    }, { passive: true });

    heroSection.addEventListener('mouseleave', () => {
        targetX = 0;
        targetY = 0;
        startLoop();
    });

    heroSection.addEventListener('touchmove', (e) => {
        if (e.touches && e.touches[0]) {
            setPointerFromClient(e.touches[0].clientX, e.touches[0].clientY);
        }
    }, { passive: true });

    heroSection.addEventListener('touchend', () => {
        targetX = 0;
        targetY = 0;
        startLoop();
    }, { passive: true });

    window.addEventListener('scroll', updateScrollTarget, { passive: true });
}

// ===== 3D RADIAL PROJECT CAROUSEL =====
function initProjectsRadialCarousel() {
    const carousel = document.getElementById('projectsCarousel');
    const stage = document.getElementById('radialStage');
    const track = document.getElementById('radialTrack');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    const pagination = document.getElementById('carouselPagination');

    if (!carousel || !stage || !track) return;

    const cards = Array.from(track.querySelectorAll('.project-card'));
    const total = cards.length;
    if (total === 0) return;

    let activeIndex = 0;
    let dragOffsetPx = 0;
    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let hasMoved = false;

    // Build pagination dots
    const dots = [];
    if (pagination) {
        pagination.innerHTML = '';
        cards.forEach((_, idx) => {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'radial-dot';
            dot.setAttribute('role', 'tab');
            dot.setAttribute('aria-label', `Show project ${idx + 1}`);
            dot.addEventListener('click', () => goTo(idx));
            pagination.appendChild(dot);
            dots.push(dot);
        });
    }

    function getWrappedOffset(index, current, dragShift = 0) {
        const half = Math.floor(total / 2);
        let diff = ((index - current + total + half) % total) - half;
        return diff + dragShift;
    }

    function getLayoutConfig() {
        const w = window.innerWidth;
        if (w <= 768) {
            return {
                maxVisible: 1,
                xStep1: Math.min(w * 0.46, 175),
                xStep2: 250,
                yStep1: 14,
                yStep2: 36,
                zStep1: -145,
                zStep2: -310,
                rot1: 28,
                rot2: 48,
                scale1: 0.80,
                scale2: 0.64,
                op1: 0.55,
                op2: 0,
                dragWidth: 220
            };
        }
        if (w <= 992) {
            return {
                maxVisible: 1,
                xStep1: 220,
                xStep2: 340,
                yStep1: 16,
                yStep2: 44,
                zStep1: -165,
                zStep2: -360,
                rot1: 32,
                rot2: 52,
                scale1: 0.83,
                scale2: 0.66,
                op1: 0.74,
                op2: 0,
                dragWidth: 260
            };
        }
        return {
            maxVisible: 2,
            xStep1: 255,
            xStep2: 420,
            yStep1: 16,
            yStep2: 48,
            zStep1: -175,
            zStep2: -390,
            rot1: 34,
            rot2: 56,
            scale1: 0.84,
            scale2: 0.68,
            op1: 0.82,
            op2: 0.48,
            dragWidth: 280
        };
    }

    function updateCarousel(dragShift = 0) {
        const cfg = getLayoutConfig();

        cards.forEach((card, idx) => {
            const offset = getWrappedOffset(idx, activeIndex, dragShift);
            const abs = Math.abs(offset);
            const sign = offset === 0 ? 0 : Math.sign(offset);

            let tx = 0;
            let ty = 0;
            let tz = 0;
            let ry = 0;
            let scale = 1;
            let opacity = 1;

            if (abs <= 1) {
                tx = offset * cfg.xStep1;
                ty = abs * cfg.yStep1;
                tz = abs * cfg.zStep1;
                ry = -offset * cfg.rot1;
                scale = 1 - abs * (1 - cfg.scale1);
                opacity = 1 - abs * (1 - cfg.op1);
            } else if (abs <= 2) {
                const t = abs - 1;
                tx = sign * (cfg.xStep1 + t * (cfg.xStep2 - cfg.xStep1));
                ty = cfg.yStep1 + t * (cfg.yStep2 - cfg.yStep1);
                tz = cfg.zStep1 + t * (cfg.zStep2 - cfg.zStep1);
                ry = -sign * (cfg.rot1 + t * (cfg.rot2 - cfg.rot1));
                scale = cfg.scale1 - t * (cfg.scale1 - cfg.scale2);
                opacity = cfg.op1 - t * (cfg.op1 - cfg.op2);
            } else {
                tx = sign * (cfg.xStep2 + 70);
                ty = cfg.yStep2 + 28;
                tz = -560;
                ry = -sign * 72;
                scale = 0.55;
                opacity = 0;
            }

            const isVisible = abs <= cfg.maxVisible + 0.35;
            if (!isVisible && abs > 2) {
                opacity = 0;
            }

            const zIndex = Math.round(20 - abs * 5);
            const isActive = idx === activeIndex && Math.abs(dragShift) < 0.2;

            card.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
            card.style.opacity = Math.max(0, Math.min(1, opacity)).toFixed(3);
            card.style.zIndex = zIndex;
            card.style.pointerEvents = opacity > 0.08 ? 'auto' : 'none';
            card.classList.toggle('is-active', isActive);
            card.setAttribute('aria-hidden', opacity <= 0.08 ? 'true' : 'false');
        });

        dots.forEach((dot, idx) => {
            const active = idx === activeIndex;
            dot.classList.toggle('active', active);
            dot.setAttribute('aria-selected', active ? 'true' : 'false');
        });
    }

    function goTo(index) {
        activeIndex = ((index % total) + total) % total;
        dragOffsetPx = 0;
        updateCarousel(0);
    }

    function next() {
        goTo(activeIndex + 1);
    }

    function prev() {
        goTo(activeIndex - 1);
    }

    if (prevBtn) prevBtn.addEventListener('click', prev);
    if (nextBtn) nextBtn.addEventListener('click', next);

    // Clicking a side card brings it to the centre
    cards.forEach((card, idx) => {
        card.addEventListener('click', (e) => {
            if (hasMoved) {
                e.preventDefault();
                return;
            }
            if (idx !== activeIndex) {
                e.preventDefault();
                goTo(idx);
            }
        });
    });

    // Keyboard Left / Right arrow navigation
    carousel.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            prev();
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            next();
        }
    });

    // Mouse drag & touch swipe support
    function onDragStart(clientX, clientY) {
        isDragging = true;
        hasMoved = false;
        startX = clientX;
        startY = clientY;
        dragOffsetPx = 0;
        stage.classList.add('is-dragging');
    }

    function onDragMove(clientX, clientY) {
        if (!isDragging) return;
        const dx = clientX - startX;
        const dy = clientY - startY;

        if (!hasMoved && Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 10) {
            isDragging = false;
            stage.classList.remove('is-dragging');
            updateCarousel(0);
            return;
        }

        if (Math.abs(dx) > 6) {
            hasMoved = true;
        }

        if (hasMoved) {
            dragOffsetPx = dx;
            const cfg = getLayoutConfig();
            const shift = Math.max(-1.1, Math.min(1.1, dragOffsetPx / cfg.dragWidth));
            updateCarousel(shift);
        }
    }

    function onDragEnd() {
        if (!isDragging) return;
        isDragging = false;
        stage.classList.remove('is-dragging');

        if (hasMoved) {
            if (dragOffsetPx <= -45) {
                next();
            } else if (dragOffsetPx >= 45) {
                prev();
            } else {
                updateCarousel(0);
            }
        } else {
            updateCarousel(0);
        }

        setTimeout(() => { hasMoved = false; }, 50);
    }

    stage.addEventListener('mousedown', (e) => {
        if (e.button !== 0) return;
        onDragStart(e.clientX, e.clientY);
    });
    window.addEventListener('mousemove', (e) => {
        if (isDragging) onDragMove(e.clientX, e.clientY);
    });
    window.addEventListener('mouseup', () => {
        if (isDragging) onDragEnd();
    });

    stage.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) return;
        onDragStart(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    stage.addEventListener('touchmove', (e) => {
        if (!isDragging || e.touches.length !== 1) return;
        onDragMove(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    stage.addEventListener('touchend', onDragEnd);
    stage.addEventListener('touchcancel', onDragEnd);

    window.addEventListener('resize', () => updateCarousel(0));

    updateCarousel(0);
}

// ===== MY WORK LIQUID GLASS CAROUSEL =====
function initLiquidWorkCarousel() {
    const viewport = document.getElementById('workViewport');
    const prevBtn = document.getElementById('workPrev');
    const nextBtn = document.getElementById('workNext');
    if (!viewport) return;

    const getScrollStep = () => {
        const card = viewport.querySelector('.liquid-glass-card');
        return card ? card.offsetWidth + 24 : 304;
    };

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            viewport.scrollBy({ left: -getScrollStep(), behavior: 'smooth' });
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            viewport.scrollBy({ left: getScrollStep(), behavior: 'smooth' });
        });
    }
}

// ===== ABOUT SECTION: INTERACTIVE AI ORCHESTRATION =====
function initAboutOrchestration() {
    const card = document.getElementById('orchestrationCard');
    if (!card) return;

    const nodes = card.querySelectorAll('.orch-agent-node');
    const stageEl = document.getElementById('orchDetailStage');
    const textEl = document.getElementById('orchDetailText');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
        card.classList.add('orch-visible');
    } else if ('IntersectionObserver' in window) {
        const orchObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    card.classList.add('orch-visible');
                    orchObserver.disconnect();
                }
            });
        }, { threshold: 0.2 });
        orchObserver.observe(card);
    } else {
        card.classList.add('orch-visible');
    }

    const activateNode = (targetNode) => {
        nodes.forEach((n) => {
            n.classList.remove('is-active');
            n.setAttribute('aria-selected', 'false');
        });
        targetNode.classList.add('is-active');
        targetNode.setAttribute('aria-selected', 'true');

        const numEl = targetNode.querySelector('.orch-step-num');
        const nameEl = targetNode.querySelector('span:last-child');
        if (stageEl && numEl && nameEl) {
            stageEl.textContent = `${numEl.textContent} · ${nameEl.textContent}`;
        }
        if (textEl && targetNode.dataset.desc) {
            textEl.textContent = targetNode.dataset.desc;
        }
    };

    nodes.forEach((node) => {
        node.addEventListener('mouseenter', () => activateNode(node));
        node.addEventListener('click', () => activateNode(node));
        node.addEventListener('focus', () => activateNode(node));
    });
}

// ===== MY BACKGROUND SECTION: PROGRESSIVE SCROLL TIMELINE =====
function initBackgroundTimeline() {
    const timeline = document.getElementById('backgroundTimeline');
    const progressLine = document.getElementById('timelineProgressLine');
    if (!timeline || !progressLine) return;

    const items = timeline.querySelectorAll('.timeline-item');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
        progressLine.style.transform = 'scaleY(1)';
        items.forEach((item) => item.classList.add('is-milestone-active'));
        return;
    }

    let rafPending = false;
    const updateProgress = () => {
        rafPending = false;
        const rect = timeline.getBoundingClientRect();
        const triggerY = window.innerHeight * 0.68;
        const raw = (triggerY - rect.top) / Math.max(rect.height, 1);
        const progress = Math.max(0, Math.min(1, raw));
        progressLine.style.transform = `scaleY(${progress.toFixed(3)})`;

        items.forEach((item) => {
            const itemRect = item.getBoundingClientRect();
            if (itemRect.top <= triggerY) {
                item.classList.add('is-milestone-active');
            }
        });
    };

    const onScroll = () => {
        if (!rafPending) {
            rafPending = true;
            requestAnimationFrame(updateProgress);
        }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateProgress();
}

// Initialize Carousels & Card Interactions on DOMContentLoaded
window.addEventListener('DOMContentLoaded', () => {
    initProjectsRadialCarousel();
    initLiquidWorkCarousel();
    initCard3DTilt();
    initHero3DParallax();
    initAboutOrchestration();
    initBackgroundTimeline();
});
