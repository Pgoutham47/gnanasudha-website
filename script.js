// Image loading optimization
function preloadImages() {
    const criticalImages = [
        'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1920&h=800&fit=crop&crop=faces',
        'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=500&h=500&fit=crop&crop=faces',
        'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500&h=500&fit=crop&auto=format&q=80',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=500&fit=crop&auto=format&q=80',
        'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop&auto=format&q=80',
        'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&h=400&fit=crop&auto=format&q=80'
    ];
    
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Handle image loading errors
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
            this.classList.add('loaded');
        });
        
        img.addEventListener('error', function() {
            console.log('Image failed to load:', this.src);
            // The onerror attribute will handle the fallback
        });
    });
    
    // Special handling for aims image
    const aimsImage = document.querySelector('.aims-image img');
    if (aimsImage) {
        aimsImage.addEventListener('load', function() {
            this.style.opacity = '1';
            this.classList.add('loaded');
        });
        
        // Force load if not loaded after 2 seconds
        setTimeout(() => {
            if (aimsImage.style.opacity === '0' || !aimsImage.classList.contains('loaded')) {
                console.log('Forcing aims image load...');
                aimsImage.src = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=500&fit=crop&auto=format&q=80';
            }
        }, 2000);
    }
    
    // Special handling for NGO for Skills image
    const skillsImage = document.querySelector('.skills-image-1 img');
    if (skillsImage) {
        skillsImage.addEventListener('load', function() {
            this.style.opacity = '1';
            this.classList.add('loaded');
        });
        
        // Force load if not loaded after 2 seconds
        setTimeout(() => {
            if (skillsImage.style.opacity === '0' || !skillsImage.classList.contains('loaded')) {
                console.log('Forcing skills image load...');
                skillsImage.src = 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&h=400&fit=crop&auto=format&q=80';
            }
        }, 2000);
    }
    
    // Preload critical images
    preloadImages();
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Carousel functionality for hero section
let currentSlide = 0;
const slides = [
    {
        title: "AIM & OBJECTIVE",
        description: "To run educational institutions freely to the needy, poor, orphans and disabled students.",
        image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1920&h=800&fit=crop&crop=faces"
    },
    {
        title: "EDUCATION FOR ALL",
        description: "Providing quality education to underprivileged children across India.",
        image: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=1920&h=800&fit=crop"
    },
    {
        title: "HEALTHCARE SUPPORT",
        description: "Conducting health camps and providing free medical assistance to the community.",
        image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1920&h=800&fit=crop"
    }
];

function updateHeroSlide(index) {
    const hero = document.querySelector('.hero');
    const title = document.querySelector('.hero-content h2');
    const description = document.querySelector('.hero-content p');
    
    if (hero && title && description) {
        hero.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('${slides[index].image}')`;
        title.textContent = slides[index].title;
        description.textContent = slides[index].description;
    }
}

// Carousel arrow functionality
document.querySelector('.arrow-left')?.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateHeroSlide(currentSlide);
});

document.querySelector('.arrow-right')?.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % slides.length;
    updateHeroSlide(currentSlide);
});

// Auto-advance carousel
setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    updateHeroSlide(currentSlide);
}, 5000);

// Mobile menu toggle (if needed)
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        navMenu.classList.toggle('active');
    }
}

// Add scroll effect to navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.backgroundColor = 'rgba(58, 58, 58, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.backgroundColor = '#3a3a3a';
        navbar.style.backdropFilter = 'none';
    }
});

// Animate statistics on scroll
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    const statsSection = document.querySelector('.statistics');
    
    if (!statsSection) return;
    
    const rect = statsSection.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
    
    if (isVisible) {
        statNumbers.forEach(stat => {
            const finalNumber = parseInt(stat.textContent.replace(/,/g, ''));
            let currentNumber = 0;
            const increment = finalNumber / 100;
            
            const timer = setInterval(() => {
                currentNumber += increment;
                if (currentNumber >= finalNumber) {
                    currentNumber = finalNumber;
                    clearInterval(timer);
                }
                stat.textContent = Math.floor(currentNumber).toLocaleString();
            }, 20);
        });
    }
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.mission-item, .governance-item, .skills-item');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Initial stats animation check
    animateStats();
});

window.addEventListener('scroll', animateStats);

