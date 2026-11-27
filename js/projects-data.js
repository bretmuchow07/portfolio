const projectsData = {
    "project-clipse-video-player": {
        title: "Clipse Video Player",
        description: "A lightweight (<14 kB) HTML5 video player with keyboard shortcuts, accessibility support, and clean SPA teardown.",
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
            title: "Overview",
            content: `
                <p class="mb-0">
                    <strong>Clipse Video Player</strong> is a zero-dependency HTML5 video player built for single-page applications where components mount and unmount frequently. It stays under <strong>14 kB gzipped</strong> while supporting smooth scrubbing, keyboard shortcuts, multi-quality switching, WebVTT subtitles, and accessible controls.
                </p>
            `
        },
        sections: [
            {
                type: "features-grid",
                title: "Highlights",
                items: [
                    { icon: "fas fa-feather-alt", title: "Lightweight", desc: "Under 14 kB gzipped with zero runtime dependencies." },
                    { icon: "fas fa-universal-access", title: "Accessible", desc: "Keyboard shortcuts and ARIA slider controls out of the box." },
                    { icon: "fas fa-recycle", title: "SPA-safe", desc: "player.destroy() clears listeners and timers on unmount." },
                    { icon: "fas fa-code", title: "TypeScript ready", desc: "Includes type definitions plus UMD and ESM builds." }
                ]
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
            { text: "Source code", url: "https://github.com/bretmuchow07/poster-maker", icon: "fab fa-github", class: "btn-tactical-primary" },
            { text: "Live demo", url: "https://poster-maker-iota.vercel.app/", icon: "fas fa-external-link-alt", class: "btn-tactical-outline" }
        ],
        heroImage: "assets/poster-maker-preview.png",
        heroIcon: null,
        overview: {
            title: "Music print studio",
            content: `
                <p class="mb-3">
                    <strong>Pressroom (Poster Maker)</strong> turns any album into a print-ready poster directly in the browser—with no accounts, no tracking, and no watermarks.
                </p>
                <p class="mb-3">
                    Search for an album using the built-in Apple Music / iTunes lookup, or upload cover art and paste a tracklist. Pressroom extracts 5 dominant colors from the artwork, formats the tracklist into columns, and lets you switch between 5 poster layouts or edit elements directly on the canvas with undo/redo.
                </p>
                <p class="mb-0">
                    Everything runs locally in the browser using Next.js 16, React 19, and Fabric.js 7.1, exporting 300 DPI PNG, JPG, PDF, or SVG files sized for ISO A4/A3/A2 or standard frames.
                </p>
            `
        },
        sections: [
            {
                type: "highlight-box",
                title: "Privacy & print quality",
                icon: "fas fa-print",
                content: "All image processing, color extraction, and 300 DPI PDF/SVG export happen locally in the browser. Optional bleed and safe-zone guides help prepare files for print."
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
    "project-dementia-care": {
        title: "Dementia Care Application",
        description: "A mobile tracking app designed to support individuals living with dementia and help preserve personal memories.",
        badges: [
            { text: "Flutter" },
            { text: "Supabase" },
            { text: "Gemini API" },
            { text: "Figma" }
        ],
        links: [
            { text: "View source", url: "https://github.com/bretmuchow07/dementia-care-app", icon: "fab fa-github", class: "btn-tactical-primary" }
        ],
        heroImage: "https://github.com/user-attachments/assets/f52cbd76-cb7e-4eac-925a-9731fc564a55",
        overview: {
            title: "Project overview",
            content: `
                <p class="mb-3">
                    The <strong>Dementia Care Application</strong> helps individuals living with dementia track daily emotional well-being and preserve personal memories. Patients can log moods, store photos in a personal gallery, and manage their profile securely.
                </p>
                <p class="mb-0">
                    To support memory recall, the app integrates the <strong>Gemini API</strong> to generate plain-text descriptions for uploaded photos, helping users revisit visual context.
                </p>
            `
        },
        sections: [
            {
                type: "features-grid",
                title: "Key features",
                items: [
                    { icon: "fas fa-smile-beam", title: "Mood tracking", desc: "Log daily moods with notes and timestamps." },
                    { icon: "fas fa-images", title: "Memory gallery", desc: "Private photo gallery to preserve personal memories." },
                    { icon: "fas fa-comment-alt", title: "Image descriptions", desc: "Gemini API generates context for uploaded photos to aid recall." },
                    { icon: "fas fa-user-shield", title: "Secure profile", desc: "Managed via Supabase Auth to protect patient data." }
                ]
            },
            {
                type: "split-list-code",
                left: {
                    title: "Architecture",
                    items: [
                        { icon: "fas fa-layer-group", title: "Frontend", desc: "Flutter cross-platform mobile interface." },
                        { icon: "fas fa-database", title: "Backend", desc: "Supabase for PostgreSQL, auth, and storage." },
                        { icon: "fas fa-brain", title: "Image context", desc: "Google Gemini API for photo descriptions." },
                        { icon: "fas fa-project-diagram", title: "Design", desc: "Prototyped in Figma." }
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
                title: "Planned additions",
                cols: [
                    ["Caregiver monitoring dashboard", "Mood trend visualizations", "Text-to-speech for image descriptions"],
                    ["Medication reminder notifications", "Multi-language support (Shona / English)"]
                ]
            }
        ]
    },
    "project-shona-wordle": {
        title: "Shona Wordle",
        description: "A Shona-language adaptation of Wordle built to encourage daily vocabulary practice.",
        badges: [
            { text: "HTML / CSS / JS" },
            { text: "Bootstrap" },
            { text: "Game design" }
        ],
        links: [
            { text: "Play now", url: "https://shonawordle.co.zw/", icon: "fas fa-play", class: "btn-tactical-primary" },
            { text: "View source", url: "#", icon: "fab fa-github", class: "btn-tactical-outline" }
        ],
        heroIcon: { icon: "fas fa-gamepad", text: "Shona Wordle" },
        overview: {
            title: "About the game",
            content: `
                <p class="mb-3">
                    <strong>Shona Wordle</strong> brings 5-letter word-guessing gameplay to the Shona-speaking community, giving players 6 tries with color-coded feedback.
                </p>
                <p class="mb-0">
                    Beyond a daily puzzle, it helps preserve vocabulary and introduces players to words they may not use every day.
                </p>
            `
        },
        sections: [
            {
                type: "features-grid",
                title: "Key features",
                items: [
                    { icon: "fas fa-calendar-check", title: "Daily puzzles", desc: "A new Shona word each day." },
                    { icon: "fas fa-fire", title: "Streak tracking", desc: "Local storage saves wins and consecutive streaks." },
                    { icon: "fas fa-book", title: "Curated dictionary", desc: "Validated Shona lexicon with custom keyboard input." }
                ]
            }
        ]
    },
    "project-colt-training": {
        title: "CoLT Training Platform",
        description: "A web-based training and certification system for corporate teams.",
        badges: [
            { text: "ASP.NET" },
            { text: "C#" },
            { text: "SQL Server" }
        ],
        links: [
            { text: "Internal project", url: "#", icon: "fas fa-lock", class: "btn-tactical-outline" }
        ],
        heroIcon: { icon: "fas fa-building", text: "Enterprise training platform" },
        overview: {
            title: "Overview",
            content: `
                <p class="mb-3">
                    The <strong>CoLT Training Platform</strong> helps organizations manage corporate training programs, allowing administrators to publish courses, track employee progress, and issue completion certificates.
                </p>
                <p class="mb-0">
                    Built with ASP.NET Core, C#, and SQL Server for structured data management and role-based access.
                </p>
            `
        },
        sections: [
            {
                type: "grid-cards",
                title: "Technologies",
                items: [
                    { title: "ASP.NET Core", subtitle: "Backend framework" },
                    { title: "C#", subtitle: "Application logic" },
                    { title: "SQL Server", subtitle: "Relational storage" }
                ]
            }
        ]
    },
    "project-personal-blog": {
        title: "Bret's Blog",
        description: "A personal corner of the web for side projects, experiments, and notes on software.",
        badges: [
            { text: "Writing" },
            { text: "Experiments" },
            { text: "Side projects" }
        ],
        links: [
            { text: "Visit blog", url: "https://blog.bretmuchoni.dev", icon: "fas fa-external-link-alt", class: "btn-tactical-primary" },
            { text: "GitHub", url: "https://github.com/bretmuchow07", icon: "fab fa-github", class: "btn-tactical-outline" }
        ],
        heroIcon: { icon: "fas fa-pen-nib", text: "blog.bretmuchoni.dev" },
        overview: {
            title: "About this space",
            content: `
                <p class="mb-3">
                    <strong>blog.bretmuchoni.dev</strong> is where I write about side projects, debugging notes, creative experiments, and ideas worth sharing.
                </p>
                <p class="mb-0">
                    Read more at <a href="https://blog.bretmuchoni.dev" target="_blank" rel="noopener" class="fw-medium">blog.bretmuchoni.dev</a>.
                </p>
            `
        },
        sections: [
            {
                type: "features-grid",
                title: "Topics",
                items: [
                    { icon: "fas fa-gamepad", title: "Side builds", desc: "Prototypes, utilities, and small tools." },
                    { icon: "fas fa-flask", title: "Experiments", desc: "Coding sessions, bug hunts, and explorations." },
                    { icon: "fas fa-lightbulb", title: "Notes", desc: "Perspectives on software and development workflows." }
                ]
            }
        ]
    }
};
