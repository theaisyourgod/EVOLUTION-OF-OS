// Evolution of Operating Systems - 3D Interactive Timeline
// Main application file with Three.js and GSAP integration

class OSTimeline {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.osObjects = [];
        this.currentEra = '1950';
        this.isPlaying = true;
        this.soundEnabled = true;
        this.mouse = { x: 0, y: 0 };
        this.raycaster = new THREE.Raycaster();
        
        // Enhanced OS Timeline Data with Programmer Focus
        this.timelineData = {
            '1950': {
                title: 'Mainframe Era',
                description: 'Batch processing systems with punch cards and magnetic drums. Foundation of modern computing architecture.',
                year: '1950-1959',
                users: '1000+',
                memory: 'KB',
                cost: '$2M+',
                systems: ['UNIVAC', 'IBM 701', 'IBM 704'],
                color: 0x8B4513,
                techStack: ['Assembly', 'FORTRAN', 'COBOL'],
                architecture: 'Mainframe',
                projects: [
                    {
                        name: 'UNIVAC OS',
                        type: 'Batch Processing',
                        developers: 'Remington Rand',
                        status: 'Completed',
                        features: ['Punch card input', 'Magnetic tape storage', 'Batch job scheduling'],
                        codeLines: '50K',
                        github: null,
                        documentation: 'Technical manuals only'
                    },
                    {
                        name: 'IBM 701 OS',
                        type: 'Scientific Computing',
                        developers: 'IBM',
                        status: 'Completed',
                        features: ['Floating-point arithmetic', 'Magnetic drum memory', 'Early FORTRAN support'],
                        codeLines: '75K',
                        github: null,
                        documentation: 'IBM Technical Papers'
                    }
                ]
            },
            '1960': {
                title: 'Multitasking Revolution',
                description: 'Introduction of multitasking, time-sharing systems and interactive terminals. Birth of modern OS concepts.',
                year: '1960-1969',
                users: '10K+',
                memory: 'MB',
                cost: '$500K+',
                systems: ['CTSS', 'Multics', 'IBM System/360'],
                color: 0x4169E1,
                techStack: ['Assembly', 'PL/I', 'ALGOL'],
                architecture: 'Time-Sharing',
                projects: [
                    {
                        name: 'CTSS',
                        type: 'Time-Sharing',
                        developers: 'MIT',
                        status: 'Completed',
                        features: ['Multi-user support', 'Interactive terminals', 'File system'],
                        codeLines: '100K',
                        github: null,
                        documentation: 'MIT Technical Reports'
                    },
                    {
                        name: 'Multics',
                        type: 'Multi-Tasking',
                        developers: 'Bell Labs, MIT, GE',
                        status: 'Completed',
                        features: ['Hierarchical file system', 'Command processor', 'Memory protection'],
                        codeLines: '500K',
                        github: null,
                        documentation: 'Bell Labs Technical Memo'
                    }
                ]
            },
            '1970': {
                title: 'Personal Computing Dawn',
                description: 'Unix revolution begins - the foundation for Linux, macOS, iOS, Android, and modern computing.',
                year: '1970-1979',
                users: '100K+',
                memory: '64KB',
                cost: '$10K+',
                systems: ['Unix', 'CP/M', 'RSX-11'],
                color: 0x32CD32,
                techStack: ['C', 'Assembly', 'Bash'],
                architecture: 'Microprocessor',
                projects: [
                    {
                        name: 'Unix V7',
                        type: 'Multi-user OS',
                        developers: 'Bell Labs - Dennis Ritchie & Ken Thompson',
                        status: 'Completed',
                        features: ['Portable C implementation', 'Pipeline concept', 'Hierarchical file system'],
                        codeLines: '200K',
                        github: 'github.com/dspinellis/unix-v7',
                        documentation: 'Bell Labs Technical Journal'
                    },
                    {
                        name: 'CP/M 2.2',
                        type: 'Single-user OS',
                        developers: 'Digital Research - Gary Kildall',
                        status: 'Completed',
                        features: ['Command interface', 'File management', 'BIOS abstraction'],
                        codeLines: '50K',
                        github: null,
                        documentation: 'Digital Research Manuals'
                    }
                ]
            },
            '1980': {
                title: 'GUI Revolution',
                description: 'Microsoft Windows and Apple Mac OS battle begins. GUI becomes mainstream, changing computing forever.',
                year: '1980-1989',
                users: '1M+',
                memory: '640KB',
                cost: '$2K+',
                systems: ['Windows 1.0', 'Mac OS', 'MS-DOS'],
                color: 0xFF6347,
                techStack: ['C', 'Assembly', 'Pascal'],
                architecture: 'Personal Computer',
                projects: [
                    {
                        name: 'Windows 1.0/2.0',
                        type: 'GUI Shell',
                        developers: 'Microsoft - Bill Gates & Paul Allen',
                        status: 'Completed',
                        features: ['Graphical interface', 'Mouse support', 'Window management', 'MS-DOS integration'],
                        codeLines: '150K',
                        github: null,
                        documentation: 'Microsoft Developer Network'
                    },
                    {
                        name: 'Mac OS System 6',
                        type: 'GUI OS',
                        developers: 'Apple - Steve Jobs & Steve Wozniak',
                        status: 'Completed',
                        features: ['WIMP interface', 'Drag & drop', 'Menu bar', 'MultiFinder'],
                        codeLines: '300K',
                        github: null,
                        documentation: 'Apple Developer Documentation'
                    }
                ]
            },
            '1990': {
                title: 'Internet Age',
                description: 'Windows 95 dominates desktop, Linux revolution begins open-source, Mac OS matures. The OS trifecta is born.',
                year: '1990-1999',
                users: '100M+',
                memory: '16MB+',
                cost: '$1K+',
                systems: ['Windows 95/98', 'Linux', 'Mac OS'],
                color: 0x9370DB,
                techStack: ['C++', 'C', 'Assembly'],
                architecture: '32-bit Computing',
                projects: [
                    {
                        name: 'Windows 95/98',
                        type: 'Desktop OS',
                        developers: 'Microsoft - Windows Team',
                        status: 'Completed',
                        features: ['Start menu', 'Plug and Play', '32-bit architecture', 'Internet Explorer'],
                        codeLines: '15M',
                        github: null,
                        documentation: 'MSDN Library'
                    },
                    {
                        name: 'Linux Kernel 2.0',
                        type: 'Open-source Kernel',
                        developers: 'Linus Torvalds & Global Community',
                        status: 'Completed',
                        features: ['Open source', 'Multi-user', 'Network stack', 'SMP support'],
                        codeLines: '2M',
                        github: 'github.com/torvalds/linux',
                        documentation: 'Linux Kernel Documentation'
                    },
                    {
                        name: 'Mac OS 8/9',
                        type: 'Desktop OS',
                        developers: 'Apple - Mac Team',
                        status: 'Completed',
                        features: ['PowerPC support', 'Internet integration', 'Appearance Manager'],
                        codeLines: '5M',
                        github: null,
                        documentation: 'Apple Developer Connection'
                    }
                ]
            },
            '2000': {
                title: 'Mobile & Open Source',
                description: 'Windows XP golden age, Linux conquers servers, Mac OS X Unix revolution. Mobile computing emerges.',
                year: '2000-2009',
                users: '1B+',
                memory: '512MB+',
                cost: '$500+',
                systems: ['Windows XP', 'Linux', 'Mac OS X'],
                color: 0x20B2AA,
                techStack: ['.NET', 'C/C++', 'Objective-C'],
                architecture: '64-bit Transition',
                projects: [
                    {
                        name: 'Windows XP',
                        type: 'Desktop OS',
                        developers: 'Microsoft - Windows Division',
                        status: 'Completed',
                        features: ['Luna interface', 'Remote Desktop', 'System Restore', '.NET Framework'],
                        codeLines: '50M',
                        github: null,
                        documentation: 'Microsoft Developer Network'
                    },
                    {
                        name: 'Linux Kernel 2.6',
                        type: 'Enterprise Kernel',
                        developers: 'Linus Torvalds & Enterprise Community',
                        status: 'Completed',
                        features: ['Enterprise support', 'Container foundations', 'Advanced networking'],
                        codeLines: '10M',
                        github: 'github.com/torvalds/linux',
                        documentation: 'Linux Kernel Documentation'
                    },
                    {
                        name: 'Mac OS X 10.6',
                        type: 'Unix Desktop',
                        developers: 'Apple - OS X Team',
                        status: 'Completed',
                        features: ['Aqua interface', 'Unix base', 'Cocoa framework', 'Grand Central Dispatch'],
                        codeLines: '25M',
                        github: 'opensource.apple.com',
                        documentation: 'Apple Developer Library'
                    }
                ]
            },
            '2010': {
                title: 'Cloud & Touch Era',
                description: 'Windows 10 universal computing, Docker container revolution, macOS Silicon transition. Cloud-native development.',
                year: '2010-2019',
                users: '3B+',
                memory: '4GB+',
                cost: '$300+',
                systems: ['Windows 10', 'Linux', 'macOS'],
                color: 0xFF69B4,
                techStack: ['Go', 'Rust', 'Swift', 'TypeScript'],
                architecture: 'Cloud Native',
                projects: [
                    {
                        name: 'Windows 10',
                        type: 'Universal OS',
                        developers: 'Microsoft - Windows & Devices Group',
                        status: 'Completed',
                        features: ['Universal apps', 'Cortana AI', 'Virtual desktops', 'Windows Subsystem for Linux'],
                        codeLines: '100M',
                        github: 'github.com/microsoft/Windows',
                        documentation: 'Microsoft Learn'
                    },
                    {
                        name: 'Docker & Kubernetes',
                        type: 'Container Platform',
                        developers: 'Docker Inc. & Cloud Native Computing Foundation',
                        status: 'Completed',
                        features: ['Containerization', 'Microservices', 'DevOps integration', 'Orchestration'],
                        codeLines: '15M',
                        github: 'github.com/docker/docker',
                        documentation: 'Docker & Kubernetes Documentation'
                    },
                    {
                        name: 'macOS 10.15',
                        type: 'Unix Desktop',
                        developers: 'Apple - macOS Team',
                        status: 'Completed',
                        features: ['Metal graphics', 'Swift development', 'Continuity', 'Security enhancements'],
                        codeLines: '75M',
                        github: 'opensource.apple.com',
                        documentation: 'Apple Developer Documentation'
                    }
                ]
            },
            '2020': {
                title: 'AI & Quantum Computing',
                description: 'Windows 11 AI-powered computing, Linux AI/ML dominance, macOS Silicon revolution. The future of operating systems.',
                year: '2020-Present',
                users: '5B+',
                memory: '16GB+',
                cost: '$200+',
                systems: ['Windows 11', 'Linux', 'macOS'],
                color: 0x00CED1,
                techStack: ['Python', 'Rust', 'Zig', 'WebAssembly'],
                architecture: 'AI-Enhanced',
                projects: [
                    {
                        name: 'Windows 11',
                        type: 'AI-Enhanced OS',
                        developers: 'Microsoft - Windows Team',
                        status: 'Active',
                        features: ['AI integration', 'Widgets', 'Enhanced security', 'WSL 2', 'DirectX 12 Ultimate'],
                        codeLines: '150M+',
                        github: 'github.com/microsoft/Windows',
                        documentation: 'Microsoft Learn Windows'
                    },
                    {
                        name: 'Linux Kernel 6.x',
                        type: 'AI/ML Kernel',
                        developers: 'Linus Torvalds & Global AI Community',
                        status: 'Active',
                        features: ['AI acceleration', 'Real-time scheduling', 'eBPF', 'Container native'],
                        codeLines: '30M+',
                        github: 'github.com/torvalds/linux',
                        documentation: 'Linux Kernel Documentation'
                    },
                    {
                        name: 'macOS 14+',
                        type: 'ARM Silicon OS',
                        developers: 'Apple - macOS & Silicon Teams',
                        status: 'Active',
                        features: ['Apple Silicon M3', 'Universal Control', 'AI Core ML', 'Metal 3'],
                        codeLines: '100M+',
                        github: 'opensource.apple.com',
                        documentation: 'Apple Developer Documentation'
                    }
                ]
            }
        };
        
        this.init();
    }
    
    init() {
        this.setupScene();
        this.createTimeline();
        this.setupEventListeners();
        this.animate();
        this.hideLoadingScreen();
    }
    
    setupScene() {
        // Scene setup
        this.scene = new THREE.Scene();
        this.scene.fog = new THREE.FogExp2(0x000000, 0.002);
        
        // Camera setup
        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        this.camera.position.set(0, 10, 30);
        this.camera.lookAt(0, 0, 0);
        
        // Renderer setup
        this.renderer = new THREE.WebGLRenderer({ 
            antialias: true,
            alpha: true 
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        
        document.getElementById('canvas-container').appendChild(this.renderer.domElement);
        
        // Lighting
        this.setupLighting();
        
        // Add stars background
        this.createStarfield();
        
        // Create grid floor
        this.createGridFloor();
    }
    
    setupLighting() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0x404040, 0.4);
        this.scene.add(ambientLight);
        
        // Main directional light
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(10, 20, 10);
        directionalLight.castShadow = true;
        directionalLight.shadow.camera.near = 0.1;
        directionalLight.shadow.camera.far = 40;
        directionalLight.shadow.camera.left = -20;
        directionalLight.shadow.camera.right = 20;
        directionalLight.shadow.camera.top = 20;
        directionalLight.shadow.camera.bottom = -20;
        this.scene.add(directionalLight);
        
        // Colored point lights for atmosphere
        const pointLight1 = new THREE.PointLight(0x00ff88, 0.3, 15);
        pointLight1.position.set(-10, 5, -10);
        this.scene.add(pointLight1);
        
        const pointLight2 = new THREE.PointLight(0x0088ff, 0.3, 15);
        pointLight2.position.set(10, 5, 10);
        this.scene.add(pointLight2);
    }
    
    createStarfield() {
        // Simple, clean starfield
        const starsGeometry = new THREE.BufferGeometry();
        const starsMaterial = new THREE.PointsMaterial({
            color: 0xffffff,
            size: 0.2,
            transparent: true,
            opacity: 0.6
        });
        
        const starsVertices = [];
        for (let i = 0; i < 2000; i++) {
            const x = (Math.random() - 0.5) * 150;
            const y = (Math.random() - 0.5) * 150;
            const z = (Math.random() - 0.5) * 150;
            starsVertices.push(x, y, z);
        }
        
        starsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starsVertices, 3));
        const stars = new THREE.Points(starsGeometry, starsMaterial);
        this.scene.add(stars);
    }
    
    createGridFloor() {
        const gridHelper = new THREE.GridHelper(100, 50, 0x00ff88, 0x004422);
        gridHelper.position.y = -5;
        this.scene.add(gridHelper);
        
        // Add glowing floor plane
        const floorGeometry = new THREE.PlaneGeometry(100, 100);
        const floorMaterial = new THREE.MeshBasicMaterial({
            color: 0x001122,
            transparent: true,
            opacity: 0.3,
            side: THREE.DoubleSide
        });
        const floor = new THREE.Mesh(floorGeometry, floorMaterial);
        floor.rotation.x = -Math.PI / 2;
        floor.position.y = -5.01;
        this.scene.add(floor);
    }
    
    createTimeline() {
        const eras = Object.keys(this.timelineData);
        const radius = 20;
        
        eras.forEach((era, index) => {
            const angle = (index / eras.length) * Math.PI * 2;
            const x = Math.cos(angle) * radius;
            const z = Math.sin(angle) * radius;
            
            // Create main OS node
            const node = this.createOSNode(era, index);
            node.position.set(x, 0, z);
            node.userData = { era, index };
            
            this.scene.add(node);
            this.osObjects.push(node);
            
            // Create connecting lines
            if (index > 0) {
                const prevAngle = ((index - 1) / eras.length) * Math.PI * 2;
                const prevX = Math.cos(prevAngle) * radius;
                const prevZ = Math.sin(prevAngle) * radius;
                
                const lineGeometry = new THREE.BufferGeometry().setFromPoints([
                    new THREE.Vector3(prevX, 0, prevZ),
                    new THREE.Vector3(x, 0, z)
                ]);
                
                const lineMaterial = new THREE.LineBasicMaterial({
                    color: this.timelineData[era].color,
                    transparent: true,
                    opacity: 0.3
                });
                
                const line = new THREE.Line(lineGeometry, lineMaterial);
                this.scene.add(line);
            }
            
            // Create floating text labels
            this.createTextLabel(era, x, 3, z);
        });
        
        // Create central hub
        this.createCentralHub();
    }
    
    createOSNode(era, index) {
        const data = this.timelineData[era];
        const group = new THREE.Group();
        
        // Simple sphere
        const sphereGeometry = new THREE.SphereGeometry(2, 32, 32);
        const sphereMaterial = new THREE.MeshPhongMaterial({
            color: data.color,
            emissive: data.color,
            emissiveIntensity: 0.2,
            transparent: true,
            opacity: 0.8
        });
        
        const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
        group.add(sphere);
        
        // Simple ring
        const ringGeometry = new THREE.TorusGeometry(3, 0.1, 16, 100);
        const ringMaterial = new THREE.MeshPhongMaterial({
            color: data.color,
            emissive: data.color,
            emissiveIntensity: 0.3
        });
        
        const ring = new THREE.Mesh(ringGeometry, ringMaterial);
        ring.rotation.x = Math.PI / 2;
        group.add(ring);
        
        // Store references for animation
        group.userData.sphere = sphere;
        group.userData.ring = ring;
        
        return group;
    }
    
    createParticleSystem(parent, color) {
        // Simple particle system
        const particlesGeometry = new THREE.BufferGeometry();
        const particlesCount = 20;
        const posArray = new Float32Array(particlesCount * 3);
        
        for (let i = 0; i < particlesCount * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 8;
        }
        
        particlesGeometry.setAttribute('position', new THREE.Float32BufferAttribute(posArray, 3));
        
        const particlesMaterial = new THREE.PointsMaterial({
            color: color,
            size: 0.08,
            transparent: true,
            opacity: 0.6
        });
        
        const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
        parent.add(particlesMesh);
        parent.userData.particles = particlesMesh;
    }
    
    createTextLabel(era, x, y, z) {
        // Create a simple text sprite using canvas
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.width = 256;
        canvas.height = 64;
        
        context.fillStyle = '#ffffff';
        context.font = 'bold 24px Orbitron';
        context.textAlign = 'center';
        context.fillText(era + 's', 128, 40);
        
        const texture = new THREE.CanvasTexture(canvas);
        const spriteMaterial = new THREE.SpriteMaterial({ 
            map: texture,
            transparent: true,
            opacity: 0.8
        });
        
        const sprite = new THREE.Sprite(spriteMaterial);
        sprite.position.set(x, y, z);
        sprite.scale.set(4, 1, 1);
        
        this.scene.add(sprite);
    }
    
    createCentralHub() {
        const hubGeometry = new THREE.IcosahedronGeometry(3, 1);
        const hubMaterial = new THREE.MeshPhongMaterial({
            color: 0xffffff,
            emissive: 0xffffff,
            emissiveIntensity: 0.1,
            shininess: 100,
            wireframe: false
        });
        
        const hub = new THREE.Mesh(hubGeometry, hubMaterial);
        hub.position.set(0, 0, 0);
        hub.castShadow = true;
        hub.receiveShadow = true;
        
        this.scene.add(hub);
        this.centralHub = hub;
        
        // Add energy core
        const coreGeometry = new THREE.SphereGeometry(1, 16, 16);
        const coreMaterial = new THREE.MeshBasicMaterial({
            color: 0x00ff88,
            transparent: true,
            opacity: 0.6
        });
        
        const core = new THREE.Mesh(coreGeometry, coreMaterial);
        hub.add(core);
        hub.userData.core = core;
    }
    
    setupEventListeners() {
        // Window resize
        window.addEventListener('resize', () => this.onWindowResize());
        
        // Mouse movement
        window.addEventListener('mousemove', (event) => {
            this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
            this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
        });
        
        // Timeline buttons
        document.querySelectorAll('.timeline-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const era = e.target.dataset.era;
                this.navigateToEra(era);
                
                // Update active state
                document.querySelectorAll('.timeline-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
            });
        });
        
        // Control buttons
        document.getElementById('playBtn').addEventListener('click', () => {
            this.isPlaying = !this.isPlaying;
            document.getElementById('playBtn').textContent = this.isPlaying ? '❚❚' : '▶';
        });
        
        document.getElementById('resetBtn').addEventListener('click', () => {
            this.resetCamera();
        });
        
        document.getElementById('soundBtn').addEventListener('click', () => {
            this.soundEnabled = !this.soundEnabled;
            document.getElementById('soundBtn').textContent = this.soundEnabled ? '🔊' : '🔇';
        });
        
        // Mouse click for object interaction
        window.addEventListener('click', (event) => this.onMouseClick(event));
    }
    
    onMouseClick(event) {
        this.raycaster.setFromCamera(this.mouse, this.camera);
        const intersects = this.raycaster.intersectObjects(this.osObjects, true);
        
        if (intersects.length > 0) {
            const clickedObject = intersects[0].object.parent;
            if (clickedObject.userData.era) {
                this.navigateToEra(clickedObject.userData.era);
                
                // Update active button
                document.querySelectorAll('.timeline-btn').forEach(btn => {
                    btn.classList.remove('active');
                    if (btn.dataset.era === clickedObject.userData.era) {
                        btn.classList.add('active');
                    }
                });
            }
        }
    }
    
    navigateToEra(era) {
        this.currentEra = era;
        const data = this.timelineData[era];
        
        // Update info panel
        this.updateInfoPanel(data);
        
        // Animate camera to focus on the era
        const eraIndex = Object.keys(this.timelineData).indexOf(era);
        const angle = (eraIndex / Object.keys(this.timelineData).length) * Math.PI * 2;
        const targetX = Math.cos(angle) * 15;
        const targetZ = Math.sin(angle) * 15;
        
        gsap.to(this.camera.position, {
            x: targetX,
            y: 8,
            z: targetZ,
            duration: 2,
            ease: "power2.inOut",
            onUpdate: () => {
                this.camera.lookAt(0, 0, 0);
            }
        });
        
        // Highlight selected era node
        this.osObjects.forEach(obj => {
            if (obj.userData.era === era) {
                gsap.to(obj.scale, {
                    x: 1.5,
                    y: 1.5,
                    z: 1.5,
                    duration: 0.5,
                    ease: "back.out(1.7)"
                });
            } else {
                gsap.to(obj.scale, {
                    x: 1,
                    y: 1,
                    z: 1,
                    duration: 0.5,
                    ease: "power2.out"
                });
            }
        });
    }
    
    updateInfoPanel(data) {
        const panel = document.getElementById('infoPanel');
        
        gsap.to(panel, {
            opacity: 1,
            x: 0,
            duration: 0.5,
            ease: "power2.out"
        });
        
        document.getElementById('osTitle').textContent = data.title;
        document.getElementById('osDescription').textContent = data.description;
        document.getElementById('yearStat').textContent = data.year;
        document.getElementById('usersStat').textContent = data.users;
        document.getElementById('memoryStat').textContent = data.memory;
        document.getElementById('costStat').textContent = data.cost;
        
        // Update programmer stats
        this.updateProgrammerStats(data);
        
        // Update projects section
        this.updateProjectsSection(data.projects);
    }
    
    updateProgrammerStats(data) {
        const programmerStats = document.getElementById('programmerStats');
        const techStack = document.getElementById('techStack');
        const codeMetrics = document.getElementById('codeMetrics');
        
        if (data.techStack || data.architecture) {
            programmerStats.style.display = 'block';
            
            // Update tech stack
            techStack.innerHTML = '';
            if (data.techStack) {
                data.techStack.forEach(tech => {
                    const techTag = document.createElement('span');
                    techTag.className = 'tech-tag';
                    techTag.textContent = tech;
                    techStack.appendChild(techTag);
                });
            }
            
            // Update code metrics
            codeMetrics.innerHTML = '';
            const metrics = [
                { label: 'Architecture', value: data.architecture || 'N/A' },
                { label: 'Primary Languages', value: data.techStack ? data.techStack.slice(0, 2).join(', ') : 'N/A' }
            ];
            
            metrics.forEach(metric => {
                const metricItem = document.createElement('div');
                metricItem.className = 'metric-item';
                metricItem.innerHTML = `
                    <span class="metric-label">${metric.label}</span>
                    <span class="metric-value">${metric.value}</span>
                `;
                codeMetrics.appendChild(metricItem);
            });
        } else {
            programmerStats.style.display = 'none';
        }
    }
    
    updateProjectsSection(projects) {
        const projectsSection = document.getElementById('projectsSection');
        const projectsList = document.getElementById('projectsList');
        
        if (!projects || projects.length === 0) {
            projectsSection.style.display = 'none';
            return;
        }
        
        projectsSection.style.display = 'block';
        projectsList.innerHTML = '';
        
        projects.forEach((project, index) => {
            const projectCard = document.createElement('div');
            projectCard.className = 'project-card';
            projectCard.style.opacity = '0';
            projectCard.style.transform = 'translateY(20px)';
            
            const statusClass = project.status.toLowerCase() === 'active' ? 'status-active' : 'status-completed';
            
            projectCard.innerHTML = `
                <div class="project-name">${project.name}</div>
                <div class="project-meta">
                    <span class="project-type">${project.type}</span>
                    <span class="project-developers">${project.developers}</span>
                    <span class="project-status ${statusClass}">${project.status}</span>
                </div>
                <div class="project-features">
                    ${project.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
                </div>
                ${project.codeLines ? `
                    <div class="code-metrics" style="margin-top: 0.75rem;">
                        <div class="metric-item">
                            <span class="metric-label">Code Lines</span>
                            <span class="metric-value">${project.codeLines}</span>
                        </div>
                        <div class="metric-item">
                            <span class="metric-label">Documentation</span>
                            <span class="metric-value">${project.documentation || 'N/A'}</span>
                        </div>
                    </div>
                ` : ''}
                ${project.github ? `
                    <a href="${project.github}" target="_blank" class="github-link">
                        🔗 View on GitHub
                    </a>
                ` : ''}
            `;
            
            projectsList.appendChild(projectCard);
            
            // Animate project cards
            gsap.to(projectCard, {
                opacity: 1,
                y: 0,
                duration: 0.5,
                delay: index * 0.1,
                ease: "power2.out"
            });
        });
    }
    
    resetCamera() {
        gsap.to(this.camera.position, {
            x: 0,
            y: 10,
            z: 30,
            duration: 2,
            ease: "power2.inOut",
            onUpdate: () => {
                this.camera.lookAt(0, 0, 0);
            }
        });
        
        // Reset all node scales
        this.osObjects.forEach(obj => {
            gsap.to(obj.scale, {
                x: 1,
                y: 1,
                z: 1,
                duration: 0.5,
                ease: "power2.out"
            });
        });
    }
    
    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        if (this.isPlaying) {
            // Simple rotation for central hub
            if (this.centralHub) {
                this.centralHub.rotation.y += 0.005;
                
                const core = this.centralHub.userData.core;
                if (core) {
                    core.scale.setScalar(1 + Math.sin(Date.now() * 0.002) * 0.1); 
                }
            }
            
            // Simple rotation for OS nodes
            this.osObjects.forEach(obj => {
                obj.rotation.y += 0.002;
                
                if (obj.userData.ring) {
                    obj.userData.ring.rotation.x += 0.005;
                }
                
                if (obj.userData.particles) {
                    obj.userData.particles.rotation.y += 0.003;
                }
            });
            
            // Simple camera parallax
            this.camera.position.x += (this.mouse.x * 1.5 - this.camera.position.x) * 0.03;
            this.camera.position.y += (this.mouse.y * 1.5 - this.camera.position.y) * 0.03;
            this.camera.lookAt(0, 0, 0);
        }
        
        this.renderer.render(this.scene, this.camera);
    }
    
    hideLoadingScreen() {
        // Simulate loading progress
        let progress = 0;
        const loadingInterval = setInterval(() => {
            progress += Math.random() * 30;
            if (progress >= 100) {
                progress = 100;
                clearInterval(loadingInterval);
                
                setTimeout(() => {
                    const loadingScreen = document.getElementById('loadingScreen');
                    gsap.to(loadingScreen, {
                        opacity: 0,
                        duration: 1,
                        onComplete: () => {
                            loadingScreen.style.display = 'none';
                            this.showHeroSection();
                        }
                    });
                }, 500);
            }
            
            document.getElementById('loadingProgress').style.width = progress + '%';
        }, 200);
    }
    
    showHeroSection() {
        gsap.to('#heroSection', {
            opacity: 1,
            y: 0,
            duration: 1.5,
            ease: "power2.out"
        });
        
        // Initial camera animation
        gsap.from(this.camera.position, {
            z: 100,
            duration: 3,
            ease: "power2.inOut"
        });
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new OSTimeline();
});

// GSAP ScrollTrigger setup (for future scroll-based animations)
gsap.registerPlugin(ScrollTrigger);
