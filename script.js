// Data for the portfolio to avoid GitHub API rate limits and ensure it always loads fast

const openSourceContributions = [
    {
        name: "apache / arrow-rs",
        description: "Official Rust implementation of Apache Arrow. Contributed 10+ merged PRs (including arrow-rs-object-store).",
        url: "https://github.com/apache/arrow-rs",
        language: "Rust",
        stars: "3.3k+"
    },
    {
        name: "versotile-org / verso",
        description: "A web browser built in Rust leveraging the Servo engine.",
        url: "https://github.com/versotile-org/verso",
        language: "Rust",
        stars: "5.4k+"
    },
    {
        name: "modelcontextprotocol / rust-sdk",
        description: "The official Rust SDK for the Model Context Protocol.",
        url: "https://github.com/modelcontextprotocol/rust-sdk",
        language: "Rust",
        stars: "3.1k+"
    },
    {
        name: "rust-lang / flate2-rs",
        description: "DEFLATE, gzip, and zlib bindings for the Rust standard library.",
        url: "https://github.com/rust-lang/flate2-rs",
        language: "Rust",
        stars: "1.0k+"
    },
    {
        name: "lakekeeper / lakekeeper",
        description: "Secure, fast, and easy to use Apache Iceberg REST Catalog written in Rust.",
        url: "https://github.com/lakekeeper/lakekeeper",
        language: "Rust",
        stars: "1.2k+"
    },
    {
        name: "openobserve / openobserve",
        description: "🚀 10x easier, 🚀 140x lower storage cost, 🚀 high performance, 🚀 petabyte scale - Elasticsearch/Splunk/Datadog alternative. Contributed heavily to Incident Management, Service Graph, and RCA capabilities.",
        url: "https://github.com/openobserve/openobserve",
        language: "Rust",
        stars: "18.1k+"
    }
];

const personalProjects = [
    {
        name: "slack-rs",
        description: "Slack Developer Kit for Rust. A comprehensive wrapper around the Slack Web API.",
        url: "https://github.com/ByteBaker/slack-rs",
        language: "Rust",
        stars: "1"
    },
    {
        name: "runlike-rs",
        description: "Given an existing docker container, prints the command line necessary to run a copy of it. (Rust port).",
        url: "https://github.com/ByteBaker/runlike-rs",
        language: "Rust",
        stars: "4"
    },
    {
        name: "randomtimestamp",
        description: "Python module to easily generate random, realistic timestamps for mock data and testing.",
        url: "https://github.com/ByteBaker/randomtimestamp",
        language: "Python",
        stars: "6"
    },
    {
        name: "ChatLlama",
        description: "Like ChatGPT, but uses Llama3. A local frontend and backend for inferencing Llama models.",
        url: "https://github.com/ByteBaker/ChatLlama",
        language: "Python",
        stars: "1"
    },
    {
        name: "indian-names",
        description: "Python module to generate random names of Indian origin for localized testing datasets.",
        url: "https://github.com/ByteBaker/indian-names",
        language: "Python",
        stars: "3"
    }
];

const skills = [
    { name: "Rust", logo: "https://cdn.simpleicons.org/rust/white" },
    { name: "Python", logo: "https://cdn.simpleicons.org/python/white" },
    { name: "C", logo: "https://cdn.simpleicons.org/c/white" },
    { name: "PostgreSQL", logo: "https://cdn.simpleicons.org/postgresql/white" },
    { name: "MySQL", logo: "https://cdn.simpleicons.org/mysql/white" },
    { name: "Linux", logo: "https://cdn.simpleicons.org/linux/white" },
    { name: "Shell Scripting", logo: "https://cdn.simpleicons.org/gnubash/white" },
    { name: "Docker", logo: "https://cdn.simpleicons.org/docker/white" },
    { name: "Git", logo: "https://cdn.simpleicons.org/git/white" },
    { name: "Apache Arrow", logo: "https://cdn.simpleicons.org/apache/white" },
    { name: "OpenObserve", logo: null },
    { name: "MCP", logo: null },
    { name: "AI / LLMs", logo: null }
];

function formatStars(count) {
    if (count >= 1000) {
        return (count / 1000).toFixed(1) + 'k';
    }
    return count.toString();
}

function createCardHTML(project) {
    const langClass = project.language ? `lang-${project.language}` : '';
    // Extract owner/repo from URL
    const repoMatch = project.url.match(/github\.com\/([^\/]+\/[^\/]+)/);
    const repoName = repoMatch ? repoMatch[1] : '';

    return `
        <a href="${project.url}" target="_blank" rel="noopener noreferrer" class="card reveal pointer-glow">
            <h3>
                <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
                ${project.name}
            </h3>
            <p>${project.description}</p>
            <div class="card-meta">
                ${project.language ? `
                <div class="meta-item">
                    <span class="lang-dot ${langClass}"></span>
                    <span>${project.language}</span>
                </div>` : ''}
                <div class="meta-item star-container" data-repo="${repoName}" data-fallback="${project.stars}">
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    <span class="star-count">${project.stars}</span>
                </div>
            </div>
        </a>
    `;
}

// Render the grids
document.addEventListener('DOMContentLoaded', () => {
    const contributionsGrid = document.getElementById('contributions-grid');
    const projectsGrid = document.getElementById('projects-grid');
    const skillsGrid = document.getElementById('skills-grid');

    contributionsGrid.innerHTML = openSourceContributions.map(createCardHTML).join('');
    projectsGrid.innerHTML = personalProjects.map(createCardHTML).join('');

    // Build 3D Arsenal Scene
    let arsenalHTML = '<div class="arsenal-scene" id="arsenal-scene">';

    // Curated scattered layout for 14 items (x: vw, y: vh, z: px)
    const layout = [
        { x: -25, y: -20, z: 0 }, { x: 20, y: -25, z: 100 }, { x: -30, y: 10, z: 50 },
        { x: 30, y: 15, z: -100 }, { x: 0, y: -30, z: 0 }, { x: -15, y: 25, z: -80 },
        { x: 10, y: 0, z: 150 }, { x: -5, y: 15, z: 80 }, { x: 25, y: 25, z: -20 },
        { x: -20, y: -5, z: 120 }, { x: 15, y: 15, z: 40 }, { x: -10, y: -15, z: -120 },
        { x: 5, y: -20, z: 60 }, { x: 0, y: 25, z: 20 }
    ];

    skills.forEach((skill, index) => {
        const p = layout[index] || { x: 0, y: 0, z: 0 };

        const content = skill.logo
            ? `<img src="${skill.logo}" alt="${skill.name}" title="${skill.name}" />`
            : `<div class="fallback-text">${skill.name}</div>`;

        arsenalHTML += `
            <div class="arsenal-positioner" style="transform: translate(-50%, -50%) translate3d(${p.x}vw, ${p.y}vh, ${p.z}px);">
                <div class="arsenal-item" style="animation-delay: ${index * 0.3}s">
                    ${content}
                </div>
            </div>
        `;
    });
    arsenalHTML += '</div>';
    skillsGrid.innerHTML = arsenalHTML;

    // Setup 3D Mouse Parallax
    setup3DArsenal();

    // Setup Intersection Observer for scroll animations
    setupScrollAnimations();

    // Setup Hover Glow
    setupHoverGlow();

    // Setup Side Navigation
    setupSideNav();

    // Fetch real-time stars
    fetchRealtimeStars();
});

async function fetchRealtimeStars() {
    const starContainers = document.querySelectorAll('.star-container');

    for (const container of starContainers) {
        const repo = container.getAttribute('data-repo');
        const span = container.querySelector('.star-count');
        const fallback = container.getAttribute('data-fallback');

        if (!repo) continue;

        try {
            const response = await fetch(`https://api.github.com/repos/${repo}`);
            if (response.ok) {
                const data = await response.json();
                span.textContent = formatStars(data.stargazers_count);
            } else {
                console.warn(`GitHub API returned ${response.status} for ${repo}. Falling back to default.`);
            }
        } catch (error) {
            console.error(`Error fetching stars for ${repo}:`, error);
        }
    }
}

function setupSideNav() {
    const upBtn = document.getElementById('nav-up');
    const downBtn = document.getElementById('nav-down');

    // The snap points are: hero, #contributions, #projects, #skills (Arsenal is last)
    const sections = [
        document.querySelector('.hero'),
        document.getElementById('contributions'),
        document.getElementById('projects'),
        document.getElementById('skills')
    ];

    let currentSectionIndex = 0;

    // Helper to snap to section
    const scrollToSection = (index) => {
        if (index >= 0 && index < sections.length) {
            sections[index].scrollIntoView({ behavior: 'smooth' });
            currentSectionIndex = index;
            updateBtnStates();
        }
    };

    const updateBtnStates = () => {
        upBtn.disabled = currentSectionIndex === 0;
        downBtn.disabled = currentSectionIndex === sections.length - 1;
    };

    // Keep track of which section is currently in view during natural scroll
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
                const index = sections.indexOf(entry.target);
                if (index !== -1) {
                    currentSectionIndex = index;
                    updateBtnStates();
                }
            }
        });
    }, { threshold: 0.6 });

    sections.forEach(section => scrollObserver.observe(section));

    // Button click handlers
    upBtn.addEventListener('click', () => scrollToSection(currentSectionIndex - 1));
    downBtn.addEventListener('click', () => scrollToSection(currentSectionIndex + 1));

    // Initial state
    updateBtnStates();
}

function setupScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach((element) => {
        observer.observe(element);
    });
}

function setupHoverGlow() {
    document.addEventListener('mousemove', (e) => {
        const cards = document.querySelectorAll('.pointer-glow');
        for (const card of cards) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        }
    });
}

function setup3DArsenal() {
    const section = document.getElementById('skills');
    const scene = document.getElementById('arsenal-scene');
    if (!section || !scene) return;

    section.addEventListener('mousemove', (e) => {
        const rect = section.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        // Calculate mouse position relative to center (-1 to 1)
        const mouseX = (e.clientX - centerX) / (rect.width / 2);
        const mouseY = (e.clientY - centerY) / (rect.height / 2);

        // Apple-style subtle tilt (max 15 degrees)
        const rotateX = mouseY * -15;
        const rotateY = mouseX * 15;

        // Apply smooth transform to the entire scene
        scene.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    section.addEventListener('mouseleave', () => {
        // Reset to flat when mouse leaves
        scene.style.transform = `rotateX(0deg) rotateY(0deg)`;
    });
}
