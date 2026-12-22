/* =====================================================
   PRINCE KUSHWAHA - PORTFOLIO SCRIPT
   Sirf CONFIG section edit karna hai (apne links daalne ke liye)
   ===================================================== */

const CONFIG = {
    email: "princekus7080@gmail.com",
    phone: "+916392851463",
    whatsapp: "916392851463",                              // country code ke saath, + ke bina
    github: "https://github.com/YOUR_USERNAME",            // <-- apna GitHub link daalo
    linkedin: "https://www.linkedin.com/in/YOUR_USERNAME", // <-- apna LinkedIn link daalo
    leetcode: "https://leetcode.com/u/YOUR_USERNAME",      // <-- apna LeetCode link daalo
    typedRoles: [
        "Java Backend Developer",
        "Spring Boot Enthusiast",
        "REST API Builder",
        "B.Tech CSE Student"
    ]
};

/* ---------- DETAIL CONTENT (shown in the popup) ---------- */
const SKILL_INFO = {
    "Java": "My core language. I've worked with OOP, Collections, Exception Handling and Multithreading, and built a desktop application with Java Swing and JDBC.",
    "Spring Boot": "Learning to build REST APIs and backend services with Spring Boot - auto-configuration, starters and a layered architecture (Controller, Service, Repository).",
    "Spring MVC": "Request handling, controllers, view resolution and a solid understanding of the MVC pattern.",
    "REST APIs": "HTTP methods, status codes, JSON and clean endpoint design. I test my APIs with Postman.",
    "Spring Security": "Authentication and authorization basics - secured endpoints and role-based access.",
    "JWT": "Token-based authentication - generating a token at login and verifying it on every request.",
    "Hibernate / JPA": "ORM with entities, relationships and database operations. Used in my E-Commerce project.",
    "HTML": "Semantic markup and accessible page structure.",
    "CSS": "Flexbox, Grid, responsive design and animations.",
    "JavaScript": "DOM manipulation, events and async code with fetch.",
    "React.js": "Components, props, state and hooks basics; completed an Introduction to Front End Development course.",
    "MySQL": "Schema design, joins, indexes and queries. Used in both my Library and E-Commerce projects.",
    "Git": "Version control - commits, branches and merging.",
    "GitHub": "Code hosting and collaboration - repositories and pull requests.",
    "Postman": "Testing and debugging REST APIs.",
    "OOP": "Encapsulation, inheritance, polymorphism and abstraction.",
    "Collections": "List, Set and Map, and choosing the right one for each use case.",
    "Exception Handling": "try/catch/finally, custom exceptions and robust error handling.",
    "Multithreading": "Threads, synchronization and concurrency basics.",
    "DSA": "Arrays, strings, linked lists, stacks/queues, trees, and sorting/searching - practised on LeetCode.",
    "DBMS": "Normalization, ER diagrams, transactions and SQL fundamentals."
};

const PROJECT_INFO = {
    library: {
        eyebrow: "PROJECT 01 · JAVA · SWING · JDBC · MYSQL",
        title: "Library Management System",
        html: `
            <p>A Java Swing desktop application that handles the day-to-day work of a library.</p>
            <ul>
                <li>Add / update / delete books and student records</li>
                <li>Book search functionality</li>
                <li>Book issue and return operations</li>
                <li>MySQL database integration through JDBC</li>
            </ul>
            <p><b>Tech:</b> Java, Java Swing, JDBC, MySQL</p>`
    },
    ecommerce: {
        eyebrow: "PROJECT 02 · JAVA · HIBERNATE · MYSQL · HTML · CSS",
        title: "E-Commerce Website Application",
        html: `
            <p>An e-commerce application with a dashboard to manage products, customers and orders.</p>
            <ul>
                <li>Product listing and product search</li>
                <li>Shopping cart</li>
                <li>Order management</li>
                <li>Hibernate ORM with a MySQL database</li>
            </ul>
            <p><b>Tech:</b> Java, Hibernate, MySQL, HTML, CSS</p>`
    }
};

const ABOUT_INFO = {
    location: { eyebrow: "LOCATION", title: "Deoria, Uttar Pradesh", html: "<p>Based in India and open to both remote and on-site internship / job opportunities.</p>" },
    focus: { eyebrow: "LOOKING FOR", title: "What I'm looking for", html: "<ul><li>Java Developer role</li><li>Backend Developer role</li><li>Software Development Internship</li></ul><p>I want to learn by working on real-world projects.</p>" },
    learning: { eyebrow: "CURRENTLY LEARNING", title: "Currently learning", html: "<ul><li>Spring Boot &amp; Spring Security</li><li>REST API design and JWT authentication</li><li>React.js</li><li>Data Structures &amp; Algorithms</li></ul>" },
    graduation: { eyebrow: "EDUCATION", title: "Expected Graduation: 2027", html: "<p>B.Tech in Computer Science &amp; Engineering, J.C. Bose University of Science and Technology, YMCA (2023 - 2027).</p>" },
    cgpa: { eyebrow: "ACADEMICS", title: "CGPA 7.625 / 10", html: "<p>Current CGPA in B.Tech CSE: <b>7.625 / 10</b>.</p>" },
    projects: { eyebrow: "PROJECTS", title: "2 Major Projects", html: "<ul><li>Library Management System (Java Swing + JDBC + MySQL)</li><li>E-Commerce Website Application (Java + Hibernate + MySQL)</li></ul>", action: { label: "See projects", href: "#projects" } },
    certs: { eyebrow: "CERTIFICATIONS", title: "3 Certifications", html: "<ul><li>Introduction to Front End Development - Simplilearn SkillUp (Aug 2026)</li><li>Java Programming - Incapp (Sep - Dec 2025)</li><li>Java Programming for Beginners - Simplilearn SkillUp (Aug 2025)</li></ul>", action: { label: "See certifications", href: "#education" } }
};

const EDU_INFO = {
    btech: { eyebrow: "2023 - 2027", title: "B.Tech, Computer Science & Engineering", html: "<p><b>J.C. Bose University of Science and Technology, YMCA</b></p><p>Current CGPA: <b>7.625 / 10</b></p><p>Focus areas: Java, DBMS, Data Structures and backend development.</p>" },
    school: { eyebrow: "ACADEMIC RECORD", title: "School Education", html: "<ul><li>Class XII - 67.6%</li><li>Class X - 76.67%</li></ul>" },
    frontend: { eyebrow: "AUGUST 2026", title: "Introduction to Front End Development", html: "<p><b>Simplilearn SkillUp</b></p><p>Fundamentals of HTML, CSS, JavaScript and React.</p>" },
    incapp: { eyebrow: "SEPTEMBER - DECEMBER 2025", title: "Java Programming", html: "<p><b>Incapp</b></p><p>Training in Core Java, OOP, Collections, Exception Handling and JDBC.</p>" },
    javabeginner: { eyebrow: "AUGUST 2025", title: "Java Programming for Beginners", html: "<p><b>Simplilearn SkillUp</b></p><p>Java fundamentals - syntax, control flow and OOP basics.</p>" }
};

/* ---------- HELPERS ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const lerp = (a, b, t) => a + (b - a) * t;

const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE_POINTER = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

// shared mouse state (used by cursor, particles, 3D object, parallax)
const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2, nx: 0, ny: 0, active: false };

function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("show"), 2800);
}

/* ---------- PRELOADER ---------- */
function setupPreloader() {
    const pre = $("#preloader");
    const bar = $("#preBar");
    const pct = $("#prePct");
    let p = 0;
    const finish = () => {
        pre.classList.add("done");
        document.body.classList.add("loaded");
        setTimeout(() => { pre.style.display = "none"; }, 1200);
    };
    if (REDUCED) { finish(); return; }
    const t0 = performance.now();
    (function step(now) {
        p = Math.min(100, ((now - t0) / 1100) * 100);
        bar.style.width = p + "%";
        pct.textContent = Math.floor(p) + "%";
        if (p < 100) requestAnimationFrame(step);
        else setTimeout(finish, 150);
    })(t0);
}

/* ---------- SOCIAL LINKS ---------- */
function setupLinks() {
    $$("[data-link]").forEach(a => {
        const url = CONFIG[a.dataset.link];
        a.href = url;
        if (url.includes("YOUR_USERNAME")) {
            a.addEventListener("click", e => {
                e.preventDefault();
                toast("Pehle script.js mein apna " + a.dataset.link + " link daalo");
            });
        }
    });
    $("#whatsappLink").href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("Hi Prince, I saw your portfolio!")}`;
}

/* ---------- MOBILE MENU ---------- */
function setupMenu() {
    const btn = $("#menuToggle");
    const nav = $("#navLinks");
    const close = () => {
        nav.classList.remove("open");
        btn.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        document.body.classList.remove("no-scroll");
    };
    btn.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        btn.classList.toggle("open", open);
        btn.setAttribute("aria-expanded", open);
        document.body.classList.toggle("no-scroll", open);
    });
    $$("a", nav).forEach(a => a.addEventListener("click", close));
    window.addEventListener("resize", () => { if (window.innerWidth > 900) close(); });
}

/* ---------- SCROLL: progress, navbar, active link, hero parallax ---------- */
function setupScroll() {
    const bar = $("#scrollProgress");
    const nav = $("#navbar");
    const links = $$(".nav-links a[href^='#']:not(.nav-cta)");
    const sections = links.map(l => $(l.getAttribute("href"))).filter(Boolean);
    const heroImg = $(".hero-image");
    const heroText = $(".hero-content");

    function onScroll() {
        const h = document.documentElement;
        const y = h.scrollTop;
        bar.style.width = (y / Math.max(1, h.scrollHeight - h.clientHeight)) * 100 + "%";
        nav.classList.toggle("scrolled", y > 40);

        let current = null;
        sections.forEach(s => { if (s.getBoundingClientRect().top <= 140) current = s.id; });
        links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + current));

        if (!REDUCED && y < window.innerHeight * 1.2) {
            if (heroImg) heroImg.style.translate = `0 ${y * 0.12}px`;
            if (heroText) heroText.style.translate = `0 ${y * -0.05}px`;
        }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
}

/* ---------- REVEAL ON SCROLL ---------- */
function setupReveal() {
    const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
        });
    }, { threshold: 0.12 });
    $$(".reveal").forEach((el, i) => {
        el.style.transitionDelay = (i % 4) * 80 + "ms";
        io.observe(el);
    });
}

/* ---------- TYPING EFFECT ---------- */
function setupTyping() {
    const el = $("#typed");
    let r = 0, c = 0, del = false;
    (function tick() {
        const word = CONFIG.typedRoles[r];
        el.textContent = word.slice(0, c);
        if (!del && c < word.length) c++;
        else if (!del) { del = true; return setTimeout(tick, 1400); }
        else if (c > 0) c--;
        else { del = false; r = (r + 1) % CONFIG.typedRoles.length; }
        setTimeout(tick, del ? 40 : 85);
    })();
}

/* ---------- COUNT-UP NUMBERS ---------- */
function setupCounters() {
    const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (!e.isIntersecting) return;
            io.unobserve(e.target);
            const el = e.target;
            if (el.dataset.plain === "true") return;
            const target = parseFloat(el.dataset.count);
            const dec = parseInt(el.dataset.decimals || "0", 10);
            const start = performance.now(), dur = 1400;
            (function step(now) {
                const p = Math.min((now - start) / dur, 1);
                const eased = 1 - Math.pow(1 - p, 3);
                el.textContent = (target * eased).toFixed(dec);
                if (p < 1) requestAnimationFrame(step);
            })(start);
        });
    }, { threshold: 0.6 });
    $$("[data-count]").forEach(el => io.observe(el));
}

/* ---------- PROFILE PHOTO FALLBACK ---------- */
function setupPhoto() {
    const img = $("#profilePhoto");
    const fb = $("#photoFallback");
    const showFallback = () => { img.style.display = "none"; fb.style.display = "grid"; };
    img.addEventListener("error", showFallback);
    img.addEventListener("load", () => { fb.style.display = "none"; });
    if (img.complete && img.naturalWidth === 0) showFallback();
}

/* ---------- MOUSE TRACKING: cursor, spotlight, glow cards, tilt, magnetic ---------- */
function setupMouse() {
    if (!FINE_POINTER || REDUCED) return;

    const root = document.documentElement;
    const dot = $("#cursorDot");
    const ring = $("#cursorRing");
    const label = $("#cursorLabel");
    root.classList.add("has-cursor");

    let rx = mouse.x, ry = mouse.y;
    let pending = false;

    window.addEventListener("mousemove", e => {
        mouse.x = e.clientX; mouse.y = e.clientY;
        mouse.nx = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.ny = (e.clientY / window.innerHeight) * 2 - 1;
        mouse.active = true;
        dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        if (!pending) { pending = true; requestAnimationFrame(frame); }
    }, { passive: true });

    document.addEventListener("mouseleave", () => { mouse.active = false; dot.style.opacity = 0; ring.style.opacity = 0; });
    document.addEventListener("mouseenter", () => { dot.style.opacity = 1; ring.style.opacity = 1; });

    // per-frame work that depends on the mouse position
    const glows = $$("[data-glow]");
    function frame() {
        pending = false;
        root.style.setProperty("--mx", mouse.x + "px");
        root.style.setProperty("--my", mouse.y + "px");
        glows.forEach(el => {
            const r = el.getBoundingClientRect();
            if (r.bottom < 0 || r.top > window.innerHeight) return;
            el.style.setProperty("--gx", (mouse.x - r.left) + "px");
            el.style.setProperty("--gy", (mouse.y - r.top) + "px");
        });
    }

    // ring follows with smooth lag
    (function loop() {
        rx = lerp(rx, mouse.x, 0.16);
        ry = lerp(ry, mouse.y, 0.16);
        ring.style.transform = `translate(${rx}px, ${ry}px)`;
        requestAnimationFrame(loop);
    })();

    // hover states
    const HOVERABLE = "a, button, input, textarea, [data-detail], .chip, .t-item";
    document.addEventListener("mouseover", e => {
        const cardLabel = e.target.closest("[data-cursor]");
        const hov = e.target.closest(HOVERABLE);
        if (cardLabel && !hov) {
            label.textContent = cardLabel.dataset.cursor;
            ring.classList.add("label"); ring.classList.remove("hover");
        } else {
            ring.classList.remove("label");
            ring.classList.toggle("hover", !!hov);
        }
    });
    document.addEventListener("mousedown", () => { ring.style.scale = ".8"; });
    document.addEventListener("mouseup", () => { ring.style.scale = "1"; });

    // 3D tilt
    $$("[data-tilt]").forEach(el => {
        const max = parseFloat(el.dataset.tilt) || 10;
        el.addEventListener("mouseenter", () => el.classList.add("tilting"));
        el.addEventListener("mousemove", e => {
            const r = el.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5;
            const py = (e.clientY - r.top) / r.height - 0.5;
            el.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) scale3d(1.02,1.02,1.02)`;
        });
        el.addEventListener("mouseleave", () => {
            el.classList.remove("tilting");
            el.style.transform = "";
        });
    });

    // magnetic buttons
    $$("[data-magnetic]").forEach(el => {
        el.addEventListener("mousemove", e => {
            const r = el.getBoundingClientRect();
            const x = (e.clientX - (r.left + r.width / 2)) * 0.28;
            const y = (e.clientY - (r.top + r.height / 2)) * 0.28;
            el.style.transition = "transform .1s linear";
            el.style.transform = `translate(${x}px, ${y}px)`;
        });
        el.addEventListener("mouseleave", () => {
            el.style.transition = "transform .5s cubic-bezier(.2,.8,.2,1)";
            el.style.transform = "";
        });
    });
}

/* ---------- MODAL ---------- */
const modal = {
    el: null,
    open({ eyebrow, title, html, actions = [] }) {
        $("#modalEyebrow").textContent = eyebrow || "";
        $("#modalTitle").textContent = title;
        $("#modalBody").innerHTML = html;
        const box = $("#modalActions");
        box.innerHTML = "";
        actions.forEach(a => {
            const link = document.createElement("a");
            link.className = "btn btn-primary sm";
            link.textContent = a.label;
            link.href = a.href;
            if (a.external) { link.target = "_blank"; link.rel = "noopener"; }
            if (a.internal) link.addEventListener("click", () => modal.close());
            box.appendChild(link);
        });
        this.el.classList.add("open");
        this.el.setAttribute("aria-hidden", "false");
        document.body.classList.add("no-scroll");
    },
    close() {
        this.el.classList.remove("open");
        this.el.setAttribute("aria-hidden", "true");
        if (!$("#navLinks").classList.contains("open")) document.body.classList.remove("no-scroll");
    }
};

function setupModal() {
    modal.el = $("#modal");
    $$("[data-close]", modal.el).forEach(b => b.addEventListener("click", () => modal.close()));
    document.addEventListener("keydown", e => { if (e.key === "Escape") modal.close(); });

    $$("[data-skill]").forEach(b => b.addEventListener("click", () => {
        const name = b.dataset.skill;
        modal.open({ eyebrow: "SKILL", title: name, html: `<p>${SKILL_INFO[name] || "More details coming soon."}</p>` });
    }));

    $$("[data-project]").forEach(b => b.addEventListener("click", () => {
        const p = PROJECT_INFO[b.dataset.project];
        const actions = [];
        if (!CONFIG.github.includes("YOUR_USERNAME")) actions.push({ label: "Source Code ↗", href: CONFIG.github, external: true });
        modal.open({ ...p, actions });
    }));

    $$("[data-detail]").forEach(b => b.addEventListener("click", () => {
        const d = ABOUT_INFO[b.dataset.detail];
        const actions = d.action ? [{ label: d.action.label, href: d.action.href, internal: true }] : [];
        modal.open({ ...d, actions });
    }));

    $$("[data-edu]").forEach(b => b.addEventListener("click", () => modal.open(EDU_INFO[b.dataset.edu])));
}

/* ---------- CONTACT FORM -> EMAIL ---------- */
function setupForm() {
    const form = $("#contactForm");
    const status = $("#formStatus");
    const btn = $("#sendBtn");

    const setStatus = (msg, type) => { status.textContent = msg; status.className = "form-status " + (type || ""); };

    form.addEventListener("submit", async e => {
        e.preventDefault();
        setStatus("");

        const fields = ["fName", "fEmail", "fSubject", "fMessage"].map(id => $("#" + id));
        fields.forEach(f => f.classList.remove("invalid"));

        let ok = true;
        fields.forEach(f => { if (!f.value.trim()) { f.classList.add("invalid"); ok = false; } });
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("#fEmail").value.trim());
        if (!emailOk) { $("#fEmail").classList.add("invalid"); ok = false; }
        if (!ok) return setStatus("Please fill all fields correctly.", "err");
        if ($("#fGotcha").value) return; // bot

        const payload = {
            name: $("#fName").value.trim(),
            email: $("#fEmail").value.trim(),
            subject: $("#fSubject").value.trim(),
            message: $("#fMessage").value.trim(),
            _subject: "Portfolio: " + $("#fSubject").value.trim(),
            _template: "table",
            _captcha: "false"
        };

        btn.disabled = true;
        btn.firstChild.textContent = "Sending... ";

        try {
            const res = await fetch("https://formsubmit.co/ajax/" + encodeURIComponent(CONFIG.email), {
                method: "POST",
                headers: { "Content-Type": "application/json", "Accept": "application/json" },
                body: JSON.stringify(payload)
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok || data.success === "false" || data.success === false) throw new Error(data.message || "failed");

            setStatus("✅ Message sent! I'll reply to you soon.", "ok");
            form.reset();
            toast("Message sent successfully");
        } catch (err) {
            // fallback: open the visitor's email app with the message pre-filled
            const body = `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`;
            window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(body)}`;
            setStatus("Couldn't send directly - your email app is opening, just press Send there.", "err");
        } finally {
            btn.disabled = false;
            btn.firstChild.textContent = "Send Message ";
        }
    });
}

/* ---------- BACKGROUND PARTICLES (react to the mouse) ---------- */
function setupParticles() {
    if (REDUCED) return;
    const cv = $("#bg-canvas");
    const ctx = cv.getContext("2d");
    let w, h, pts;
    const colors = ["#34e8a0", "#2fd4f2", "#9b7bff"];

    function init() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = window.innerWidth; h = window.innerHeight;
        cv.width = w * dpr; cv.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const n = Math.min(80, Math.floor(w / 20));
        pts = Array.from({ length: n }, () => ({
            x: Math.random() * w, y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
            r: Math.random() * 1.8 + 0.6,
            c: colors[Math.floor(Math.random() * colors.length)]
        }));
    }
    function draw() {
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < pts.length; i++) {
            const p = pts[i];
            // gentle push away from the cursor
            if (mouse.active) {
                const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
                if (d < 130 && d > 0) { p.x += (dx / d) * (130 - d) * 0.035; p.y += (dy / d) * (130 - d) * 0.035; }
            }
            p.x += p.vx; p.y += p.vy;
            if (p.x < 0 || p.x > w) p.vx *= -1;
            if (p.y < 0 || p.y > h) p.vy *= -1;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = p.c;
            ctx.globalAlpha = 0.7;
            ctx.fill();
            for (let j = i + 1; j < pts.length; j++) {
                const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
                if (d < 120) {
                    ctx.globalAlpha = (1 - d / 120) * 0.16;
                    ctx.strokeStyle = "#2fd4f2";
                    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
                }
            }
            if (mouse.active) {
                const d = Math.hypot(p.x - mouse.x, p.y - mouse.y);
                if (d < 170) {
                    ctx.globalAlpha = (1 - d / 170) * 0.45;
                    ctx.strokeStyle = "#34e8a0";
                    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
                }
            }
        }
        ctx.globalAlpha = 1;
        requestAnimationFrame(draw);
    }
    init(); draw();
    window.addEventListener("resize", init);
}

/* ---------- HERO 3D OBJECT (hand-rolled 3D, no library needed) ---------- */
function setupHero3D() {
    const cv = $("#hero3d");
    if (!cv) return;
    const ctx = cv.getContext("2d");
    let W, H, running = true;

    // icosahedron
    const phi = (1 + Math.sqrt(5)) / 2;
    const ico = [];
    [-1, 1].forEach(a => [-phi, phi].forEach(b => {
        ico.push([0, a, b], [a, b, 0], [b, 0, a]);
    }));
    const edges = [];
    for (let i = 0; i < ico.length; i++)
        for (let j = i + 1; j < ico.length; j++) {
            const d = Math.hypot(ico[i][0] - ico[j][0], ico[i][1] - ico[j][1], ico[i][2] - ico[j][2]);
            if (Math.abs(d - 2) < 0.01) edges.push([i, j]);
        }
    // inner octahedron
    const oct = [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
    const octEdges = [];
    for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) {
        if (Math.abs(oct[i][0] + oct[j][0]) + Math.abs(oct[i][1] + oct[j][1]) + Math.abs(oct[i][2] + oct[j][2]) !== 0) octEdges.push([i, j]);
    }
    // orbiting rings of points
    const ringPts = [];
    for (let k = 0; k < 90; k++) {
        const t = (k / 90) * Math.PI * 2;
        ringPts.push([Math.cos(t), 0, Math.sin(t)]);
    }

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const r = cv.getBoundingClientRect();
        W = r.width; H = r.height;
        cv.width = W * dpr; cv.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    let looping = false;
    const io = new IntersectionObserver(es => {
        running = es[0].isIntersecting;
        if (running && !looping && !REDUCED) { looping = true; requestAnimationFrame(render); }
    }, { threshold: 0 });
    io.observe(cv);

    let ax = 0.4, ay = 0, tx = 0, ty = 0;

    function rot(v, ax, ay, az) {
        let [x, y, z] = v;
        let c = Math.cos(ax), s = Math.sin(ax);
        [y, z] = [y * c - z * s, y * s + z * c];
        c = Math.cos(ay); s = Math.sin(ay);
        [x, z] = [x * c + z * s, -x * s + z * c];
        c = Math.cos(az); s = Math.sin(az);
        [x, y] = [x * c - y * s, x * s + y * c];
        return [x, y, z];
    }
    function project(v, scale) {
        const f = 3.2 / (3.2 + v[2] * 0.6);
        return { x: W / 2 + v[0] * scale * f, y: H / 2 + v[1] * scale * f, z: v[2], f };
    }

    function render() {
        if (!running) { looping = false; return; }
        ctx.clearRect(0, 0, W, H);
        // mouse drives extra rotation (eased)
        tx = lerp(tx, mouse.ny * 0.9, 0.05);
        ty = lerp(ty, mouse.nx * 1.2, 0.05);
        ax += REDUCED ? 0 : 0.004;
        ay += REDUCED ? 0 : 0.007;
        const base = Math.min(W, H) * 0.34;

        // rings
        [[0.25, 0, 1.55, "rgba(155,123,255,", 1.0], [1.1, 0.5, 1.8, "rgba(47,212,242,", 0.8]].forEach(([rx0, rz0, rad, col, sp], idx) => {
            ringPts.forEach((p, k) => {
                const v = rot([p[0] * rad, 0, p[2] * rad], ax * 0.5 + rx0 + tx * 0.5, ay * sp * (idx ? -1 : 1) + ty * 0.5, rz0);
                const q = project(v, base);
                const a = 0.15 + 0.6 * ((v[2] / rad + 1) / 2);
                ctx.fillStyle = col + a.toFixed(2) + ")";
                ctx.beginPath(); ctx.arc(q.x, q.y, 1.2 * q.f + (k % 15 === 0 ? 1.4 : 0), 0, 7); ctx.fill();
            });
        });

        // icosahedron wireframe
        const pv = ico.map(v => project(rot(v, ax + tx, ay + ty, 0.2), base * 0.78));
        edges.forEach(([i, j]) => {
            const a = pv[i], b = pv[j];
            const depth = ((a.z + b.z) / 2 + 2) / 4;
            const g = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
            g.addColorStop(0, `rgba(52,232,160,${0.15 + depth * 0.65})`);
            g.addColorStop(1, `rgba(47,212,242,${0.15 + depth * 0.65})`);
            ctx.strokeStyle = g; ctx.lineWidth = 1 + depth * 0.9;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        });
        pv.forEach(p => {
            ctx.fillStyle = "#34e8a0"; ctx.shadowColor = "#34e8a0"; ctx.shadowBlur = 10;
            ctx.beginPath(); ctx.arc(p.x, p.y, 2.2 * p.f, 0, 7); ctx.fill();
        });
        ctx.shadowBlur = 0;

        // inner octahedron (counter-rotating)
        const ov = oct.map(v => project(rot(v, -ax * 1.4 - tx, -ay * 1.6 - ty, 0), base * 0.4));
        ctx.strokeStyle = "rgba(255,111,181,.55)"; ctx.lineWidth = 1;
        octEdges.forEach(([i, j]) => { ctx.beginPath(); ctx.moveTo(ov[i].x, ov[i].y); ctx.lineTo(ov[j].x, ov[j].y); ctx.stroke(); });

        if (!REDUCED) requestAnimationFrame(render);
    }
    looping = !REDUCED;
    render();
}

/* ---------- INIT ---------- */
document.addEventListener("DOMContentLoaded", () => {
    $("#year").textContent = new Date().getFullYear();
    setupPreloader();
    setupLinks();
    setupMenu();
    setupScroll();
    setupReveal();
    setupTyping();
    setupCounters();
    setupPhoto();
    setupModal();
    setupForm();
    setupParticles();
    setupHero3D();
    setupMouse();
});
