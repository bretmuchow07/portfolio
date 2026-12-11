const projectsData = {
    "project-clipse-video-player": {
        title: "Clipse Video Player",
        description: "A lightweight (<14 kB gzipped), zero-dependency HTML5 video player with 60fps scrubbing, WCAG AAA accessibility, and clean SPA teardown.",
        badges: [
            { text: "Vanilla JS" },
            { text: "TypeScript" },
            { text: "npm v1.1.0" },
            { text: "Zero deps" }
        ],
        links: [
            { text: "Live demo", url: "https://clips-video-player-wlhg.vercel.app/", icon: "fas fa-external-link-alt", class: "btn-tactical-primary" },
            { text: "Source code", url: "https://github.com/bretmuchow07/clips-video-player", icon: "fab fa-github", class: "btn-tactical-outline" },
            { text: "npm registry", url: "https://www.npmjs.com/package/@clipse_video-player/video-player", icon: "fab fa-npm", class: "btn-tactical-outline" }
        ],
        heroImage: "assets/clipse-video-player-preview.png",
        heroIcon: null,
        overview: {
            title: "Problem & architecture",
            content: `
                <p class="mb-3">
                    Many browser video wrappers pull in heavy UI frameworks or leave orphaned event listeners and animation timers behind when routes unmount in single-page applications.
                </p>
                <p class="mb-0">
                    <strong>Clipse Video Player</strong> solves this with a zero-dependency core under <strong>14 kB gzipped</strong>, shipping UMD and ESM bundles with TypeScript definitions. It provides 60fps timeline scrubbing, keyboard shortcuts, multi-quality switching, WebVTT subtitles, ARIA slider controls, and deterministic cleanup via <code>player.destroy()</code>.
                </p>
            `
        },
        sections: [
            {
                type: "highlight-box",
                title: "Engineering focus: SPA lifecycle & accessibility",
                icon: "fas fa-recycle",
                content: "Built to mount and unmount cleanly inside React, Vue, or vanilla SPAs without memory leaks, while maintaining full keyboard navigation and WCAG AAA contrast across controls."
            },
            {
                type: "features-grid",
                title: "Highlights",
                items: [
                    { icon: "fas fa-feather-alt", title: "Lightweight", desc: "Under 14 kB gzipped with zero runtime dependencies." },
                    { icon: "fas fa-universal-access", title: "WCAG AAA ready", desc: "Keyboard shortcuts, focus management, and ARIA slider semantics." },
                    { icon: "fas fa-recycle", title: "SPA-safe teardown", desc: "player.destroy() removes listeners, observers, and timers on unmount." },
                    { icon: "fas fa-code", title: "TypeScript & dual build", desc: "Ships .d.ts type declarations alongside ESM and UMD entry points." }
                ]
            },
            {
                type: "split-card",
                left: {
                    title: "Architecture decisions",
                    content: [
                        { icon: "fas fa-cubes", title: "Zero-dependency core", desc: "Direct HTMLMediaElement APIs keep bundle overhead minimal." },
                        { icon: "fas fa-keyboard", title: "Shortcut mapping", desc: "Player-scoped key bindings for seek, mute, fullscreen, and captions." },
                        { icon: "fas fa-closed-captioning", title: "Media controls", desc: "WebVTT subtitle tracks and multi-source quality switching." },
                        { icon: "fas fa-tachometer-alt", title: "60fps scrubbing", desc: "Throttled pointer tracking for smooth timeline preview response." }
                    ]
                },
                right: {
                    title: "Package specifications",
                    content: `
                        <div class="table-responsive">
                            <table class="table table-sm table-borderless font-mono small mb-0" style="color: var(--text-primary);">
                                <thead>
                                    <tr style="border-bottom: 1px solid var(--border-color); color: var(--text-muted);">
                                        <th>Attribute</th>
                                        <th>Target</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr><td>Bundle size</td><td>&lt;14 kB gzipped</td></tr>
                                    <tr><td>Runtime deps</td><td>0</td></tr>
                                    <tr><td>Module formats</td><td>ESM + UMD + .d.ts</td></tr>
                                    <tr><td>Accessibility</td><td>WCAG AAA / ARIA sliders</td></tr>
                                    <tr><td>Distribution</td><td>npm (@clipse_video-player)</td></tr>
                                </tbody>
                            </table>
                        </div>
                    `
                }
            }
        ]
    },
    "project-poster-maker": {
        title: "Pressroom (Poster Maker)",
        description: "A privacy-first web studio for turning albums into print-ready posters with album lookup, automatic color palettes, and 300 DPI export.",
        badges: [
            { text: "Next.js 16" },
            { text: "React 19" },
            { text: "TypeScript 5" },
            { text: "Fabric.js 7.1" },
            { text: "Tailwind CSS v4" },
            { text: "Zustand 5" }
        ],
        links: [
            { text: "Live demo", url: "https://poster-maker-iota.vercel.app/", icon: "fas fa-external-link-alt", class: "btn-tactical-primary" },
            { text: "Source code", url: "https://github.com/bretmuchow07/poster-maker", icon: "fab fa-github", class: "btn-tactical-outline" }
        ],
        heroImage: "assets/poster-maker-preview.png",
        heroIcon: null,
        overview: {
            title: "Music print studio",
            content: `
                <p class="mb-3">
                    <strong>Pressroom (Poster Maker)</strong> turns any album into a print-ready poster directly in the browser—with no accounts, no server-side image storage, and no watermarks.
                </p>
                <p class="mb-3">
                    Search for an album using the built-in Apple Music / iTunes lookup, or upload cover art and paste a tracklist. Pressroom runs median-cut color quantization to extract 5 dominant swatches, formats the tracklist into columns, and lets you switch between 5 poster layouts or edit elements directly on an interactive Fabric.js canvas with undo/redo history.
                </p>
                <p class="mb-0">
                    Everything renders client-side in Next.js 16, React 19, and Fabric.js 7.1, exporting 300 DPI PNG, JPG, vector PDF, or SVG files sized for ISO A4/A3/A2 and standard print frames.
                </p>
            `
        },
        sections: [
            {
                type: "highlight-box",
                title: "Privacy & print quality",
                icon: "fas fa-print",
                content: "All image processing, color extraction, and 300 DPI PDF/SVG export execute locally in the browser. Optional bleed and safe-zone guides prepare layouts directly for print shops."
            },
            {
                type: "features-grid",
                title: "Features",
                items: [
                    { icon: "fas fa-th-large", title: "5 layout styles", desc: "Switch between five structured poster layouts with adjustable typography." },
                    { icon: "fas fa-compact-disc", title: "Album import", desc: "Search Apple Music / iTunes to auto-fill cover art, tracklists, and QR links." },
                    { icon: "fas fa-palette", title: "Palette extraction", desc: "Median-cut quantization pulls 5 dominant swatches from any cover image." },
                    { icon: "fas fa-vector-square", title: "Direct canvas editing", desc: "Drag, resize, and snap cover art, text, and badges on the canvas." },
                    { icon: "fas fa-eraser", title: "Undo & layer control", desc: "Delete any canvas element and restore anytime with Ctrl+Z." },
                    { icon: "fas fa-file-pdf", title: "300 DPI & SVG export", desc: "Export PNG, JPG, Vector PDF, or SVG for A4/A3/A2 and standard frames." },
                    { icon: "fas fa-adjust", title: "Light & dark studio", desc: "Supports both darkroom and archival light studio themes." }
                ]
            },
            {
                type: "split-card",
                left: {
                    title: "Stack",
                    content: [
                        { icon: "fab fa-react", title: "React 19 & Next.js 16", desc: "App Router with Turbopack" },
                        { icon: "fas fa-paint-brush", title: "Fabric.js 7.1", desc: "Interactive HTML5 canvas with snap guides" },
                        { icon: "fas fa-database", title: "Zustand 5", desc: "Local state with undo/redo history" },
                        { icon: "fas fa-file-export", title: "jsPDF 3.0 & SVG", desc: "300 DPI PDF, PNG, JPG, and SVG export" }
                    ]
                },
                right: {
                    title: "Print sizes",
                    content: `
                        <div class="table-responsive">
                            <table class="table table-sm table-borderless font-mono small mb-0" style="color: var(--text-primary);">
                                <thead>
                                    <tr style="border-bottom: 1px solid var(--border-color); color: var(--text-muted);">
                                        <th>Format</th>
                                        <th>Dimensions</th>
                                        <th>DPI</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr><td>ISO A4</td><td>210 × 297 mm</td><td>72 / 150 / 300</td></tr>
                                    <tr><td>ISO A3</td><td>297 × 420 mm</td><td>72 / 150 / 300</td></tr>
                                    <tr><td>ISO A2</td><td>420 × 594 mm</td><td>72 / 150 / 300</td></tr>
                                    <tr><td>Vinyl sleeve</td><td>12 × 12 in</td><td>72 / 150 / 300</td></tr>
                                    <tr><td>Gallery frame</td><td>18 × 24 in</td><td>72 / 150 / 300</td></tr>
                                    <tr><td>Concert poster</td><td>24 × 36 in</td><td>72 / 150 / 300</td></tr>
                                </tbody>
                            </table>
                        </div>
                    `
                }
            }
        ]
    },
    "project-colt-training": {
        title: "CoLT Training Platform",
        description: "Commercial .NET 10 corporate learning, course authoring, and certification platform maintained at wCyber Solutions.",
        badges: [
            { text: ".NET 10" },
            { text: "ASP.NET Core" },
            { text: "EF Core" },
            { text: "SQL Server" },
            { text: "Azure Cosmos DB" },
            { text: "Azure Functions" },
            { text: "NDA / Production" }
        ],
        links: [],
        statusNote: "Commercial production system (wCyber Solutions) — proprietary codebase under NDA",
        heroIcon: { icon: "fas fa-graduation-cap", text: "CoLT // .NET 10 · Azure · SQL Server" },
        overview: {
            title: "Problem & architecture",
            content: `
                <p class="mb-3">
                    The <strong>CoLT Training Platform</strong> is a production corporate learning and certification system built at wCyber Solutions for publishing structured courses, tracking learner assessments, and issuing graded completion certificates.
                </p>
                <p class="mb-0">
                    The solution follows a strict layered <strong>.NET 10</strong> architecture—separating presentation (<code>CoLT.Web</code>), business workflows (<code>CoLT.Application</code>), SQL Server and Cosmos DB persistence (<code>CoLT.Data</code>, <code>CoLT.Cosmos.Data</code>), background triggers (<code>CoLT.Fn</code>), shared contracts (<code>CoLT.Lib</code>), and automated tests (<code>CoLT.Tests</code>).
                </p>
            `
        },
        sections: [
            {
                type: "highlight-box",
                title: "My engineering ownership",
                icon: "fas fa-shield-alt",
                content: "Contributed across full-stack feature delivery and modernization: participated in the .NET 10 platform migration and UI overhaul, shipped course versioning with multimedia package import/export, built graded certificates and revamped test flows, and integrated Editor.js with Markdown sanitization."
            },
            {
                type: "features-grid",
                title: "Shipped capabilities",
                items: [
                    { icon: "fas fa-arrow-up", title: ".NET 10 migration", desc: "Upgraded core application, data, test, and web projects onto .NET 10." },
                    { icon: "fas fa-box-open", title: "Course versioning & I/O", desc: "Added versioned course management and multimedia package import/export." },
                    { icon: "fas fa-certificate", title: "Graded certifications", desc: "Delivered graded certificates and revamped learner assessment UI flows." },
                    { icon: "fas fa-edit", title: "Sanitized authoring", desc: "Integrated Editor.js content blocks with Markdown sanitization and image optimization." }
                ]
            },
            {
                type: "split-card",
                left: {
                    title: "Layered solution structure",
                    content: [
                        { icon: "fas fa-window-maximize", title: "CoLT.Web (.NET 10)", desc: "Razor UI, ViewModels, and Identity account flows isolated from EF entities." },
                        { icon: "fas fa-cogs", title: "CoLT.Application (.NET 10)", desc: "Cohesive course, assessment, user-management, and certificate workflows." },
                        { icon: "fas fa-database", title: "Data & Cosmos layers", desc: "Relational SQL Server persistence alongside Azure Cosmos DB & Blob storage." },
                        { icon: "fas fa-bolt", title: "CoLT.Fn & CoLT.Tests", desc: "Background Azure Functions and automated domain verification tests." }
                    ]
                },
                right: {
                    title: "Platform hardening",
                    content: `
                        <ul class="mb-0 text-secondary-role small d-flex flex-column gap-2">
                            <li>Enhanced admin user management, telemetry visibility, and role-gated Identity account pages.</li>
                            <li>Added multimedia asset support to portable course packages for repeatable content distribution.</li>
                            <li>Enforced Markdown sanitization and server-side validation on user-authored course modules.</li>
                            <li>Maintained thin web hosts where PageModels delegate workflows to Application services.</li>
                        </ul>
                    `
                }
            }
        ]
    },
    "project-enterprise-lms": {
        title: "Enterprise Loan Management Platform",
        description: "Production .NET 10 lending, workflow versioning, and regulatory reporting platform engineered under commercial NDA.",
        badges: [
            { text: ".NET 10" },
            { text: "ASP.NET Core" },
            { text: "EF Core" },
            { text: "SQL Server" },
            { text: "Automated Tests" },
            { text: "NDA / Production" }
        ],
        links: [],
        statusNote: "Commercial enterprise system (NDA) — client & repository confidential",
        heroIcon: { icon: "fas fa-landmark", text: "Enterprise Lending // .NET 10 · EF Core · SQL Server" },
        overview: {
            title: "Problem & architecture",
            content: `
                <p class="mb-3">
                    Built and maintained under commercial NDA at wCyber Solutions, this <strong>Enterprise Loan Management Platform</strong> handles personal and business client onboarding, configurable loan origination workflows, interest schedule calculations, external credit and collections integrations, and compliance reporting.
                </p>
                <p class="mb-0">
                    The codebase separates domain workflows (<code>Application</code>), EF Core persistence (<code>Data</code>), external provider adapters (<code>Integrations</code>), thin Razor presentation (<code>Web</code>), and unit tests (<code>Application.Tests</code>) on <strong>.NET 10</strong>—keeping financial invariants authoritative on the server.
                </p>
            `
        },
        sections: [
            {
                type: "highlight-box",
                title: "NDA-safe engineering summary",
                icon: "fas fa-lock",
                content: "Client identities, proprietary business rules, and repository code remain strictly confidential. The architectural breakdown below reflects my direct full-stack and backend engineering contributions on the production platform."
            },
            {
                type: "features-grid",
                title: "Key engineering contributions",
                items: [
                    { icon: "fas fa-calculator", title: "Financial calculations", desc: "Added variable loan interest rate support and resolved schedule calculation edge cases." },
                    { icon: "fas fa-code-branch", title: "Versioned workflows", desc: "Implemented workflow template versioning, loan validation, and reliable form autosave." },
                    { icon: "fas fa-plug", title: "Resilient integrations", desc: "Built durable credit and collections integrations with safe fallbacks when unconfigured." },
                    { icon: "fas fa-file-export", title: "Compliance reporting", desc: "Shipped structured regulatory and demographic reporting exports for personal and business clients." }
                ]
            },
            {
                type: "split-card",
                left: {
                    title: "Layered .NET 10 architecture",
                    content: [
                        { icon: "fas fa-window-maximize", title: "Web host", desc: "Thin Razor pages and ViewModels adapted for subfolder IIS deployments." },
                        { icon: "fas fa-cogs", title: "Application layer", desc: "Authoritative loan validation, variable-rate math, and workflow transitions." },
                        { icon: "fas fa-database", title: "Data & DataSeed", desc: "SQL Server via EF Core with deterministic seeding and query projections." },
                        { icon: "fas fa-vial", title: "Integrations & Tests", desc: "Isolated external adapters and automated Application.Tests verification." }
                    ]
                },
                right: {
                    title: "Production reliability work",
                    content: `
                        <ul class="mb-0 text-secondary-role small d-flex flex-column gap-2">
                            <li>Hardened client onboarding and workflow processing to prevent partial-state or validation errors.</li>
                            <li>Supported both individual and business client entities across onboarding and reporting pipelines.</li>
                            <li>Fixed subfolder base-path routing and password-recovery links for flexible production hosting.</li>
                            <li>Guarded credit-check flows so unconfigured environments degrade gracefully without blocking operations.</li>
                        </ul>
                    `
                }
            }
        ]
    },
    "project-dementia-care": {
        title: "Dementia Care Application",
        description: "BSc (Hons) dissertation Flutter app backed by Supabase to help people living with dementia track moods, recall memories with Gemini AI, and hear descriptions read aloud.",
        badges: [
            { text: "Flutter" },
            { text: "Dart" },
            { text: "Supabase" },
            { text: "Gemini API" },
            { text: "Text-to-Speech" },
            { text: "BSc Dissertation" }
        ],
        links: [
            { text: "Source code", url: "https://github.com/bretmuchow07/dementia-care-app", icon: "fab fa-github", class: "btn-tactical-primary" }
        ],
        statusNote: "Final-year BSc (Hons) dissertation — unpublished mobile build",
        heroImage: "https://github.com/user-attachments/assets/f52cbd76-cb7e-4eac-925a-9731fc564a55",
        heroIcon: { icon: "fas fa-heartbeat", text: "DementiaCare // Flutter · Supabase · Gemini API" },
        overview: {
            title: "Project overview",
            content: `
                <p class="mb-3">
                    Completed as my final-year BSc (Hons) Computer Systems Engineering dissertation at Midlands State University (Jan–Oct 2025), the <strong>Dementia Care Application</strong> helps individuals living with dementia log daily emotional well-being and preserve personal memories in a calm, accessible mobile interface.
                </p>
                <p class="mb-0">
                    When users upload a photo to their private gallery, the app sends it to the <strong>Google Gemini API</strong> to generate a plain-text contextual description, stores the record in <strong>Supabase</strong>, charts mood patterns with <code>fl_chart</code>, and supports spoken playback via <strong>Text-to-Speech</strong> (<code>flutter_tts</code>).
                </p>
            `
        },
        sections: [
            {
                type: "features-grid",
                title: "Shipped features",
                items: [
                    { icon: "fas fa-chart-line", title: "Mood tracking & charts", desc: "Timestamped daily mood entries visualized with fl_chart trend views." },
                    { icon: "fas fa-images", title: "AI memory gallery", desc: "Private photo gallery paired with Gemini API visual context descriptions." },
                    { icon: "fas fa-volume-up", title: "Text-to-speech playback", desc: "Built-in flutter_tts read-aloud for mood notes and photo descriptions." },
                    { icon: "fas fa-user-shield", title: "Secure auth & storage", desc: "Supabase Auth/Storage combined with flutter_secure_storage on device." }
                ]
            },
            {
                type: "split-list-code",
                left: {
                    title: "Architecture",
                    items: [
                        { icon: "fas fa-mobile-alt", title: "Mobile UI", desc: "Flutter & Dart with Lottie feedback, photo_view zoom, and fl_chart." },
                        { icon: "fas fa-database", title: "Backend", desc: "Supabase PostgreSQL, Auth, and Storage with secure local token storage." },
                        { icon: "fas fa-brain", title: "AI & speech", desc: "flutter_gemini for image descriptions and flutter_tts for audio playback." },
                        { icon: "fas fa-project-diagram", title: "Design", desc: "Wireframed and prototyped in Figma prior to implementation." }
                    ]
                },
                right: {
                    title: "Database tables",
                    code: [
                        { label: "profile", content: "{ id, name, email, dob, country, avatar_url }" },
                        { label: "mood", content: "{ id, category, icon }" },
                        { label: "patient_mood", content: "{ id, user_id, mood_id, description, timestamp }" },
                        { label: "gallery", content: "{ id, user_id, image_url, ai_description, created_at }" }
                    ]
                }
            },
            {
                type: "features-list-cols",
                title: "Future roadmap",
                cols: [
                    ["Dedicated caregiver monitoring dashboard", "Scheduled medication reminder notifications"],
                    ["Multi-language support (Shona / English)"]
                ]
            }
        ]
    },
    "project-personal-blog": {
        title: "Bret's Blog",
        description: "Full-stack Next.js 15 & Cloudflare Workers publishing platform with D1 SQLite storage, Drizzle ORM, and an authenticated MDX admin editor.",
        badges: [
            { text: "Next.js 15" },
            { text: "React 19" },
            { text: "TypeScript" },
            { text: "Cloudflare Workers" },
            { text: "Drizzle ORM" },
            { text: "Cloudflare D1" }
        ],
        links: [
            { text: "Visit blog", url: "https://blog.bretmuchoni.dev", icon: "fas fa-external-link-alt", class: "btn-tactical-primary" },
            { text: "GitHub", url: "https://github.com/bretmuchow07", icon: "fab fa-github", class: "btn-tactical-outline" }
        ],
        heroIcon: { icon: "fas fa-pen-nib", text: "blog.bretmuchoni.dev // Next.js 15 · Cloudflare D1" },
        overview: {
            title: "Architecture & publishing stack",
            content: `
                <p class="mb-3">
                    <strong>blog.bretmuchoni.dev</strong> is the full-stack companion publication to my portfolio—a home for engineering notes, architecture write-ups, side builds, and personal essays.
                </p>
                <p class="mb-0">
                    Built with <strong>Next.js 15 (App Router)</strong>, <strong>React 19</strong>, and <strong>TypeScript</strong>, it runs on the edge via <strong>OpenNext for Cloudflare Workers</strong> backed by a <strong>Cloudflare D1</strong> database managed with <strong>Drizzle ORM</strong> migrations, an authenticated MDX editor, and automated image upload endpoints.
                </p>
            `
        },
        sections: [
            {
                type: "features-grid",
                title: "Engineering highlights",
                items: [
                    { icon: "fas fa-bolt", title: "Edge runtime & D1", desc: "Deployed to Cloudflare Workers via OpenNext with Drizzle ORM migrations on D1." },
                    { icon: "fas fa-edit", title: "MDX admin studio", desc: "Authenticated authoring flow using @mdxeditor/editor and image upload APIs." },
                    { icon: "fas fa-shield-alt", title: "Sanitized rendering", desc: "react-markdown, rehype-sanitize, Shiki code highlighting, and Zod validation." },
                    { icon: "fas fa-rss", title: "Feeds & metadata", desc: "Automatic reading-time calculation, RSS 2.0 feed, and XML sitemap." }
                ]
            }
        ]
    },
    "project-chromashift": {
        title: "ChromaShift",
        description: "A dynamic Flutter Android wallpaper scheduler that adapts your home screen across atmospheric time-of-day periods.",
        badges: [
            { text: "Flutter" },
            { text: "Dart" },
            { text: "Provider" },
            { text: "Android" },
            { text: "v1.0.0" }
        ],
        links: [
            { text: "Releases (APK)", url: "https://github.com/bretmuchow07/chromashift/releases", icon: "fas fa-download", class: "btn-tactical-primary" },
            { text: "Source code", url: "https://github.com/bretmuchow07/chromashift", icon: "fab fa-github", class: "btn-tactical-outline" }
        ],
        heroImage: "assets/chromashift-logo.png",
        heroImageFit: "contain",
        heroIcon: { icon: "fas fa-swatchbook", text: "ChromaShift // Flutter · Android Wallpaper Scheduler" },
        overview: {
            title: "Problem & architecture",
            content: `
                <p class="mb-3">
                    <strong>ChromaShift</strong> is a Flutter Android application built to automatically shift your device wallpaper across atmospheric time-of-day periods (Dawn, Morning, Afternoon, Evening, Night, or custom intervals).
                </p>
                <p class="mb-0">
                    State is coordinated with <strong>Provider</strong> (<code>app_provider.dart</code>) and persisted locally via <code>SharedPreferences</code>, pairing a proportional 24-hour timeline and local Vault gallery with background scheduling services and native Android <code>WallpaperManager</code> calls through a vendored <code>async_wallpaper</code> integration.
                </p>
            `
        },
        sections: [
            {
                type: "highlight-box",
                title: "Native Android & background scheduling",
                icon: "fas fa-clock",
                content: "Supports midnight-crossing time slots (e.g. 21:00 to 05:00), scoped storage permissions across Android 13+ (READ_MEDIA_IMAGES) and legacy Android releases (READ_EXTERNAL_STORAGE), and native WallpaperManager switching via async_wallpaper."
            },
            {
                type: "features-grid",
                title: "Key features",
                items: [
                    { icon: "fas fa-sun", title: "Atmospheric time slots", desc: "Configure Dawn–Night or custom periods including ranges spanning midnight." },
                    { icon: "fas fa-stream", title: "Proportional 24h timeline", desc: "Interactive visual timeline displaying period coverage across the day." },
                    { icon: "fas fa-images", title: "The Vault gallery", desc: "Import wallpapers from device storage and assign multi-wallpaper sets per slot." },
                    { icon: "fas fa-sliders-h", title: "Overrides & persistence", desc: "Manual re-apply checkpoints, light/dark themes, and SharedPreferences state." }
                ]
            },
            {
                type: "split-card",
                left: {
                    title: "Architecture",
                    content: [
                        { icon: "fas fa-mobile-alt", title: "Flutter & Dart", desc: "SDK 3.7+ UI with adaptive light/dark glassmorphic styling." },
                        { icon: "fas fa-layer-group", title: "Provider state", desc: "Centralized schedule, Vault, and preference state in app_provider.dart." },
                        { icon: "fas fa-clock", title: "Scheduler & file services", desc: "background_scheduler.dart and wallpaper_file_service.dart." },
                        { icon: "fab fa-android", title: "Native Android bridge", desc: "Vendored async_wallpaper calling Android WallpaperManager." }
                    ]
                },
                right: {
                    title: "Platform & delivery",
                    content: `
                        <ul class="mb-0 text-secondary-role small d-flex flex-column gap-2">
                            <li>Targets Android API 26+ with version-aware media storage permissions (API 33+ and below).</li>
                            <li>Vendors <code>async_wallpaper</code> and <code>lucide_icons</code> locally for deterministic builds.</li>
                            <li>Ships signed Android APK releases via GitHub Releases alongside full Flutter source.</li>
                        </ul>
                    `
                }
            }
        ]
    },
    "project-shona-wordle": {
        title: "Shona Wordle",
        description: "A live Shona-language adaptation of Wordle built during a wCyber Solutions internship to encourage daily Shona vocabulary practice.",
        badges: [
            { text: "HTML5 / CSS3" },
            { text: "JavaScript" },
            { text: "Bootstrap" },
            { text: "Localization" }
        ],
        links: [
            { text: "Play now", url: "https://shonawordle.co.zw/", icon: "fas fa-play", class: "btn-tactical-primary" }
        ],
        statusNote: "Built during short-term internship at wCyber Solutions — private repository",
        heroIcon: { icon: "fas fa-gamepad", text: "Shona Wordle // shonawordle.co.zw" },
        overview: {
            title: "About the game",
            content: `
                <p class="mb-3">
                    <strong>Shona Wordle</strong> was built during my short-term internship at wCyber Solutions (Feb–May 2022) to bring 5-letter word-guessing gameplay to the Shona-speaking community with 6 attempts and color-coded feedback.
                </p>
                <p class="mb-0">
                    The game validates guesses against a curated 5-letter Shona lexicon, handles duplicate letter scoring accurately, provides a custom on-screen keyboard alongside physical keyboard input, and persists win streaks in browser local storage.
                </p>
            `
        },
        sections: [
            {
                type: "features-grid",
                title: "Key features",
                items: [
                    { icon: "fas fa-calendar-check", title: "Daily puzzles", desc: "A fresh 5-letter Shona word selected each day." },
                    { icon: "fas fa-fire", title: "Streak tracking", desc: "Browser local storage preserves wins and consecutive daily streaks." },
                    { icon: "fas fa-book", title: "Curated Shona lexicon", desc: "Validated Shona dictionary with custom on-screen keyboard feedback." }
                ]
            }
        ]
    }
};
