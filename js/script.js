// js/script.js — SPA Router, Theme Control & Project Rendering

fetch('components/navbar.html')
    .then(res => res.text())
    .then(html => {
        const navContainer = document.getElementById('navbar-container');
        if (navContainer) {
            navContainer.innerHTML = html;
            attachNavEvents();

            const isDark = !document.body.classList.contains('light-mode');
            updateThemeButtonUI(isDark);

            const currentHash = window.location.hash.replace('#', '') || 'home';
            updateActiveNavLink(currentHash);
        }
    })
    .catch(err => {
        console.error('Navbar load error:', err);
    });

function windowCard(title, bodyHtml, extraClass = '') {
    return `
        <div class="window-card ${extraClass}">
            <div class="window-header">
                <div class="window-action-dots">
                    <span class="action-dot action-dot-close"></span>
                    <span class="action-dot action-dot-min"></span>
                    <span class="action-dot action-dot-max"></span>
                </div>
                <span class="window-title">${title}</span>
            </div>
            <div class="window-body">
                ${bodyHtml}
            </div>
        </div>
    `;
}

const reducedMotion = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * HyperFrames Tactical Motion Engine
 * - hacker-flip-3d: Deterministic character 3D flip & decrypt
 * - press-release-spring: Mechanical switch recoil on buttons
 */
const HyperFramesTacticalMotion = {
    reducedMotion: reducedMotion,

    GLYPHS: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789//_#[]<>*!=+%',

    pseudoGlyph: function (seed) {
        const h = ((seed * 9301 + 49297) % 233280) / 233280;
        return this.GLYPHS[Math.floor(h * this.GLYPHS.length)];
    },

    decryptText: function (element, options) {
        if (!element || this.reducedMotion) return;
        if (element._decrypting) return;
        element._decrypting = true;

        options = options || {};
        const originalText = element.getAttribute('data-raw-text') || element.textContent.trim();
        element.setAttribute('data-raw-text', originalText);
        if (!originalText) {
            element._decrypting = false;
            return;
        }

        const duration = options.duration || 320;
        const stagger = options.stagger || 15;
        const chars = [...originalText];

        element.innerHTML = '';
        const charSlots = chars.map((ch, idx) => {
            const slot = document.createElement('span');
            slot.className = 'hacker-char-slot';
            if (ch === ' ') {
                slot.textContent = '\u00A0';
                element.appendChild(slot);
                return null;
            }
            const charSpan = document.createElement('span');
            charSpan.className = 'hacker-char';
            charSpan.textContent = this.pseudoGlyph(idx * 7);
            charSpan.style.transform = 'rotateX(90deg)';
            charSpan.style.opacity = '0';
            slot.appendChild(charSpan);
            element.appendChild(slot);
            return { span: charSpan, target: ch, idx: idx };
        });

        const activeSlots = charSlots.filter(Boolean);
        const startTime = performance.now();

        const tick = (now) => {
            const elapsed = now - startTime;
            let allFinished = true;

            activeSlots.forEach(({ span, target, idx }) => {
                const charStart = idx * stagger;
                if (elapsed < charStart) {
                    allFinished = false;
                    return;
                }
                const progress = Math.min((elapsed - charStart) / duration, 1);
                if (progress < 1) {
                    allFinished = false;
                    const angle = 90 * (1 - progress);
                    span.style.transform = `rotateX(${angle.toFixed(1)}deg)`;
                    span.style.opacity = Math.min(1, progress * 2).toFixed(2);
                    if (progress < 0.7) {
                        const seed = idx * 1000 + Math.floor(progress * 40);
                        span.textContent = this.pseudoGlyph(seed);
                    } else {
                        span.textContent = target;
                    }
                } else {
                    span.style.transform = 'rotateX(0deg)';
                    span.style.opacity = '1';
                    span.textContent = target;
                }
            });

            if (!allFinished) {
                requestAnimationFrame(tick);
            } else {
                element._decrypting = false;
            }
        };

        requestAnimationFrame(tick);
    },

    initDecryptionOnContainer: function (container) {
        if (this.reducedMotion) return;
        const root = container || document;

        const titles = root.querySelectorAll('.section-title, .hero-headline');
        titles.forEach((el, i) => {
            setTimeout(() => this.decryptText(el, { duration: 360, stagger: 16 }), 80 + i * 60);
        });

        const windowTitles = root.querySelectorAll('.window-title');
        windowTitles.forEach((el, i) => {
            setTimeout(() => this.decryptText(el, { duration: 240, stagger: 10 }), 120 + i * 30);
        });
    },

    initButtonSpringPhysics: function (container) {
        const root = container || document;
        const interactables = root.querySelectorAll('.btn-tactical, .hud-theme-toggle, .btn, .footer-social-btn');

        interactables.forEach(el => {
            if (el._springAttached) return;
            el._springAttached = true;

            el.addEventListener('click', () => {
                el.classList.remove('btn-spring-recoil');
                void el.offsetWidth;
                el.classList.add('btn-spring-recoil');
                setTimeout(() => {
                    el.classList.remove('btn-spring-recoil');
                }, 260);
            }, { passive: true });
        });
    }
};

const PortfolioUtils = {
    transitionToPage: function (callback) {
        const shutter = document.getElementById('tactical-shutter');
        const content = document.getElementById('app-content');

        if (!shutter || reducedMotion) {
            if (content) {
                content.style.opacity = '0';
                setTimeout(() => {
                    callback();
                    content.style.opacity = '1';
                    content.classList.remove('animate-tactical-slam');
                    void content.offsetWidth;
                    content.classList.add('animate-tactical-slam');
                }, 60);
            } else {
                callback();
            }
            return;
        }

        shutter.classList.add('active');
        if (typeof RetroSFX !== 'undefined') RetroSFX.shutter();

        setTimeout(() => {
            callback();

            setTimeout(() => {
                shutter.classList.remove('active');
                if (content) {
                    content.classList.remove('animate-tactical-slam');
                    void content.offsetWidth;
                    content.classList.add('animate-tactical-slam');
                }
            }, 70);
        }, 80);
    },

    showLoading: function (element) {
        if (!element) return;
        element.innerHTML = `
            <div class="d-flex justify-content-center align-items-center py-5" style="min-height: 250px;">
                <div class="status-pill">
                    <span class="beacon-dot"></span>
                    <span>RETRIEVING_SECTOR_DATA...</span>
                </div>
            </div>
        `;
    },

    showError: function (element, message = 'Page not found') {
        if (!element) return;
        element.innerHTML = `
            <div class="container py-5">
                <div class="mx-auto" style="max-width: 480px;">
                    ${windowCard('Notice', `
                        <div class="text-center">
                            <h2 class="h4 mb-2">${message}</h2>
                            <p class="text-secondary-role small mb-4">
                                The requested page could not be loaded.
                            </p>
                            <a href="#home" class="btn-tactical btn-tactical-primary btn-tactical-sm">
                                Back to home
                            </a>
                        </div>
                    `)}
                </div>
            </div>
        `;
    }
};

const pageCache = {};

function fetchHtmlCached(url) {
    if (pageCache[url]) {
        return Promise.resolve(pageCache[url]);
    }
    return fetch(url)
        .then(res => {
            if (!res.ok) throw new Error('Page not found');
            return res.text();
        })
        .then(html => {
            pageCache[url] = html;
            return html;
        });
}

function updateDocumentTitle(page, projectTitle) {
    const baseTitle = 'Bret Muchoni';
    const titles = {
        home: `${baseTitle} — Software Developer`,
        projects: `Projects — ${baseTitle}`,
        about: `About — ${baseTitle}`,
        contact: `Contact — ${baseTitle}`
    };
    if (projectTitle) {
        document.title = `${projectTitle} — ${baseTitle}`;
        return;
    }
    document.title = titles[page] || titles.home;
}

function loadPage(page) {
    const target = document.getElementById('app-content');
    if (!target) return;

    if (page.startsWith('project-')) {
        loadProjectPage(page, target);
        updateActiveNavLink('projects');
        return;
    }

    PortfolioUtils.transitionToPage(() => {
        PortfolioUtils.showLoading(target);
        fetchHtmlCached(`pages/${page}.html`)
            .then(html => {
                target.innerHTML = html;
                initializePageEnhancements(target, page);
                updateActiveNavLink(page);
                updateDocumentTitle(page);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            })
            .catch(() => {
                PortfolioUtils.showError(target, 'Page not found');
                updateDocumentTitle('home');
            });
    });
}

function loadProjectPage(projectId, target) {
    if (typeof projectsData === 'undefined' || !projectsData[projectId]) {
        PortfolioUtils.showError(target, 'Project not found');
        updateDocumentTitle('projects');
        return;
    }

    const data = projectsData[projectId];

    PortfolioUtils.transitionToPage(() => {
        PortfolioUtils.showLoading(target);

        fetchHtmlCached('pages/project-template.html')
            .then(html => {
                target.innerHTML = html;
                populateProjectTemplate(target, data);
                initializePageEnhancements(target, projectId);
                updateDocumentTitle(projectId, data.title);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            })
            .catch(err => {
                console.error(err);
                PortfolioUtils.showError(target, 'Could not load project');
            });
    });
}

function populateProjectTemplate(container, data) {
    const titleEl = container.querySelector('#project-title');
    const descEl = container.querySelector('#project-description');
    if (titleEl) titleEl.textContent = data.title;
    if (descEl) descEl.textContent = data.description;

    const badgeContainer = container.querySelector('#project-badges');
    if (badgeContainer && data.badges) {
        data.badges.forEach(badge => {
            const span = document.createElement('span');
            span.className = 'sticker-badge';
            span.textContent = badge.text;
            badgeContainer.appendChild(span);
        });
    }

    const linksContainer = container.querySelector('#project-links');
    if (linksContainer) {
        const validLinks = (data.links || []).filter(link => link && link.url && link.url !== '#');
        validLinks.forEach((link, idx) => {
            const a = document.createElement('a');
            a.href = link.url;
            a.className = `btn-tactical btn-tactical-sm ${link.class || (idx === 0 ? 'btn-tactical-primary' : 'btn-tactical-outline')}`;
            if (link.url.startsWith('http')) {
                a.target = '_blank';
                a.rel = 'noopener';
            }
            a.innerHTML = `<i class="${link.icon}"></i> ${link.text}`;
            linksContainer.appendChild(a);
        });
        if (data.statusNote) {
            const pill = document.createElement('span');
            pill.className = 'status-pill';
            pill.innerHTML = `<i class="fas fa-lock"></i><span>${data.statusNote}</span>`;
            linksContainer.appendChild(pill);
        }
    }

    const heroContainer = container.querySelector('#project-hero-container');
    if (heroContainer) {
        const renderHeroIcon = () => {
            if (!data.heroIcon) return;
            heroContainer.innerHTML = `
                <div class="text-center p-5" style="background: #111114; width: 100%;">
                    <i class="${data.heroIcon.icon} mb-3" style="font-size: 40px; color: #f4f2e8;"></i>
                    <div class="font-mono" style="font-size: 13px; color: #f4f2e8;">${data.heroIcon.text || data.title}</div>
                </div>
            `;
        };

        if (data.heroImage) {
            const img = document.createElement('img');
            img.src = data.heroImage;
            img.alt = data.title;
            img.className = 'img-fluid w-100 h-100';
            if (data.heroImageFit === 'contain') {
                img.style.objectFit = 'contain';
                img.style.padding = '24px';
                heroContainer.style.background = '#111114';
            } else {
                img.style.objectFit = 'cover';
            }
            img.loading = 'eager';
            img.decoding = 'async';
            if (data.heroIcon) {
                img.addEventListener('error', renderHeroIcon, { once: true });
            }
            heroContainer.innerHTML = '';
            heroContainer.appendChild(img);
        } else if (data.heroIcon) {
            renderHeroIcon();
        }
    }

    const overviewTitle = container.querySelector('#project-overview-title');
    const overviewContent = container.querySelector('#project-overview-content');
    if (overviewTitle && data.overview) overviewTitle.textContent = data.overview.title;
    if (overviewContent && data.overview) overviewContent.innerHTML = data.overview.content;

    const sectionsContainer = container.querySelector('#project-dynamic-sections');
    if (sectionsContainer && data.sections) {
        data.sections.forEach(section => {
            let sectionHtml = '';

            if (section.type === 'highlight-box') {
                sectionHtml = `
                    <div class="mb-5">
                        <div class="chamfer-panel-wrap">
                            <div class="chamfer-panel">
                                <div class="d-flex align-items-center gap-2 mb-2">
                                    <span class="icon-box"><i class="${section.icon}"></i></span>
                                    <h3 class="h5 mb-0">${section.title}</h3>
                                </div>
                                <p class="mb-0 text-secondary-role">${section.content}</p>
                            </div>
                        </div>
                    </div>
                `;
            } else if (section.type === 'features-grid') {
                sectionHtml = `
                    <div class="mb-5">
                        <h3 class="section-title mb-4">${section.title}</h3>
                        <div class="row g-4">
                `;
                section.items.forEach(item => {
                    sectionHtml += `
                        <div class="col-md-6 col-lg-3">
                            ${windowCard(item.title, `
                                <div class="d-flex align-items-center gap-2 mb-2">
                                    <span class="icon-box"><i class="${item.icon}"></i></span>
                                    <h4 class="h6 mb-0">${item.title}</h4>
                                </div>
                                <p class="text-secondary-role small mb-0">${item.desc}</p>
                            `)}
                        </div>
                    `;
                });
                sectionHtml += `</div></div>`;
            } else if (section.type === 'split-card') {
                let leftContent = `<ul class="list-unstyled d-flex flex-column gap-2 mb-0">`;
                section.left.content.forEach(item => {
                    leftContent += `
                        <li class="tactical-subpanel d-flex align-items-start gap-2">
                            <span class="icon-box mt-1"><i class="${item.icon}"></i></span>
                            <div class="small">
                                <strong style="color: var(--text-primary);">${item.title}:</strong>
                                <span class="text-secondary-role ms-1">${item.desc}</span>
                            </div>
                        </li>
                    `;
                });
                leftContent += `</ul>`;

                sectionHtml = `
                    <div class="row g-4 mb-5">
                        <div class="col-md-6">
                            ${windowCard(section.left.title, leftContent)}
                        </div>
                        <div class="col-md-6">
                            ${windowCard(section.right ? section.right.title : 'Details', `<div class="small">${section.right ? section.right.content : ''}</div>`)}
                        </div>
                    </div>
                `;
            } else if (section.type === 'split-list-code') {
                let leftContent = `<ul class="list-unstyled d-flex flex-column gap-2 mb-0">`;
                (section.left.items || section.left.content || []).forEach(item => {
                    leftContent += `
                        <li class="tactical-subpanel d-flex align-items-start gap-2">
                            <span class="icon-box mt-1"><i class="${item.icon}"></i></span>
                            <div class="small">
                                <strong style="color: var(--text-primary);">${item.title}:</strong>
                                <span class="text-secondary-role ms-1">${item.desc}</span>
                            </div>
                        </li>
                    `;
                });
                leftContent += `</ul>`;

                let rightContent = `<div class="d-flex flex-column gap-2">`;
                (section.right.code || []).forEach(item => {
                    rightContent += `
                        <div class="tactical-subpanel d-flex align-items-baseline justify-content-between flex-wrap gap-2">
                            <span class="font-mono small fw-medium">${item.label}</span>
                            <code class="font-mono">${item.content}</code>
                        </div>
                    `;
                });
                rightContent += `</div>`;

                sectionHtml = `
                    <div class="row g-4 mb-5">
                        <div class="col-md-6">
                            ${windowCard(section.left.title, leftContent)}
                        </div>
                        <div class="col-md-6">
                            ${windowCard(section.right ? section.right.title : 'Structure', rightContent)}
                        </div>
                    </div>
                `;
            } else if (section.type === 'features-list-cols') {
                const colsHtml = (section.cols || []).map(col => `
                    <div class="col-md-6">
                        <ul class="mb-0 text-secondary-role small d-flex flex-column gap-2">
                            ${col.map(item => `<li>${item}</li>`).join('')}
                        </ul>
                    </div>
                `).join('');
                sectionHtml = `
                    <div class="mb-5">
                        ${windowCard(section.title, `<div class="row g-3">${colsHtml}</div>`)}
                    </div>
                `;
            } else if (section.type === 'grid-cards') {
                const cardsHtml = (section.items || []).map(item => `
                    <div class="col-md-4">
                        ${windowCard(item.title, `<p class="text-secondary-role small mb-0">${item.subtitle}</p>`)}
                    </div>
                `).join('');
                sectionHtml = `
                    <div class="mb-5">
                        <h3 class="section-title mb-4">${section.title}</h3>
                        <div class="row g-4">${cardsHtml}</div>
                    </div>
                `;
            }

            sectionsContainer.insertAdjacentHTML('beforeend', sectionHtml);
        });
    }
}

function initializePageEnhancements(container, page) {
    if (page === 'contact' && typeof initializeContactForm === 'function') {
        initializeContactForm();
    }

    if (page === 'home' && typeof loadTestimonials === 'function') {
        loadTestimonials();
    }

    HyperFramesTacticalMotion.initDecryptionOnContainer(container);
    HyperFramesTacticalMotion.initButtonSpringPhysics(container);
    initRetroTabs(container);

    const inPageLinks = (container || document).querySelectorAll('a[href^="#"]');
    inPageLinks.forEach(link => {
        if (link._routeBound) return;
        link._routeBound = true;
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href || href === '#' || this.classList.contains('hud-nav-link')) return;
            const targetPage = href.replace('#', '');
            if (targetPage) {
                e.preventDefault();
                loadPage(targetPage);
                window.location.hash = targetPage;
            }
        });
    });
}

function initRetroTabs(container) {
    const root = container || document;
    const tabGroups = root.querySelectorAll('[data-retro-tab-group]');
    tabGroups.forEach(group => {
        const groupId = group.getAttribute('data-retro-tab-group');
        const tabs = group.querySelectorAll('.retro-tab[data-filter]');
        const items = root.querySelectorAll(`[data-tab-target="${groupId}"]`);
        const countEl = root.querySelector(`[data-tab-count="${groupId}"]`);

        tabs.forEach(tab => {
            if (tab._tabBound) return;
            tab._tabBound = true;
            tab.addEventListener('click', () => {
                const filter = tab.getAttribute('data-filter');
                tabs.forEach(t => {
                    t.classList.remove('active');
                    t.setAttribute('aria-pressed', 'false');
                });
                tab.classList.add('active');
                tab.setAttribute('aria-pressed', 'true');

                let visibleCount = 0;
                items.forEach(item => {
                    const cats = (item.getAttribute('data-category') || '').split(/\s+/);
                    const match = filter === 'all' || cats.includes(filter);
                    item.style.display = match ? '' : 'none';
                    if (match) visibleCount++;
                });

                if (countEl) {
                    const noun = countEl.getAttribute('data-count-noun') || 'ITEMS';
                    countEl.textContent = `${visibleCount} ${noun}`;
                }
            });
        });
    });
}

function loadTestimonials() {
    const wrapper = document.getElementById('testimonials-wrapper');
    const section = document.getElementById('testimonials-section');
    if (!wrapper && !section) return;

    const target = wrapper || section;
    const hasTestimonials = typeof testimonialsData !== 'undefined' &&
        Array.isArray(testimonialsData) &&
        testimonialsData.length > 0;

    if (!hasTestimonials) {
        return;
    }

    const cardsHtml = testimonialsData.map(t => {
        const avatarUrl = t.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=111114&color=f4f2e8`;
        return `
            <div class="testimonial-card">
                <div class="d-flex align-items-center gap-3">
                    <img src="${avatarUrl}" alt="${t.name}" class="testimonial-avatar" onerror="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=111114&color=f4f2e8'">
                    <div>
                        <div class="testimonial-author-name">${t.name}</div>
                        <div class="testimonial-author-handle">${t.handle || ''}</div>
                    </div>
                </div>
                <p class="testimonial-text">${t.content}</p>
            </div>
        `;
    }).join('');

    target.innerHTML = `
        <div class="container">
            <div class="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
                <div>
                    <h2 class="section-title mb-0">From collaborators</h2>
                </div>
                <a href="mailto:bmuchow07@gmail.com?subject=Testimonial%20for%20Bret%20Muchoni"
                    class="btn-tactical btn-tactical-outline btn-tactical-sm">
                    Leave feedback
                </a>
            </div>
            <div class="testimonials-grid">${cardsHtml}</div>
        </div>
    `;
}

function setTheme(dark) {
    if (dark) {
        document.body.classList.remove('light-mode');
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.add('light-mode');
        document.body.classList.remove('dark-mode');
    }
    try {
        localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch (e) {
        // Ignore storage errors
    }
    updateThemeButtonUI(dark);
}

function updateThemeButtonUI(dark) {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    const icon = btn.querySelector('#theme-icon');
    const text = btn.querySelector('#theme-text');
    if (icon) {
        icon.className = dark ? 'fas fa-sun' : 'fas fa-moon';
    }
    if (text) {
        text.textContent = dark ? 'Light' : 'Dark';
    }
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
}

/**
 * RetroSFX — Lightweight Web Audio API tactile micro-sounds (opt-in)
 */
const RetroSFX = {
    ctx: null,
    enabled: (() => {
        try {
            return !reducedMotion && localStorage.getItem('portfolio_sfx') === 'true';
        } catch (e) {
            return false;
        }
    })(),

    getContext: function () {
        if (!this.ctx && typeof window !== 'undefined') {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) this.ctx = new AudioCtx();
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
        }
        return this.ctx;
    },

    click: function () {
        if (!this.enabled) return;
        const ctx = this.getContext();
        if (!ctx) return;

        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.exponentialRampToValueAtTime(280, now + 0.018);

        gain.gain.setValueAtTime(0.045, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.022);
    },

    toggle: function (isOn = true) {
        if (!this.enabled) return;
        const ctx = this.getContext();
        if (!ctx) return;

        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(isOn ? 520 : 720, now);
        osc.frequency.exponentialRampToValueAtTime(isOn ? 780 : 420, now + 0.028);

        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.032);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.034);
    },

    shutter: function () {
        if (!this.enabled) return;
        const ctx = this.getContext();
        if (!ctx) return;

        const now = ctx.currentTime;
        const bufferSize = Math.floor(ctx.sampleRate * 0.06);
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(900, now);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        noise.start(now);
    },

    updateUI: function () {
        const btn = document.getElementById('sfx-toggle');
        if (!btn) return;
        const icon = btn.querySelector('#sfx-icon');
        const text = btn.querySelector('#sfx-text');
        btn.setAttribute('aria-pressed', this.enabled ? 'true' : 'false');
        btn.setAttribute('aria-label', this.enabled ? 'Disable sound effects' : 'Enable sound effects');
        btn.classList.toggle('active', this.enabled);
        if (icon) icon.className = this.enabled ? 'fas fa-volume-up' : 'fas fa-volume-mute';
        if (text) text.textContent = this.enabled ? 'SFX: ON' : 'SFX: OFF';
    },

    attachToggle: function () {
        this.updateUI();
        const btn = document.getElementById('sfx-toggle');
        if (btn && !btn._sfxBound) {
            btn._sfxBound = true;
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.enabled = !this.enabled;
                try {
                    localStorage.setItem('portfolio_sfx', this.enabled ? 'true' : 'false');
                } catch (err) {
                    // Ignore storage errors
                }
                this.updateUI();
                if (this.enabled) this.toggle(true);
            });
        }

        if (!document._sfxDelegated) {
            document._sfxDelegated = true;
            document.addEventListener('click', (e) => {
                if (!this.enabled) return;
                const target = e.target.closest('.btn-tactical, .btn-bevel, .retro-tab, .hud-nav-link, .footer-social-btn');
                if (target && target.id !== 'sfx-toggle' && target.id !== 'theme-toggle') {
                    this.click();
                }
            });
        }
    }
};

function attachThemeToggle() {
    RetroSFX.attachToggle();
    const btn = document.getElementById('theme-toggle');
    if (btn && !btn._themeBound) {
        btn._themeBound = true;
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const isDark = !document.body.classList.contains('light-mode');
            setTheme(!isDark);
            RetroSFX.toggle(!isDark);
        });
    }
}

function updateActiveNavLink(page) {
    document.querySelectorAll('.hud-nav-link').forEach(link => {
        const linkPage = link.getAttribute('data-page');
        link.classList.toggle('active', linkPage === page);
    });
}

function attachNavEvents() {
    document.querySelectorAll('.hud-nav-link[data-page]').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            if (page) {
                loadPage(page);
                window.location.hash = page;

                const collapse = document.getElementById('navbarNav');
                if (collapse && collapse.classList.contains('show')) {
                    const bsCollapse = bootstrap.Collapse.getInstance(collapse);
                    if (bsCollapse) bsCollapse.hide();
                }
            }
        });
    });

    document.querySelectorAll('#navbarNav a:not([data-page])').forEach(link => {
        link.addEventListener('click', function () {
            const collapse = document.getElementById('navbarNav');
            if (collapse && collapse.classList.contains('show')) {
                const bsCollapse = bootstrap.Collapse.getInstance(collapse);
                if (bsCollapse) bsCollapse.hide();
            }
        });
    });

    attachThemeToggle();
    HyperFramesTacticalMotion.initButtonSpringPhysics(document);
}

window.addEventListener('hashchange', () => {
    const page = window.location.hash.replace('#', '') || 'home';
    loadPage(page);
});

window.addEventListener('DOMContentLoaded', () => {
    let isDark = false;
    try {
        const saved = localStorage.getItem('theme');
        isDark = (saved === 'dark');
    } catch (e) {
        isDark = false;
    }
    setTheme(isDark);

    const page = window.location.hash.replace('#', '') || 'home';
    loadPage(page);
    HyperFramesTacticalMotion.initButtonSpringPhysics(document);
});

if (typeof module !== 'undefined' && module.exports) {
    module.exports = PortfolioUtils;
} else {
    window.PortfolioUtils = PortfolioUtils;
}
