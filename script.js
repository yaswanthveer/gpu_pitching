/**
 * GPU PITCH MEETING - The Complete Knowledge System
 * Apple AI-Inspired Dynamic Engine
 */

const gpuPitchData = {
    // 60 Advanced Applications
    applications: [
        // 🧠 HUMAN & MIND
        { id: 1, category: 'Human & Mind', name: 'AI Psychology Labs', chips: 'A40/L4, RTX 4090', cost: '₹6–10L', team: 4, note: 'Needs psychology datasets + ethics compliance.' },
        { id: 2, category: 'Human & Mind', name: 'Emotion Intelligence Systems', chips: 'Jetson Orin, L4', cost: '₹10–15L', team: 5, note: 'Camera + mic + real-time inference.' },
        { id: 3, category: 'Human & Mind', name: 'Memory Reconstruction AI', chips: 'RTX 4090, TPU cloud', cost: '₹12–18L', team: 5, note: 'Heavy generative models.' },
        { id: 4, category: 'Human & Mind', name: 'Digital Human Behavior Simulation', chips: 'Multi-GPU (L4/A10)', cost: '₹15–22L', team: 5, note: 'Needs large behavior datasets.' },
        { id: 5, category: 'Human & Mind', name: 'AI Personality Modeling', chips: 'RTX 3060', cost: '₹5–8L', team: 3, note: 'NLP + psychometrics.' },
        { id: 6, category: 'Human & Mind', name: 'AI Mental Health Engine', chips: 'Edge + central GPU', cost: '₹7–12L', team: 4, note: 'Privacy critical.' },
        { id: 7, category: 'Human & Mind', name: 'Emotion-Based User Analytics', chips: 'T4/L4 GPU', cost: '₹6–9L', team: 4, note: 'Ad-tech & UX analytics.' },
        { id: 8, category: 'Human & Mind', name: 'Human Decision Prediction', chips: 'RTX 3060', cost: '₹8–12L', team: 4, note: 'Data science heavy.' },

        // 🧬 HEALTH & MEDICINE
        { id: 9, category: 'Health & Medicine', name: 'Patient Digital Twins', chips: 'A10/L4 GPU', cost: '₹15–25L', team: 6, note: 'Regulatory clearance needed.' },
        { id: 10, category: 'Health & Medicine', name: 'Disease Outbreak Simulation', chips: 'GPU cluster', cost: '₹12–20L', team: 5, note: 'GIS + mobility data.' },
        { id: 11, category: 'Health & Medicine', name: 'Brain Signal Processing AI', chips: 'Jetson Orin', cost: '₹8–12L', team: 4, note: 'EEG device integration.' },
        { id: 12, category: 'Health & Medicine', name: 'Injury Prediction Systems', chips: 'Edge GPU + cloud', cost: '₹8–12L', team: 4, note: 'Wearables + vision.' },
        { id: 13, category: 'Health & Medicine', name: 'AI Drug Discovery', chips: 'Multi-GPU (A100)', cost: '₹25–50L', team: 6, note: 'Compute + domain expertise.' },
        { id: 14, category: 'Health & Medicine', name: 'Medical Image Intelligence', chips: 'L4/T4 GPU', cost: '₹8–12L', team: 4, note: 'PACS integration.' },
        { id: 15, category: 'Health & Medicine', name: 'AI Clinical Decision', chips: 'GPU server', cost: '₹12–18L', team: 5, note: 'Explainability needed.' },
        { id: 16, category: 'Health & Medicine', name: 'Virtual Surgery Simulators', chips: 'RTX 4070, VR-ready', cost: '₹20–35L', team: 6, note: 'Physics + VR dev.' },

        // 🏙️ SMART CITIES
        { id: 17, category: 'Smart Cities', name: 'City Digital Twins', chips: 'Multi-GPU cluster', cost: '₹30–50L', team: 8, note: 'GIS + IoT feeds.' },
        { id: 18, category: 'Smart Cities', name: 'Traffic Intelligence', chips: 'Jetson Orin', cost: '₹20–30L', team: 6, note: 'CV at the edge.' },
        { id: 19, category: 'Smart Cities', name: 'Crime Prediction', chips: 'GPU + big-data', cost: '₹15–25L', team: 6, note: 'Bias management.' },
        { id: 20, category: 'Smart Cities', name: 'Smart Surveillance', chips: 'Orin Nano / Coral', cost: '₹12–20L', team: 5, note: 'Storage + alerts.' },
        { id: 21, category: 'Smart Cities', name: 'AI Judiciary Assistant', chips: 'GPU + LLM server', cost: '₹10–15L', team: 4, note: 'Document AI.' },
        { id: 22, category: 'Smart Cities', name: 'Disaster Prediction', chips: 'GPU cluster', cost: '₹12–20L', team: 5, note: 'Weather + satellite.' },
        { id: 23, category: 'Smart Cities', name: 'Public Safety Engines', chips: 'Edge + central GPU', cost: '₹12–18L', team: 5, note: 'Event detection.' },
        { id: 24, category: 'Smart Cities', name: 'Urban Resource Optimization', chips: 'RTX 3050', cost: '₹8–12L', team: 4, note: 'IoT analytics.' },

        // 🚀 SPACE & DEFENCE
        { id: 25, category: 'Space & Defence', name: 'Drone Swarm Intelligence', chips: 'Jetson Orin NX', cost: '₹25–40L', team: 6, note: 'Networking + control.' },
        { id: 26, category: 'Space & Defence', name: 'War Simulation Engines', chips: 'Multi-GPU HPC', cost: '₹50L+', team: 10, note: 'Restricted clients.' },
        { id: 27, category: 'Space & Defence', name: 'Space Debris Tracking', chips: 'L4 cloud', cost: '₹12–18L', team: 4, note: 'Astro-vision.' },
        { id: 28, category: 'Space & Defence', name: 'Autonomous Weapons Modeling', chips: 'High-compute GPU', cost: '₹50L+', team: 8, note: 'Defense only.' },
        { id: 29, category: 'Space & Defence', name: 'Satellite Intelligence', chips: 'RTX 3060', cost: '₹12–18L', team: 4, note: 'Remote sensing.' },
        { id: 30, category: 'Space & Defence', name: 'Mission Simulation', chips: 'GPU + CPU sim', cost: '₹20–35L', team: 5, note: 'Physics engines.' },

        // ⚽ SPORTS
        { id: 31, category: 'Sports', name: 'Athlete Digital Twins', chips: 'RTX 3060', cost: '₹10–15L', team: 4, note: 'Vision + biomechanics.' },
        { id: 32, category: 'Sports', name: 'Injury Forecast', chips: 'Orin Nano', cost: '₹8–12L', team: 4, note: 'Wearable data.' },
        { id: 33, category: 'Sports', name: 'Performance Optimization', chips: 'RTX 3050', cost: '₹6–10L', team: 3, note: 'Training data.' },
        { id: 34, category: 'Sports', name: 'Talent Intelligence', chips: 'RTX 3060', cost: '₹5–8L', team: 3, note: 'Scouting analytics.' },
        { id: 35, category: 'Sports', name: 'Biomechanics Simulation', chips: 'RTX 4070', cost: '₹12–18L', team: 4, note: 'Motion capture.' },

        // 📱 CONSUMER
        { id: 36, category: 'Consumer', name: 'Personal AI Servers', chips: 'RTX 3060/4060', cost: '₹12–18L', team: 4, note: 'Privacy product.' },
        { id: 37, category: 'Consumer', name: 'Life-Logging AI', chips: 'Orin Nano', cost: '₹8–12L', team: 4, note: 'Personal history.' },
        { id: 38, category: 'Consumer', name: 'AI Parenting', chips: 'Orin Nano', cost: '₹6–10L', team: 3, note: 'Child development.' },
        { id: 39, category: 'Consumer', name: 'Emotion-Aware Assistants', chips: 'RTX 3050', cost: '₹8–12L', team: 4, note: 'Empathetic AI.' },
        { id: 40, category: 'Consumer', name: 'Dating Analytics', chips: 'L4 cloud', cost: '₹12–18L', team: 5, note: 'Behavior patterns.' },

        // 🏭 INDUSTRY & BUSINESS
        { id: 41, category: 'Industry', name: 'Smart Factory', chips: 'Orin Nano', cost: '₹15–20L', team: 5, note: 'Machine vision.' },
        { id: 42, category: 'Industry', name: 'Predictive Maintenance', chips: 'RTX 3050', cost: '₹8–12L', team: 4, note: 'Sensor fusion.' },
        { id: 43, category: 'Industry', name: 'Market Simulation', chips: 'Cloud GPU', cost: '₹12–20L', team: 4, note: 'Stock behavior.' },
        { id: 44, category: 'Industry', name: 'Customer Intelligence', chips: 'RTX 3060', cost: '₹8–12L', team: 4, note: 'Buyer psychology.' },
        { id: 45, category: 'Industry', name: 'Risk Engines', chips: 'RTX 3050', cost: '₹8–12L', team: 4, note: 'Operational risk.' },
        { id: 46, category: 'Industry', name: 'AI Content Factories', chips: '2x RTX 3060', cost: '₹10–15L', team: 3, note: 'Mass generation.' },
        { id: 47, category: 'Industry', name: 'Game AI Simulators', chips: 'RTX 3060', cost: '₹10–15L', team: 4, note: 'NPC behavior.' },
        { id: 48, category: 'Industry', name: 'Virtual Worlds', chips: 'RTX 4070', cost: '₹25–40L', team: 6, note: 'High-VRAM needs.' },
        { id: 49, category: 'Industry', name: 'Real-time Rendering', chips: 'RTX 3070', cost: '₹12–18L', team: 4, note: 'Live graphics.' },
        { id: 50, category: 'Industry', name: 'AI Animation', chips: 'RTX 3060', cost: '₹10–15L', team: 4, note: 'Character rigging.' },

        // 🧪 EXTREME / FUTURE
        { id: 51, category: 'Extreme', name: 'Dream Analysis AI', chips: 'RTX 3060 + EEG', cost: '₹8–12L', team: 4, note: 'Pattern detection.' },
        { id: 52, category: 'Extreme', name: 'Consciousness Simulation', chips: 'Multi-GPU Cloud', cost: '₹40L+', team: 8, note: 'Research heavy.' },
        { id: 53, category: 'Extreme', name: 'Machine Empathy Systems', chips: 'L4 cloud', cost: '₹12–18L', team: 5, note: 'NLP + Emotion.' },
        { id: 54, category: 'Extreme', name: 'Memory Augmentation', chips: 'Orin Nano', cost: '₹10–15L', team: 4, note: 'Cognitive aid.' },
        { id: 55, category: 'Extreme', name: 'Personality Cloning', chips: 'RTX 3060', cost: '₹12–18L', team: 4, note: 'Generative modeling.' },
        { id: 56, category: 'Extreme', name: 'AI Lie Detection', chips: 'RTX 3060', cost: '₹7–10L', team: 4, note: 'Behavioral analysis.' },
        { id: 57, category: 'Extreme', name: 'Voice Crime Detection', chips: 'RTX 3050', cost: '₹6–8L', team: 4, note: 'Audio forensics.' },
        { id: 58, category: 'Extreme', name: 'Cyber Threat Simulation', chips: 'Cloud ML', cost: '₹12–18L', team: 5, note: 'Attack modeling.' },
        { id: 59, category: 'Extreme', name: 'Behavioral Biometrics', chips: 'Orin Nano', cost: '₹6–9L', team: 4, note: 'Identity verification.' },
        { id: 60, category: 'Extreme', name: 'Identity Intelligence', chips: 'RTX 3050', cost: '₹8–12L', team: 4, note: 'ID protection.' }
    ],

    projects: [
        {
            name: "AIRAWAT (PSAI)",
            org: "C-DAC / Govt of India",
            cost: "₹14,903 Cr (Total Ecosystem)",
            chips: "NVIDIA A100 Cluster (80GB)",
            importance: "The backbone of India's AI sovereignty. Ranked #75 globally, it provides 13,170 teraflops of RCO (Real-world Compute Output).",
            details: "Extraordinary Scale: 614 nodes, 4,912 GPUs. It's not just a supercomputer; it's a multi-tenant AI-as-a-Service platform for Indian startups and academia. ROI is measured in national IP creation rather than direct cash flow.",
            impact: "Enables weather forecasting, drug discovery, and vernacular LLM training at a scale previously impossible in India."
        },
        {
            name: "CoreWeave Expansion",
            org: "Global / NVIDIA Backed",
            cost: "₹1,59,360 Cr ($19B Valuation)",
            chips: "45,000+ H100/A100 GPUs",
            importance: "The ultimate validation of the GPU-as-a-Service (GPUaaS) model.",
            details: "Extraordinary Economics: CoreWeave pivoted from Ethereum mining to AI infrastructure. They now secure multi-billion dollar debt financing backed solely by their GPU assets. This is the 'GPU-as-Collateral' pioneer.",
            impact: "Proves that specialized cloud providers can out-compete hyperscalers (AWS/Azure) by being 'GPU-native'."
        },
        {
            name: "Golden Mile Vijayawada",
            org: "AP State Smart City",
            cost: "₹7.83 Cr (Pilot Phase)",
            chips: "NVIDIA Jetson TX2 / Orin Edge",
            importance: "India's first 'Smart Street' with real-time AI governance.",
            details: "Extraordinary Integration: 3km stretch with 50+ AI sensors. It handles automated traffic violation detection, smart lighting (saving 40% energy), and public Wi-Fi analytics simultaneously on the edge.",
            impact: "Reduces emergency response time by 25% through automated incident detection."
        },
        {
            name: "Nashik Wildlife AI",
            org: "Maharashtra Forest Dept",
            cost: "₹5L - ₹50L (Scalable)",
            chips: "Jetson Nano / AI-on-Camera",
            importance: "Real-time leopard and tiger tracking to prevent human-animal conflict.",
            details: "Extraordinary Deployment: Solar-powered AI cameras in deep forests. The GPU runs inference on-device to filter 99% of 'empty' motion, only transmitting alerts when a predator is spotted via low-bandwidth LoRaWAN.",
            impact: "Zero human casualties in pilot zones since deployment. 98% accuracy in species identification."
        },
        {
            name: "iWatchRoad",
            org: "Municipal Corporations",
            cost: "₹10L - ₹40L per city",
            chips: "RTX 3060 (Mobile) / Edge GPU",
            importance: "Automated pothole and road health monitoring.",
            details: "Extraordinary Efficiency: Mounted on garbage trucks or city buses. As the vehicle moves, the GPU processes 60fps video to map every pothole with GPS coordinates and depth estimation in real-time.",
            impact: "Reduces road survey costs by 90% and enables 'predictive patching' before monsoon damage escalates."
        },
        {
            name: "Qure.ai Radiology",
            org: "Healthcare / Global",
            cost: "₹1L - ₹20L/yr (SaaS)",
            chips: "NVIDIA L4 / T4 (Cloud/On-prem)",
            importance: "Automated X-ray and CT scan interpretation.",
            details: "Extraordinary Depth: Trained on 10M+ scans. In rural India, where radiologists are scarce, this GPU-powered system provides a 'pre-read' in 30 seconds, flagging critical cases (like brain bleeds) for immediate attention.",
            impact: "Screened 5M+ patients globally. Reduces time-to-treatment for TB and Stroke by 50%."
        },
        {
            name: "NIRAMAI Thermalytix",
            org: "Healthcare Startup",
            cost: "₹3L - ₹15L (Device + Cloud)",
            chips: "NVIDIA GPU (Cloud Inference)",
            importance: "Non-invasive, privacy-conscious breast cancer screening.",
            details: "Extraordinary Innovation: Uses high-resolution thermal imaging instead of X-rays. GPU algorithms detect minute temperature variations (0.05°C) that indicate early-stage malignancy without physical contact.",
            impact: "Enables mass screening in rural areas where mammography is too expensive or culturally sensitive."
        },
        {
            name: "Uncanny Vision",
            org: "Industry / Logistics",
            cost: "₹10L - ₹1Cr+ (Enterprise)",
            chips: "NVIDIA Jetson / Edge AI",
            importance: "High-speed ANPR and warehouse automation.",
            details: "Extraordinary Speed: Processes vehicle plates at 150km/h with 99.5% accuracy. In warehouses, it tracks thousands of boxes simultaneously to prevent pilferage and optimize sorting.",
            impact: "Acquired by Eagle Eye Networks (Global Leader). Proves Indian 'Layer 4' IP is world-class."
        },
        {
            name: "Smart CCTV (Safe City)",
            org: "Delhi/Mumbai/Lucknow",
            cost: "₹5 - ₹200 Cr (City Scale)",
            chips: "NVIDIA Orin NX / GPU Servers",
            importance: "Massive-scale public safety and crowd management.",
            details: "Extraordinary Scale: 10,000+ cameras integrated into a single Command & Control Center (ICCC). GPU clusters perform facial recognition, 'abandoned object' detection, and crowd density heatmapping.",
            impact: "Directly responsible for 30% reduction in street crime in monitored zones."
        },
        {
            name: "Defence AI (75 Items)",
            org: "Ministry of Defence",
            cost: "₹100 - ₹1000+ Cr",
            chips: "Ruggedized GPU HPC",
            importance: "Autonomous surveillance and target acquisition.",
            details: "Extraordinary Autonomy: Includes AI-powered landmines, autonomous underwater vehicles (AUVs), and satellite image analyzers that detect troop movements automatically.",
            importance: "Strategic Autonomy: India is now building its own 'AI-Def' stack to reduce reliance on foreign military tech.",
            impact: "Secures borders with 'Always-on' AI that never sleeps or gets fatigued."
        },
        {
            name: "Agriculture Pilots",
            org: "Telangana / Karnataka",
            cost: "₹10L - ₹20 Cr",
            chips: "Edge + Cloud (L4)",
            importance: "Precision farming and crop health monitoring.",
            details: "Extraordinary Precision: Drone-based multispectral imaging processed on GPUs to identify pest attacks at the 'single plant' level. Enables targeted pesticide spraying, reducing chemical use by 60%.",
            impact: "Increases farmer yield by 20% while significantly reducing input costs."
        }
    ],

    marketAnalysis: [
        {
            title: "The $395B GPU Gold Rush",
            metric: "₹32.8 Lakh Cr",
            desc: "The projected global GPU market by 2030. India's share is expected to be the fastest-growing due to 'Layer 4' dominance.",
            extraordinary: "Extraordinary Growth: We are moving from a 'Compute Scarcity' era to a 'Compute Abundance' era. GPUs are the new oil, and India is the largest refinery for applied AI."
        },
        {
            title: "GPUaaS Unit Economics",
            metric: "₹150 - ₹280 /hr",
            desc: "The revenue generated per high-end GPU hour in the Indian market.",
            extraordinary: "Extraordinary ROI: A single H100 GPU (costing ₹35L) can generate ₹2Cr+ in revenue over its 3-year lifecycle if utilization is optimized at 70%."
        },
        {
            title: "Sovereign AI Investment",
            metric: "₹10,372 Cr",
            desc: "The IndiaAI Mission budget allocated for compute infrastructure and startup support.",
            extraordinary: "Extraordinary Support: The Govt is subsidizing GPU access for startups, creating a 'Risk-Free' environment for Layer 4 innovation."
        }
    ],

    verticals: [
        {
            name: "Healthcare AI",
            opportunity: "₹45,000 Cr",
            chips: "L4 / T4 / A10",
            desc: "Automated diagnostics, drug discovery, and patient monitoring.",
            extraordinary: "Extraordinary Impact: Moving from 'Reactive' to 'Predictive' medicine. GPUs enable real-time genomic sequencing for ₹5,000 instead of ₹50,000."
        },
        {
            name: "Smart Governance",
            opportunity: "₹1.2 Lakh Cr",
            chips: "Jetson Orin / Edge",
            desc: "Traffic, safety, and resource management across 100+ cities.",
            extraordinary: "Extraordinary Efficiency: AI-driven tax collection and leak detection can increase municipal revenue by 40% without raising taxes."
        },
        {
            name: "Industrial 4.0",
            opportunity: "₹85,000 Cr",
            chips: "Orin Nano / RTX 4000",
            desc: "Predictive maintenance and automated quality control.",
            extraordinary: "Extraordinary Precision: Zero-defect manufacturing. GPUs detect micro-fractures in turbine blades that are invisible to the human eye."
        }
    ],

    indiaEdge: [
        {
            title: "The 'Layer 4' Monopoly",
            desc: "India owns the application layer. While the West builds the chips, India builds the outcomes.",
            extraordinary: "Extraordinary Advantage: India has the world's largest pool of domain experts in healthcare, agriculture, and logistics. When you combine this with GPU compute, you get 'Outcome-as-a-Service' that no one else can replicate."
        },
        {
            title: "Cost Amortization Mastery",
            desc: "Indian engineers are the world leaders in 'Frugal Innovation' (Jugaad) applied to high-tech.",
            extraordinary: "Extraordinary Efficiency: We can run a Smart City AI pilot for ₹7L that would cost $1M in San Francisco. Our ability to squeeze every teraflop out of a mid-range GPU is our secret weapon."
        },
        {
            title: "The Vernacular Data Moat",
            desc: "1.4 Billion people, 22 official languages, thousands of dialects.",
            extraordinary: "Extraordinary Data: India has the most diverse human dataset on the planet. Training GPUs on this data creates a moat that global hyperscalers cannot cross without local partnerships."
        }
    ],

    rules: [
        { title: "GPUs are capital assets", desc: "Not hardware. Cash-generating units." },
        { title: "Value is extracted, not invented", desc: "Layer 4 > Layer 1 or 2" },
        { title: "Edge beats cloud in India", desc: "Cost amortization > compute rental" },
        { title: "Outcomes sell, not models", desc: "Hospitals buy throughput, not AI" },
        { title: "Vertical depth > horizontal spread", desc: "Own one industry completely" },
        { title: "Hardware + SaaS > SaaS-only", desc: "Asset-backed growth" }
    ]
};

/**
 * Initialization
 */
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    renderApplications();
    renderProjects();
    renderMarketAnalysis();
    renderVerticals();
    renderIndiaEdge();
    renderRules();
    initCharts();
    initAdvancedCharts(); // New advanced visualizations
    initScrollAnimations();
    initCardGlowEffects();
});

/**
 * Navigation Logic
 */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Scroll progress bar
        const scrollProgress = document.getElementById('scroll-progress');
        const scrollTotal = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (window.scrollY / scrollTotal) * 100;
        if (scrollProgress) scrollProgress.style.width = `${scrollPercent}%`;

        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(0, 0, 0, 0.8)';
            navbar.style.padding = '8px 30px';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.05)';
            navbar.style.padding = '12px 30px';
        }

        // Active state on scroll
        let current = '';
        document.querySelectorAll('section').forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
}

/**
 * Rendering Logic
 */
function renderApplications() {
    const container = document.getElementById('applications-container');
    if (!container) return;
    gpuPitchData.applications.forEach(app => {
        const card = document.createElement('div');
        card.className = 'card animate-on-scroll';
        card.innerHTML = `
            <div class="badge">${app.category}</div>
            <h3 class="mb-sm">${app.name}</h3>
            <p style="font-size: 0.9rem; color: var(--color-text-dim); margin-bottom: 15px;">${app.note}</p>
            <div style="display: flex; justify-content: space-between; font-size: 0.8rem; border-top: 1px solid var(--color-glass-border); pt-15 mt-15;">
                <span>Chips: <strong>${app.chips}</strong></span>
                <span>Cost: <strong>${app.cost}</strong></span>
            </div>
        `;
        container.appendChild(card);
    });
}

function renderProjects() {
    const container = document.getElementById('projects-container');
    if (!container) return;
    gpuPitchData.projects.forEach((project, index) => {
        const card = document.createElement('div');
        card.className = 'card animate-on-scroll';
        card.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px;">
                <div class="badge badge-success">${project.org}</div>
                <div style="font-size: 0.8rem; font-weight: 700; color: var(--color-primary);">${project.chips}</div>
            </div>
            <h3 class="mb-sm" style="font-size: 1.5rem;">${project.name}</h3>
            <p class="mb-md" style="font-weight: 600; color: #fff;">${project.importance}</p>
            
            <div id="project-details-${index}" class="project-details" style="display: none; margin-bottom: 20px; font-size: 0.95rem; color: var(--color-text-dim); border-top: 1px solid var(--color-glass-border); padding-top: 15px;">
                <p class="mb-sm"><strong>Extraordinary Detail:</strong> ${project.details}</p>
                <p><strong>Impact:</strong> ${project.impact}</p>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 20px;">
                <div class="stat-card" style="background: rgba(255,255,255,0.03); padding: 10px 20px; border-radius: 12px; border: 1px solid var(--color-glass-border);">
                    <div style="font-size: 1.2rem; font-weight: 800; color: #fff;">${project.cost.split(' ')[0]}</div>
                    <div style="font-size: 0.7rem; color: var(--color-text-dim); text-transform: uppercase;">Scale</div>
                </div>
                <button onclick="toggleProjectDetails(${index})" class="btn-secondary" style="padding: 8px 16px; font-size: 0.8rem; margin: 0;">Deep Dive</button>
            </div>
        `;
        container.appendChild(card);
    });
}

function toggleProjectDetails(index) {
    const details = document.getElementById(`project-details-${index}`);
    const isVisible = details.style.display === 'block';
    details.style.display = isVisible ? 'none' : 'block';

    // Smooth scroll to card if opening
    if (!isVisible) {
        details.closest('.card').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

function renderMarketAnalysis() {
    const container = document.getElementById('market-container');
    if (!container) return;
    gpuPitchData.marketAnalysis.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card animate-on-scroll';
        card.innerHTML = `
            <h3 class="mb-sm" style="color: var(--color-primary);">${item.title}</h3>
            <div style="font-size: 2.5rem; font-weight: 800; margin-bottom: 15px; color: #fff;">${item.metric}</div>
            <p class="mb-md">${item.desc}</p>
            <div class="highlight-box info" style="background: rgba(0, 113, 227, 0.1); padding: 15px; border-radius: 12px; border-left: 4px solid var(--color-primary);">
                <p style="font-size: 0.9rem; font-style: italic;">${item.extraordinary}</p>
            </div>
        `;
        container.appendChild(card);
    });
}

function renderVerticals() {
    const container = document.getElementById('verticals-container');
    if (!container) return;
    gpuPitchData.verticals.forEach(vertical => {
        const card = document.createElement('div');
        card.className = 'card animate-on-scroll';
        card.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                <h3 style="font-size: 1.8rem;">${vertical.name}</h3>
                <div class="badge">${vertical.chips}</div>
            </div>
            <div style="font-size: 1.2rem; font-weight: 700; color: #43e97b; margin-bottom: 10px;">Market Opportunity: ${vertical.opportunity}</div>
            <p class="mb-md">${vertical.desc}</p>
            <p style="font-size: 0.9rem; color: var(--color-text-dim); border-top: 1px solid var(--color-glass-border); padding-top: 15px;">
                <strong>Extraordinary Insight:</strong> ${vertical.extraordinary}
            </p>
        `;
        container.appendChild(card);
    });
}

function renderIndiaEdge() {
    const container = document.getElementById('india-container');
    if (!container) return;
    gpuPitchData.indiaEdge.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card animate-on-scroll';
        card.innerHTML = `
            <h3 class="mb-sm" style="color: #43e97b;">${item.title}</h3>
            <p class="mb-md">${item.desc}</p>
            <div class="highlight-box success" style="background: rgba(67, 233, 123, 0.1); padding: 15px; border-radius: 12px; border-left: 4px solid #43e97b;">
                <p style="font-size: 0.9rem; font-style: italic;">${item.extraordinary}</p>
            </div>
        `;
        container.appendChild(card);
    });
}

function renderRules() {
    const container = document.getElementById('rules-container');
    if (!container) return;
    gpuPitchData.rules.forEach(rule => {
        const card = document.createElement('div');
        card.className = 'card animate-on-scroll';
        card.innerHTML = `
            <h3 class="mb-sm">${rule.title}</h3>
            <p>${rule.desc}</p>
        `;
        container.appendChild(card);
    });
}

/**
 * Charts Logic
 */
function initCharts() {
    const ctxCost = document.getElementById('gpuCostChart');
    if (!ctxCost) return;
    new Chart(ctxCost.getContext('2d'), {
        type: 'bar',
        data: {
            labels: ['Consumer GPU', 'Cloud L4/A10', 'Cloud A100/H100'],
            datasets: [{
                label: '₹ per GPU Hour',
                data: [45, 150, 280],
                backgroundColor: ['#43e97b', '#0071e3', '#ff00cc'],
                borderRadius: 10
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: { grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: '#fff' } },
                x: { grid: { display: false }, ticks: { color: '#fff' } }
            }
        }
    });
}

function initAdvancedCharts() {
    // Project Portfolio Chart
    const ctxPortfolio = document.getElementById('projectPortfolioChart');
    if (ctxPortfolio) {
        new Chart(ctxPortfolio.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: ['AIRAWAT', 'CoreWeave', 'Smart Cities', 'Healthcare', 'Defence', 'Others'],
                datasets: [{
                    data: [14903, 159360, 200, 20, 1000, 500],
                    backgroundColor: ['#0071e3', '#43e97b', '#ff00cc', '#00d2ff', '#9d50bb', '#ff9500'],
                    borderWidth: 0,
                    hoverOffset: 20
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'right',
                        labels: { color: '#fff', font: { size: 12 } }
                    }
                }
            }
        });
    }

    // Market Growth Chart
    const ctxGrowth = document.getElementById('marketGrowthChart');
    if (ctxGrowth) {
        new Chart(ctxGrowth.getContext('2d'), {
            type: 'line',
            data: {
                labels: ['2023', '2024', '2025', '2026', '2027', '2028', '2029', '2030'],
                datasets: [{
                    label: 'Market Size (₹ Lakh Cr)',
                    data: [3.4, 4.8, 6.5, 9.2, 13.5, 19.2, 25.8, 32.8],
                    borderColor: '#0071e3',
                    backgroundColor: 'rgba(0, 113, 227, 0.2)',
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: { grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: '#fff' } },
                    x: { grid: { display: false }, ticks: { color: '#fff' } }
                }
            }
        });
    }
}

/**
 * Animations Logic
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

function initCardGlowEffects() {
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / card.clientWidth) * 100;
            const y = ((e.clientY - rect.top) / card.clientHeight) * 100;
            card.style.setProperty('--x', `${x}%`);
            card.style.setProperty('--y', `${y}%`);
        });
    });
}
