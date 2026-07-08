// ==========================================
// 1. BACKGROUND PARTICLES CONFIGURATION
// ==========================================
let particleColor = "#00adb5";

function loadParticles() {
    tsParticles.load("particles-js", {
        fpsLimit: 60,
        particles: {
            number: { value: 60, density: { enable: true, area: 800 } },
            color: { value: particleColor },
            shape: { type: "circle" },
            opacity: { value: 0.4, random: true },
            size: { value: 2.5, random: true },
            links: {
                enable: true,
                distance: 130,
                color: particleColor,
                opacity: 0.3,
                width: 1
            },
            move: { enable: true, speed: 1.2, outModes: { default: "out" } }
        },
        interactivity: {
            detectsOn: "canvas",
            events: {
                onHover: { enable: true, mode: "grab" },
                onClick: { enable: true, mode: "push" }
            },
            modes: { grab: { distance: 130, links: { opacity: 0.7 } } }
        },
        detectRetina: true
    });
}
loadParticles();

// ==========================================
// 2. LIGHT / DARK MODE TOGGLE
// ==========================================
const themeToggle = document.getElementById('themeToggle');

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    
    if (document.body.classList.contains('light-theme')) {
        themeToggle.textContent = "🌙 Dark Mode";
    } else {
        themeToggle.textContent = "☀️ Light Mode";
    }
    loadParticles();
});

// ==========================================
// 3. ENHANCEMENT: INTERACTIVE MOBILE MENU
// ==========================================
const mobileMenuBtn = document.getElementById('mobileMenu');
const navLinksMenu = document.getElementById('navLinks');

// Toggle active state when burger icon is clicked
mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    navLinksMenu.classList.toggle('active');
});

// Close menu cleanly when any single nav link option is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('active');
        navLinksMenu.classList.remove('active');
    });
});

// ==========================================
// 4. ENHANCEMENT: IMPROVED CONTACT FORM VALIDATION
// ==========================================
const contactForm = document.getElementById('contactForm');
const contactDetails = document.getElementById('contactDetails');

contactForm.addEventListener('submit', (event) => {
    event.preventDefault(); 
    
    const nameInput = document.getElementById('userName');
    const emailInput = document.getElementById('userEmail');
    const messageInput = document.getElementById('userMessage');
    
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    
    let isValid = true;
    
    // Strict Blank Trim Field Check
    if (nameInput.value.trim() === "") {
        nameError.style.display = "block";
        isValid = false;
    } else {
        nameError.style.display = "none";
    }
    
    // Email Structural Formatting Syntax Verification
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailInput.value.match(emailPattern)) {
        emailError.style.display = "block";
        isValid = false;
    } else {
        emailError.style.display = "none";
    }
    
    // Message Frame Content Check
    if (messageInput.value.trim() === "") {
        messageError.style.display = "block";
        isValid = false;
    } else {
        messageError.style.display = "none";
    }
    
    // If all states pass verification, clean hide form block & output details
    if (isValid) {
        contactForm.style.display = "none";
        contactDetails.classList.remove('hidden');
    }
});

// ==========================================
// 5. SCROLL REVEAL MECHANISM
// ==========================================
const revealElements = document.querySelectorAll('.reveal');
const observerOptions = { root: null, threshold: 0.1 };

const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

revealElements.forEach(element => {
    scrollObserver.observe(element);
});