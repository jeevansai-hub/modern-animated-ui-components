// ============================================
//  PREMIUM PORTFOLIO TERMINAL LOADER
//  FAANG-level animation orchestration
// ============================================


document.addEventListener('DOMContentLoaded', () => {

    // ─── DOM REFERENCES ─────────────────────────
    const $ = (id) => document.getElementById(id);

    const els = {
        container: $('loader-container'),
        terminal: $('terminal'),
        glowRing: $('glow-ring'),
        titleText: $('title-text'),
        // Lines
        lineWelcome: $('line-welcome'),
        lineCmd: $('line-cmd'),
        cmdText: $('cmd-text'),
        cursorMain: $('cursor-main'),
        lineSpacer: $('line-spacer'),
        lineResolving: $('line-resolving'),
        resolvingText: $('resolving-text'),
        lineProgress: $('line-progress'),
        progressFill: $('progress-fill'),
        progressPct: $('progress-pct'),
        linePackages: $('line-packages'),
        packagesText: $('packages-text'),
        lineSkills: $('line-skills'),
        lineBadges: $('line-badges'),
        skillBadges: $('skill-badges'),
        lineSpacer2: $('line-spacer-2'),
        lineSuccess: $('line-success'),
        successBadge: $('success-badge'),
        lineName: $('line-name'),
        nameReveal: $('name-reveal'),
        waveLoader: $('wave-loader'),
        subtitle: $('loader-subtitle'),
        particles: $('particles'),
        titleLogin: $('title-login'),
        skipBtn: $('skip-btn'),
    };

    // ─── CONFIGURATION ──────────────────────────
    const CONFIG = {
        name: 'MAJJI JEEVAN SAI',
        command: 'npx create-portfolio@latest --name "MAJJI JEEVAN SAI"',
        resolveMsg: 'Resolving packages...',
        packagesMsg: 'Installed 47 packages in 2.1s',
        skills: [
            { icon: '⚛', name: 'React' },
            { icon: '🟢', name: 'Node.js' },
            { icon: '🐍', name: 'Python' },
            { icon: '📘', name: 'TypeScript' },
            { icon: '🧠', name: 'DSA' },
            { icon: '☁️', name: 'AWS' },
        ],
        speed: {
            type: 32,           // ms per char (fast, confident typing)
            typeNormal: 45,
            typeSlow: 65,
        },
        pause: {
            micro: 150,
            short: 300,
            medium: 500,
            long: 800,
            breath: 1200,
        },
        isSkipped: false
    };

    // ─── UTILITY FUNCTIONS ──────────────────────

    /** Promise-based delay */
    const wait = (ms) => new Promise(r => setTimeout(r, ms));

    /**
     * Type text character-by-character with realistic variable speed.
     * Slows at spaces, dashes, quotes. Adds human-like jitter.
     */
    function typeText(element, text, baseSpeed = CONFIG.speed.type) {
        return new Promise((resolve) => {
            if (CONFIG.isSkipped) {
                element.textContent = text;
                return resolve();
            }
            let i = 0;
            function tick() {
                if (CONFIG.isSkipped) {
                    element.textContent = text;
                    return resolve();
                }
                if (i < text.length) {
                    element.textContent += text.charAt(i);
                    const ch = text.charAt(i);
                    i++;

                    let delay = baseSpeed;
                    if (ch === ' ') delay = baseSpeed * 2;
                    else if (ch === '-' || ch === '"') delay = baseSpeed * 1.4;
                    else if (ch === '@') delay = baseSpeed * 1.8;
                    else delay = baseSpeed + (Math.random() * 18 - 9); // ±9ms jitter

                    setTimeout(tick, Math.max(delay, 15));
                } else {
                    resolve();
                }
            }
            tick();
        });
    }

    /** Reveal a hidden terminal line with smooth animation */
    function reveal(lineEl) {
        if (!lineEl) return;
        lineEl.classList.remove('hidden');
        lineEl.classList.add('reveal');
    }

    /**
     * Animate progress bar from 0%→100% using requestAnimationFrame.
     * Uses ease-in-out-quad for non-linear feel.
     */
    function animateProgress(duration = 2400) {
        return new Promise((resolve) => {
            if (CONFIG.isSkipped) {
                els.progressFill.style.width = '100%';
                els.progressPct.textContent = '100%';
                return resolve();
            }
            const start = performance.now();

            function frame(now) {
                if (CONFIG.isSkipped) {
                    els.progressFill.style.width = '100%';
                    els.progressPct.textContent = '100%';
                    return resolve();
                }
                const elapsed = now - start;
                const raw = Math.min(elapsed / duration, 1);

                // Ease-in-out quad
                const eased = raw < 0.5
                    ? 2 * raw * raw
                    : 1 - Math.pow(-2 * raw + 2, 2) / 2;

                const pct = Math.round(eased * 100);
                els.progressFill.style.width = pct + '%';
                els.progressPct.textContent = pct + '%';

                if (raw < 1) {
                    requestAnimationFrame(frame);
                } else {
                    resolve();
                }
            }
            requestAnimationFrame(frame);
        });
    }

    /** Stagger-reveal skill badges one by one */
    async function showSkills() {
        const tags = els.skillBadges.querySelectorAll('.skill-tag');
        for (let i = 0; i < tags.length; i++) {
            tags[i].classList.add('show');
            await wait(100 + Math.random() * 40);
        }
    }

    /** Create floating particles in the background */
    function createParticles(count = 12) {
        for (let i = 0; i < count; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            p.style.left = Math.random() * 100 + '%';
            p.style.animationDuration = (12 + Math.random() * 18) + 's';
            p.style.animationDelay = (Math.random() * 10) + 's';
            p.style.width = (1 + Math.random() * 2) + 'px';
            p.style.height = p.style.width;
            els.particles.appendChild(p);
        }
    }

    // ─── BUILD SKILL BADGES ─────────────────────
    CONFIG.skills.forEach(skill => {
        const tag = document.createElement('span');
        tag.className = 'skill-tag';
        tag.innerHTML = `<span class="tag-icon">${skill.icon}</span> ${skill.name}`;
        els.skillBadges.appendChild(tag);
    });

    // ─── CONSOLE EASTER EGG ─────────────────────
    function consoleEasterEgg() {
        console.log(
            '%c\n  ⚡ MAJJI JEEVAN SAI \n',
            'background: linear-gradient(135deg, #0a0a12, #1a1a28); color: #64ffda; font-size: 20px; font-weight: bold; padding: 12px 20px; border-radius: 8px; border: 1px solid rgba(100,255,218,0.2);'
        );
        console.log(
            '%c  Full-Stack Developer | Portfolio v3.1\n' +
            '%c  Polished for FAANG-level impressions.\n' +
            '%c  Engineered with vanilla tech.\n\n' +
            '%c  → github.com/majjijeevansai\n' +
            '%c  → linkedin.com/in/majjijeevansai\n',
            'color: #c8c8d8; font-size: 12px;',
            'color: #7b7b96; font-size: 11px;',
            'color: #7b7b96; font-size: 11px;',
            'color: #7c6aff; font-size: 11px;',
            'color: #7c6aff; font-size: 11px;'
        );
        console.log(
            '%c  Passionate about performance and motion design. Let\'s build something. 🤝\n',
            'color: #64ffda; font-size: 12px; font-style: italic;'
        );
    }

    /** Set Last Login timestamp */
    function setLastLogin() {
        const now = new Date();
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

        const day = days[now.getDay()];
        const month = months[now.getMonth()];
        const date = now.getDate();
        const time = now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' });

        els.titleLogin.textContent = `Last login: ${day} ${month} ${date} on ttys001 at ${time}`;
    }

    /** Skip button logic */
    function initSkip() {
        els.skipBtn.addEventListener('click', () => {
            CONFIG.isSkipped = true;
            els.skipBtn.style.opacity = '0';
            els.skipBtn.style.pointerEvents = 'none';

            // Immediately show all lines
            Object.values(els).forEach(el => {
                if (el && el.classList && el.classList.contains('hidden')) {
                    el.classList.remove('hidden');
                    el.classList.add('reveal');
                }
            });

            // Ensure success state is visible
            els.successBadge.classList.add('show');
            els.glowRing.classList.add('active');
            els.nameReveal.classList.add('show');
            els.subtitle.classList.add('show');
            els.waveLoader.classList.add('hidden');
            els.cursorMain.classList.add('off');
        });
    }


    // ─── MAIN ANIMATION SEQUENCE ────────────────
    async function runSequence() {
        // Init
        setLastLogin();
        initSkip();
        createParticles(16);

        // Wait for terminal entrance animation
        await wait(1000);
        if (CONFIG.isSkipped) return;

        // ── Phase 1: Welcome comment ──
        // Already visible, just breathe
        await wait(CONFIG.pause.medium);

        // ── Phase 2: Show command line and type ──
        reveal(els.lineCmd);
        await wait(CONFIG.pause.short);
        await typeText(els.cmdText, CONFIG.command, CONFIG.speed.type);

        // ── Phase 3: "Enter" pressed — hide cursor, show resolving ──
        await wait(CONFIG.pause.medium);
        els.cursorMain.classList.add('off');
        els.titleText.textContent = 'Installing...';

        reveal(els.lineSpacer);
        await wait(CONFIG.pause.micro);

        reveal(els.lineResolving);
        await wait(80);
        els.resolvingText.textContent = CONFIG.resolveMsg;

        // ── Phase 4: Wave loader + progress bar ──
        await wait(CONFIG.pause.short);
        els.waveLoader.classList.remove('hidden');
        els.waveLoader.classList.add('show');

        reveal(els.lineProgress);
        await wait(150);
        await animateProgress(2400);

        // ── Phase 5: Hide wave, show package count ──
        els.waveLoader.classList.remove('show');
        els.waveLoader.classList.add('hidden');
        await wait(CONFIG.pause.short);

        reveal(els.linePackages);
        await wait(60);
        els.packagesText.textContent = CONFIG.packagesMsg;
        els.titleText.textContent = 'Complete';

        // ── Phase 6: Skills loaded ──
        await wait(CONFIG.pause.medium);
        reveal(els.lineSkills);
        await wait(CONFIG.pause.micro);
        reveal(els.lineBadges);
        await wait(120);
        await showSkills();

        // ── Phase 7: Success + Glow ring ──
        await wait(CONFIG.pause.long);
        reveal(els.lineSpacer2);
        await wait(CONFIG.pause.micro);
        reveal(els.lineSuccess);
        await wait(80);
        els.successBadge.classList.add('show');
        els.glowRing.classList.add('active');

        // Light rays show immediately on load, no delay needed here

        // ── Phase 8: Name reveal ──
        await wait(CONFIG.pause.long);
        reveal(els.lineName);
        await wait(150);
        els.nameReveal.classList.add('show');

        // Show subtitle
        await wait(CONFIG.pause.medium);
        els.subtitle.classList.remove('hidden');
        els.subtitle.classList.add('show');

        // ── Phase 9: Hold for appreciation ──
        await wait(3000);

        // ── Phase 10: Exit transition ──
        if (els.skipBtn) els.skipBtn.style.opacity = '0';
        els.container.classList.add('exit');

        // After exit, reveal portfolio
        await wait(1200);
        // Optional: window.location.href = '/portfolio.html';
    }

    // ─── LAUNCH ─────────────────────────────────
    consoleEasterEgg();
    runSequence();
});
