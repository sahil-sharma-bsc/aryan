// 3D Avatar Portfolio - Advanced JavaScript
console.log('🚀 Initializing 3D Avatar Portfolio...');

// Global variables
// let scene, camera, renderer, clock;
// let avatar, particles = [];
// let mouse = new THREE.Vector2();
// let isAvatarActive = false;
// let currentSection = 'home';

// Guided Tour System
class GuidedTour {
    constructor() {
        this.sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
        this.currentIndex = 0;
        this.isPlaying = false;
        this.speechBubble = null;
        this.speechText = null;
        this.avatar = null;
        
        this.narratives = {
            home: "Welcome to Aryan Singh's portfolio! I'm here to guide you through his journey as a Digital Marketing Expert. Let's explore his world of online strategies and creative solutions together!",
            about: "Meet Aryan Singh - a passionate Digital Marketing specialist from Ahmedabad. He combines creativity with data-driven strategies to help businesses scale and succeed in the digital ecosystem.",
            skills: "Here's Aryan's technical arsenal! From SEO mastery to comprehensive campaign management across Google Ads, Meta Ads, and more, he's equipped with expertise spanning multiple digital marketing tools and platforms.",
            projects: "These are Aryan's flagship projects - each one showcasing his expertise in different domains. From digital marketing campaigns to SEO optimization and marketing automation, every project demonstrates real-world impact.",
            experience: "Aryan's professional journey spans multiple roles where he's applied his digital marketing skills to real-world challenges. He's helped businesses strengthen their online presence through effective strategies.",
            contact: "Ready to connect with Aryan? Whether you have a project idea, collaboration opportunity, or just want to chat about digital marketing, he's always excited to connect!"
        };
    }
    
    setAvatar(avatar) {
        this.avatar = avatar;
    }
    
    startTour() {
        if (this.isPlaying) return;
        
        this.isPlaying = true;
        this.currentIndex = 0;
        
        setTimeout(() => {
            this.playSection(this.sections[this.currentIndex]);
        }, 2000);
    }
    
    async playSection(sectionId) {
        if (!this.isPlaying) return;
        
        const speechBubble = document.getElementById('speech-bubble');
        if (speechBubble) {
            speechBubble.classList.remove('hidden');
        }
        
        // Move avatar if available
        if (this.avatar && typeof gsap !== 'undefined') {
            const positions = {
                home: { x: 15, y: 20, z: 0 },
                about: { x: -10, y: 15, z: 5 },
                skills: { x: 12, y: 25, z: -3 },
                projects: { x: -8, y: 18, z: 8 },
                experience: { x: 10, y: 22, z: -5 },
                contact: { x: -12, y: 16, z: 3 }
            };
            
            const pos = positions[sectionId];
            if (pos) {
                gsap.to(this.avatar.position, {
                    duration: 2,
                    x: pos.x,
                    y: pos.y,
                    z: pos.z,
                    ease: "power2.inOut"
                });
            }
        }
        
        // Scroll to section
        const section = document.getElementById(sectionId);
        if (section && typeof gsap !== 'undefined') {
            gsap.to(window, {
                duration: 2,
                scrollTo: { y: section.offsetTop - 100 },
                ease: "power2.inOut"
            });
        }
        
        await new Promise(resolve => setTimeout(resolve, 2500));
        await this.typeWriter(this.narratives[sectionId]);
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        this.currentIndex++;
        if (this.currentIndex < this.sections.length) {
            this.playSection(this.sections[this.currentIndex]);
        } else {
            this.endTour();
        }
    }
    
    async typeWriter(text) {
        const speechText = document.getElementById('speech-text');
        if (!speechText) return;
        
        speechText.textContent = '';
        
        for (let i = 0; i < text.length; i++) {
            if (!this.isPlaying) break;
            speechText.textContent += text[i];
            await new Promise(resolve => setTimeout(resolve, 50));
        }
    }
    
    endTour() {
        this.isPlaying = false;
        const speechBubble = document.getElementById('speech-bubble');
        if (speechBubble && typeof gsap !== 'undefined') {
            gsap.to(speechBubble, {
                duration: 1,
                opacity: 0,
                onComplete: () => {
                    speechBubble.classList.add('hidden');
                    speechBubble.style.opacity = 1;
                }
            });
        }
    }
    
    stopTour() {
        this.isPlaying = false;
        const speechBubble = document.getElementById('speech-bubble');
        if (speechBubble) {
            speechBubble.classList.add('hidden');
        }
    }
}

// Initialize the guided tour
const guidedTour = new GuidedTour();

// Avatar speech data
// const avatarSpeeches = {
//     intro: "Hi! I'm Yadav RushitKumar Shankarbhai — a passionate AI/ML and Python Developer from Ahmedabad, Gujarat, India. I love building challenging projects that solve real-world problems. Let me show you around my work!",
//     about: "Let me tell you a bit more about myself. I'm passionate about artificial intelligence, machine learning, and creating intelligent systems that solve real-world problems!",
//     skills: "Here are my technical skills! I'm proficient in Python, Java, JavaScript, and many frameworks. I love working with AI and machine learning technologies!",
//     projects: "These are some of my favorite projects! From music applications to AI chatbots, each one represents a unique challenge I've solved.",
//     experience: "Here's my professional journey so far. I've worked on various web development projects and gained valuable experience in the industry.",
//     contact: "Let's connect! Feel free to reach out to me through any of these channels. I'm always excited to discuss new opportunities and collaborations!"
// };

// Main initialization function
function initializePortfolio() {
    console.log('Starting portfolio initialization...');
    
    try {
        // Register GSAP plugins
        if (typeof gsap !== 'undefined' && gsap.registerPlugin) {
            gsap.registerPlugin(ScrollTrigger);
            console.log('✅ GSAP plugins registered');
        }
        
        // Initialize 3D scene
        init3DScene();
        
        // Setup interactions
        setupEventListeners();
        initNavigation();
        initScrollAnimations();
        initParticleSystem();
        
        // Hide loading screen
        setTimeout(() => {
            hideLoadingScreen();
            console.log('✅ Portfolio initialized successfully!');
        }, 3000);
        
    } catch (error) {
        console.error('❌ Portfolio initialization error:', error);
        // Fallback - hide loading screen anyway
        setTimeout(hideLoadingScreen, 1000);
    }
}
// Initialize 3D Scene
function init3D() {
    try {
        if (typeof THREE === 'undefined') {
            console.warn('Three.js not loaded');
            return;
        }

        const canvas = document.getElementById('three-canvas');
        if (!canvas) {
            console.warn('Canvas not found');
            return;
        }

        // Scene setup
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        
        // Simple lighting
        const ambientLight = new THREE.AmbientLight(0x404040, 0.8);
        scene.add(ambientLight);
        
        // Create simple avatar
        createSimpleAvatar();
        
        // Create particles
        createSimpleParticles();
        
        // Position camera
        camera.position.z = 30;
        
        // Start animation
        animate();
        
    } catch (error) {
        console.error('3D initialization error:', error);
    }
}

// Create simple avatar (abstract professional shape instead of Iron Man)
function createSimpleAvatar() {
    // Remove old avatar if present
    if (avatar && scene) {
        scene.remove(avatar);
    }
    
    // Create abstract geometric shape (icosahedron - looks professional and modern)
    const geometry = new THREE.IcosahedronGeometry(2, 0);
    const material = new THREE.MeshPhongMaterial({ 
        color: 0x4f46e5,
        emissive: 0x06b6d4,
        emissiveIntensity: 0.3,
        specular: 0xffffff,
        shininess: 100,
        flatShading: false,
        transparent: true,
        opacity: 0.9
    });
    avatar = new THREE.Mesh(geometry, material);
    
    // Add wireframe for extra visual appeal
    const wireframeGeometry = new THREE.IcosahedronGeometry(2.1, 0);
    const wireframeMaterial = new THREE.MeshBasicMaterial({ 
        color: 0x06b6d4,
        wireframe: true,
        transparent: true,
        opacity: 0.3
    });
    const wireframe = new THREE.Mesh(wireframeGeometry, wireframeMaterial);
    avatar.add(wireframe);
    
    avatar.position.set(-10, -8, 0);
    scene.add(avatar);
}




    


// Animation loop
function animate() {
    if (!renderer || !scene || !camera) return;
    
    requestAnimationFrame(animate);
    
    try {
        renderer.render(scene, camera);
    } catch (error) {
        console.error('Render error:', error);
    }
}

// Hide loading screen
function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        if (typeof gsap !== 'undefined') {
            gsap.to(loadingScreen, {
                duration: 0.5,
                opacity: 0,
                onComplete: () => {
                    loadingScreen.style.display = 'none';
                }
            });
        } else {
            loadingScreen.style.display = 'none';
        }
    }
}

// Setup event listeners
function setupEvents() {
    // Navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
    
    // Project cards
    const projectCards = document.querySelectorAll('.project-card[data-url]');
    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const url = card.getAttribute('data-url');
            if (url) window.open(url, '_blank');
        });
    });
    
    // Contact form
    // const contactForm = document.getElementById('contact-form');
    // if (contactForm) {
    //     contactForm.addEventListener('submit', (e) => {
    //         e.preventDefault();
    //         alert('Thank you for your message! I\'ll get back to you soon.');
    //         contactForm.reset();
    //     });
    // }
    
    // Window resize
    window.addEventListener('resize', () => {
        if (camera && renderer) {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        }
      
        
    });
}

// Scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Avatar intro function
function startAvatarIntro() {
    if (!isLoaded) {
        console.log('Portfolio still loading...');
        return;
    }
    
    try {
        // Move avatar
        if (avatar && typeof gsap !== 'undefined') {
            gsap.to(avatar.position, {
                x: 0,
                duration: 1.5,
                ease: "power2.out"
            });
        }
        
        // Show speech bubble
        showSpeechBubble(speechData.intro);
        
        // Speak text
        speakText(speechData.intro);
        
    } catch (error) {
        console.error('Avatar intro error:', error);
    }
}

// Speech functions removed - no longer needed

// 3D Avatar Portfolio - Main JavaScript
console.log('🚀 Initializing 3D Avatar Portfolio...');

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Global variables
let scene, camera, renderer, clock;
let avatar, particles = [];
let mouse = new THREE.Vector2();
let raycaster = new THREE.Raycaster();
let isAvatarActive = false;
let currentSection = 'home';

// Avatar speech data - REMOVED
// const avatarSpeeches = {};

// Initialize everything when page loads
window.addEventListener('load', () => {
    console.log('🚀 Page loaded, starting initialization...');
    
    setTimeout(() => {
        hideLoadingScreen();
        init3DScene();
        initScrollAnimations();
        initNavigation();
        initParticleSystem();
        setupEventListeners();
        
        // Auto-start intro immediately after initialization
        setTimeout(() => {
            console.log('🎯 Auto-starting avatar intro...');
            startAvatarIntro();
        }, 1000);
        
        // Multiple fallback attempts for intro
        setTimeout(() => {
            if (!isAvatarActive) {
                console.log('🔄 Fallback 1: Starting avatar intro...');
                startAvatarIntro();
            }
        }, 3000);
        
        setTimeout(() => {
            if (!isAvatarActive) {
                console.log('🔄 Fallback 2: Starting avatar intro...');
                startAvatarIntro();
            }
        }, 5000);
        
        console.log('✅ Portfolio initialized successfully!');
    }, 2000);
});

// Hide loading screen
function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    loadingScreen.classList.add('hidden');
}

// Initialize 3D Scene
function init3DScene() {
    const canvas = document.getElementById('three-canvas');
    
    // Scene setup - Skip 3D scene initialization
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    clock = new THREE.Clock();
    
    // Skip creating 3D avatar - just create particles
    createFloatingParticles();
    
    // Create ambient lighting
    createLighting();
    
    // Position camera
    camera.position.set(0, 3, 12);
    camera.lookAt(0, 0, 0);
    
    // Event listeners
    window.addEventListener('resize', onWindowResize);
    window.addEventListener('mousemove', onMouseMove);
    
    // Start animation loop
    animate();
}

// Create 3D Avatar (Removed - no 3D model)
function createAvatar() {
    // Function removed - no avatar needed
}





// Create floating particles
function createFloatingParticles() {
    const particleCount = 100;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount; i++) {
        // Position
        positions[i * 3] = (Math.random() - 0.5) * 20;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
        
        // Colors (neon theme)
        const color = new THREE.Color();
        const colorChoices = [0xff6b35, 0x8b5cf6, 0xf472b6];
        color.setHex(colorChoices[Math.floor(Math.random() * colorChoices.length)]);
        colors[i * 3] = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;
    }
    
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    const material = new THREE.PointsMaterial({
        size: 0.1,
        vertexColors: true,
        transparent: true,
        opacity: 0.6
    });
    
    const particleSystem = new THREE.Points(geometry, material);
    scene.add(particleSystem);
    particles.push(particleSystem);
}

// Create lighting
function createLighting() {
    // Ambient light
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    scene.add(ambientLight);
    
    // Point light (main)
    const pointLight = new THREE.PointLight(0xff6b35, 1, 100);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);
    
    // Rim light
    const rimLight = new THREE.PointLight(0x8b5cf6, 0.8, 100);
    rimLight.position.set(-5, 3, 5);
    scene.add(rimLight);
}

// Window resize handler
function onWindowResize() {
    if (camera && renderer) {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }

    // Reposition avatar if needed
    if (avatar) {
        const isMobile = window.innerWidth <= 768;
        if (isMobile) {
            avatar.position.set(1.5, -8.0, -5.0); // More towards left, behind text for mobile
        } else {
            avatar.position.set(-10.0, -8.0, 0);
        }
    }
}


// Mouse move handler
function onMouseMove(event) {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
}

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    
    const elapsedTime = clock.getElapsedTime();
    
    // Animate particles
    particles.forEach((particle, index) => {
        particle.rotation.x = elapsedTime * 0.1 * (index + 1);
        particle.rotation.y = elapsedTime * 0.15 * (index + 1);
    });
    
    // Animate avatar
    if (avatar) {
        // Idle animation
        avatar.position.y = Math.sin(elapsedTime * 2) * 0.05;
        avatar.rotation.y = Math.sin(elapsedTime) * 0.02;
        
        // Look at mouse
        if (isAvatarActive) {
            avatar.rotation.x = mouse.y * 0.1;
            avatar.rotation.y = mouse.x * 0.1;
        }
    }
    
    // Camera movement based on mouse
    camera.position.x += (mouse.x * 0.5 - camera.position.x) * 0.02;
    camera.position.y += (mouse.y * 0.5 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);
    
    renderer.render(scene, camera);
}

// Start avatar introduction (Removed - no avatar)
function startAvatarIntro() {
    // Function removed - no avatar intro needed
    console.log('Avatar intro disabled');
}

// Avatar wave animation (Removed - no avatar)
function avatarWave() {
    // Function removed - no avatar wave needed
}

// Speech bubble function removed - no longer needed

// Text-to-speech function removed - no longer needed



// Scroll to section with better positioning
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        // Better scroll positioning with offset for navbar
        const offset = 80; // navbar height
        const elementPosition = section.getBoundingClientRect().top + window.pageYOffset;
        window.scrollTo({
            top: elementPosition - offset,
            behavior: 'smooth'
        });
    }
}

// Initialize scroll animations
function initScrollAnimations() {
    // Animate sections on scroll with better timing for contact section
    const sections = document.querySelectorAll('.section');
    
    sections.forEach((section, index) => {
        ScrollTrigger.create({
            trigger: section,
            start: "top 60%", // Changed from 75% to show sections earlier
            end: "bottom 25%",
            onEnter: () => {
                section.classList.add('active');
                currentSection = section.id;
            },
            onLeave: () => {
                section.classList.remove('active');
            },
            onEnterBack: () => {
                section.classList.add('active');
                currentSection = section.id;
            },
            onLeaveBack: () => {
                section.classList.remove('active');
            }
        });
    });
    
    // Animate cards with better timing
    gsap.utils.toArray('.about-card, .skill-category, .project-card, .timeline-item, .contact-item, .download-resume-item, .education-item, .certificate-item').forEach((card, index) => {
        gsap.set(card, { y: 50, opacity: 0 });
        
        ScrollTrigger.create({
            trigger: card,
            start: "top 80%",
            onEnter: () => {
                gsap.to(card, {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    delay: index * 0.15,
                    ease: "power2.out"
                });
            }
        });
    });
}

// Avatar reaction to sections (Removed - no avatar)
function reactToSection(sectionId) {
    // Function removed - no avatar reactions needed
}

// Initialize navigation
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(nl => nl.classList.remove('active'));
            // Add active class to clicked link
            link.classList.add('active');
            
            // Scroll to section with better positioning
            const targetId = link.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
    
    // Update active nav on scroll
    ScrollTrigger.create({
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
            const sections = document.querySelectorAll('.section');
            let current = '';
            
            sections.forEach(section => {
                const rect = section.getBoundingClientRect();
                if (rect.top <= 100 && rect.bottom >= 100) {
                    current = section.id;
                }
            });
            
            if (current) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${current}`) {
                        link.classList.add('active');
                    }
                });
            }
        }
    });
}

// Initialize particle system for background
function initParticleSystem() {
    const particlesContainer = document.getElementById('particles');
    
    // Create CSS particles
    for (let i = 0; i < 20; i++) {
        createCSSParticle(particlesContainer);
    }
    
    // Create new particles periodically
    setInterval(() => {
        if (Math.random() > 0.7) {
            createCSSParticle(particlesContainer);
        }
    }, 2000);
}

// Create CSS particle
function createCSSParticle(container) {
    const particle = document.createElement('div');
    particle.style.cssText = `
        position: absolute;
        width: ${Math.random() * 6 + 2}px;
        height: ${Math.random() * 6 + 2}px;
        background: ${['#ff6b35', '#8b5cf6', '#f472b6'][Math.floor(Math.random() * 3)]};
        border-radius: 50%;
        left: ${Math.random() * 100}vw;
        top: ${Math.random() * 100}vh;
        opacity: ${Math.random() * 0.6 + 0.2};
        animation: float ${Math.random() * 10 + 10}s linear infinite;
        box-shadow: 0 0 10px currentColor;
    `;
    
    container.appendChild(particle);
    
    // Remove particle after animation
    setTimeout(() => {
        particle.remove();
    }, 20000);
}

// Setup event listeners
function setupEventListeners() {
    // Start intro on first user interaction
    let introStarted = false;
    const startIntroOnInteraction = () => {
        if (!introStarted && avatar && !isAvatarActive) {
            console.log('Starting intro on user interaction...');
            introStarted = true;
            startAvatarIntro();
            // Remove listeners after starting
            document.removeEventListener('click', startIntroOnInteraction);
            document.removeEventListener('keydown', startIntroOnInteraction);
            document.removeEventListener('scroll', startIntroOnInteraction);
        }
    };
    
    // Add listeners for user interaction
    document.addEventListener('click', startIntroOnInteraction);
    document.addEventListener('keydown', startIntroOnInteraction);
    document.addEventListener('scroll', startIntroOnInteraction);
    

    
    // Contact form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
    
    // Project cards click events
    const projectCards = document.querySelectorAll('.project-card[data-url]');
    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const url = card.getAttribute('data-url');
            if (url) {
                window.open(url, '_blank');
            }
        });
    });
    
    // Skill items hover effect
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            gsap.to(item, {
                scale: 1.1,
                rotationY: 10,
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        item.addEventListener('mouseleave', () => {
            gsap.to(item, {
                scale: 1,
                rotationY: 0,
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });
    
    // Speech bubble click to dismiss (if exists)
    const speechBubble = document.getElementById('speech-bubble');
    if (speechBubble) {
        speechBubble.addEventListener('click', () => {
            speechBubble.classList.add('hidden');
        });
    }
    
    // Keyboard shortcuts
    document.addEventListener('keydown', handleKeyboard);
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');
    const navItems = document.querySelectorAll('.nav-link');
    
    if (mobileToggle && navLinks) {
        // Toggle on hamburger click
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Add/remove body scroll lock
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });
    
        // Close menu on nav item click
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!mobileToggle.contains(e.target) && !navLinks.contains(e.target)) {
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    

}

// Handle form submission
function handleFormSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const submitButton = form.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.innerHTML;
    
    // Show loading state
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitButton.disabled = true;

    const formData = new FormData(form);

    // Debug: Log form data
    console.log('Form data being sent:');
    for (let [key, value] of formData.entries()) {
        console.log(key, value);
    }

    fetch("https://sheetdb.io/api/v1/147k5csgvbeyl", {
        method: "POST",
        body: formData
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
    })
    .then((data) => {
        console.log('Form submitted successfully:', data);
        showNotification("Message sent successfully! I’ll get back to you soon.");
        form.reset();

        // Avatar reaction
        if (typeof avatar !== 'undefined' && isAvatarActive) {
            avatarWave();
        }
    })
    .catch((error) => {
        console.error('Form submission error:', error);
        showNotification("Network error. Please check your connection and try again.");
    })
    .finally(() => {
        // Reset button state
        submitButton.innerHTML = originalButtonText;
        submitButton.disabled = false;
    });
}



// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #ff6b35, #8b5cf6);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        z-index: 10001;
        font-weight: 600;
        box-shadow: 0 10px 30px rgba(0, 217, 255, 0.3);
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Handle keyboard shortcuts
function handleKeyboard(e) {
    switch(e.key) {
        case 'Enter':
            if (e.ctrlKey) {
                startAvatarIntro();
            }
            break;
        case 'Escape':
            // Hide speech bubble if exists
            const speechBubble = document.getElementById('speech-bubble');
            if (speechBubble) {
                speechBubble.classList.add('hidden');
            }
            break;
    }
}

// Smooth scrolling for better UX
document.addEventListener('DOMContentLoaded', () => {
    console.log('📄 DOM Content Loaded');
    
    // Add smooth scrolling CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            25% { transform: translateY(-20px) rotate(90deg); }
            50% { transform: translateY(-40px) rotate(180deg); }
            75% { transform: translateY(-20px) rotate(270deg); }
        }
        
        .skill-item[data-level="95"]::before { --level: 95; }
        .skill-item[data-level="90"]::before { --level: 90; }
        .skill-item[data-level="88"]::before { --level: 88; }
        .skill-item[data-level="85"]::before { --level: 85; }
        .skill-item[data-level="80"]::before { --level: 80; }
        .skill-item[data-level="75"]::before { --level: 75; }
        .skill-item[data-level="85"]::before { --level: 85; }
        .skill-item[data-level="82"]::before { --level: 82; }
        .skill-item[data-level="80"]::before { --level: 80; }
        .skill-item[data-level="78"]::before { --level: 78; }
        .skill-item[data-level="75"]::before { --level: 75; }
        .skill-item[data-level="70"]::before { --level: 70; }
        .skill-item[data-level="92"]::before { --level: 92; }
    `;
    document.head.appendChild(style);
    
    // Early intro start attempts
    setTimeout(() => {
        console.log('🚀 Early intro start attempt 1...');
        startAvatarIntro();
    }, 2000);
    
    setTimeout(() => {
        console.log('🚀 Early intro start attempt 2...');
        startAvatarIntro();
    }, 4000);
});

// Console welcome message
console.log('%c🚀 Portfolio Loaded Successfully!', 'color: #ff6b35; font-size: 20px; font-weight: bold;');
console.log('%cPress Ctrl+Enter to restart avatar intro', 'color: #8b5cf6; font-size: 12px;');
console.log('%cPress Escape to hide speech bubble', 'color: #ff6b35; font-size: 12px;');

// Performance monitoring
if (window.performance) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = window.performance.timing;
            const loadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log(`%cPage Load Time: ${loadTime}ms`, 'color: #ff6b35; font-weight: bold;');
        }, 0);
    });
}

// Error handling
window.addEventListener('error', (e) => {
    console.error('Portfolio Error:', e.error);
    // Show user-friendly error message
    showNotification('Oops! Something went wrong. Please refresh the page.');
});

// Service Worker registration (if you want offline support)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Export functions for global use
window.portfolioAPI = {
    startTour: () => guidedTour.startTour(),
    stopTour: () => guidedTour.stopTour(),
    scrollToSection: scrollToSection,
    avatarWave: avatarWave
};


// Performance optimization
function optimizePerformance() {
    // Reduce particles on mobile
    if (window.innerWidth < 768) {
        const mobileParticleCount = 30; // Even fewer particles for mobile
        particles.forEach(particle => {
            const positions = particle.geometry.attributes.position.array;
            const newPositions = new Float32Array(mobileParticleCount * 3);
            for (let i = 0; i < mobileParticleCount * 3; i++) {
                newPositions[i] = positions[i] || 0;
            }
            particle.geometry.setAttribute('position', new THREE.BufferAttribute(newPositions, 3));
        });
    }
    
    // Reduce render quality on mobile for better performance
    if (window.innerWidth < 768 && renderer) {
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1));
    }
    
    // Pause animations when tab is not visible
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            clock.stop();
        } else {
            clock.start();
        }
    });
}

// Initialize performance optimizations
optimizePerformance();

// Console messages
console.log(`
🌟 Welcome to Aryan's Professional Portfolio!
🎮 Interactive Commands:
   • Scroll or use navigation to explore sections
   • Contact form is ready for your messages
🚀 Built with Three.js + GSAP
`);

console.log('💫 Portfolio ready! Showcasing Digital Marketing Excellence! 🚀');
