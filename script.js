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

// Header scroll effect
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
    } else {
        header.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Submenu toggle for mobile
const submenuToggle = document.querySelector('.has-submenu > a');
if (submenuToggle) {
    submenuToggle.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            e.preventDefault();
            const submenu = this.nextElementSibling;
            const isOpen = submenu.style.display === 'block';
            
            // Close all submenus
            document.querySelectorAll('.submenu').forEach(menu => {
                menu.style.display = 'none';
            });
            
            // Toggle current submenu
            if (!isOpen) {
                submenu.style.display = 'block';
            }
        }
    });
}

// Active navigation link highlighting based on current page
const navLinks = document.querySelectorAll('.nav-menu > li > a');
const currentPage = window.location.pathname.split('/').pop() || 'index.html';

// Set active class based on current page URL
navLinks.forEach(link => {
    const linkHref = link.getAttribute('href');
    
    // Remove active class from all links first
    link.classList.remove('active');
    
    // Skip submenu parent links (they don't have page hrefs)
    if (linkHref === '#' && link.parentElement.classList.contains('has-submenu')) {
        return;
    }
    
    // Check if link matches current page
    if (linkHref === currentPage || 
        (currentPage === '' && (linkHref === 'index.html' || linkHref === '#')) ||
        (currentPage === 'index.html' && (linkHref === 'index.html' || linkHref === '#'))) {
        link.classList.add('active');
    }
});

// Active navigation link highlighting for index.html only (scroll-based)
if (currentPage === 'index.html' || currentPage === '' || currentPage.includes('index')) {
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        // Only update for anchor links, not page links
        navLinks.forEach(link => {
            const linkHref = link.getAttribute('href');
            // Only update if it's an anchor link (starts with #)
            if (linkHref && linkHref.startsWith('#')) {
                link.classList.remove('active');
                if (linkHref === `#${current}`) {
                    link.classList.add('active');
                }
            }
        });
    });
}

// Feature boxes animation on scroll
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

document.querySelectorAll('.feature-box').forEach(box => {
    box.style.opacity = '0';
    box.style.transform = 'translateY(20px)';
    box.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(box);
});

// Sector Filters
const filterButtons = document.querySelectorAll('.filter-btn');
const sectorCards = document.querySelectorAll('.sector-card');

// Portfolio Filters
const portfolioFilterButtons = document.querySelectorAll('.portfolio-filter-btn');
const portfolioImages = document.querySelectorAll('.portfolio-image-large');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filter = button.getAttribute('data-filter');
        
        sectorCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Portfolio Filter functionality
const portfolioContentWrapper = document.querySelector('.portfolio-content-wrapper');
const portfolioImagesPanel = document.querySelector('.portfolio-images-panel');
const portfolioTextPanels = document.querySelectorAll('.portfolio-text-panel');

// Initialize with "all" filter active
if (portfolioContentWrapper && portfolioImagesPanel) {
    portfolioContentWrapper.classList.add('all-mode');
    portfolioImagesPanel.classList.add('all-mode');
    portfolioTextPanels.forEach(panel => panel.classList.remove('active'));
}

portfolioFilterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        portfolioFilterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filter = button.getAttribute('data-filter');
        
        // Handle "all" filter - show all images in grid, hide text panel
        if (filter === 'all') {
            portfolioContentWrapper.classList.add('all-mode');
            portfolioImagesPanel.classList.add('all-mode');
            
            // Hide all text panels
            portfolioTextPanels.forEach(panel => {
                panel.classList.remove('active');
            });
            
            // Show all images
            portfolioImages.forEach(image => {
                image.style.display = 'block';
                image.style.opacity = '1';
                image.style.transform = 'scale(1)';
            });
        } else {
            // Remove all-mode classes
            portfolioContentWrapper.classList.remove('all-mode');
            portfolioImagesPanel.classList.remove('all-mode');
            
            // Show corresponding text panel
            portfolioTextPanels.forEach(panel => {
                if (panel.getAttribute('data-sector') === filter) {
                    panel.classList.add('active');
                } else {
                    panel.classList.remove('active');
                }
            });
            
            // Filter images
            portfolioImages.forEach(image => {
                const categories = image.getAttribute('data-category');
                if (categories.includes(filter)) {
                    image.style.display = 'block';
                    setTimeout(() => {
                        image.style.opacity = '1';
                        image.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    image.style.opacity = '0';
                    image.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        image.style.display = 'none';
                    }, 300);
                }
            });
        }
    });
});

// Portfolio Filter (if needed)
const portfolioItems = document.querySelectorAll('.portfolio-item');

// Add fade-in animation for portfolio items
portfolioItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    
    setTimeout(() => {
        item.style.transition = 'all 0.6s ease';
        item.style.opacity = '1';
        item.style.transform = 'translateY(0)';
    }, index * 100);
});

// Newsletter Form
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        alert(`Thank you for subscribing with: ${email}`);
        newsletterForm.reset();
    });
}

// Animate elements on scroll
const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Animate sections
document.querySelectorAll('.sector-card, .team-member, .news-item, .portfolio-item').forEach(el => {
    animateOnScroll.observe(el);
});

// Animate service page elements
const serviceAnimateObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, {
    threshold: 0.15,
    rootMargin: '0px 0px -80px 0px'
});

// Observe all scroll-animate elements on service pages
document.querySelectorAll('.scroll-animate').forEach(el => {
    serviceAnimateObserver.observe(el);
});

// Add CSS for animation
const style = document.createElement('style');
style.textContent = `
    .sector-card, .team-member, .news-item {
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
`;
document.head.appendChild(style);

// Clients Carousel
const clientsCarousel = document.querySelector('.clients-carousel');
const clientsTrack = document.querySelector('.clients-track');
const clientLogos = document.querySelectorAll('.client-logo');
const prevBtn = document.querySelector('.carousel-prev');
const nextBtn = document.querySelector('.carousel-next');
const indicators = document.querySelectorAll('.indicator');

if (clientsCarousel && clientsTrack) {
    let currentIndex = 0;
    const itemsPerSlide = 6;
    const totalSlides = Math.ceil(clientLogos.length / itemsPerSlide);

    function updateCarousel() {
        const translateX = -(currentIndex * (100 / itemsPerSlide));
        clientsTrack.style.transform = `translateX(${translateX}%)`;
        
        // Update indicators
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentIndex);
        });
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateCarousel();
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        updateCarousel();
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', nextSlide);
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', prevSlide);
    }

    // Indicator clicks
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            currentIndex = index;
            updateCarousel();
        });
    });

    // Auto-play (optional)
    let autoPlayInterval = setInterval(nextSlide, 5000);

    // Pause on hover
    clientsCarousel.addEventListener('mouseenter', () => {
        clearInterval(autoPlayInterval);
    });

    clientsCarousel.addEventListener('mouseleave', () => {
        autoPlayInterval = setInterval(nextSlide, 5000);
    });

    // Touch/swipe support
    let startX = 0;
    let isDragging = false;

    clientsTrack.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
    });

    clientsTrack.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
    });

    clientsTrack.addEventListener('touchend', (e) => {
        if (!isDragging) return;
        const endX = e.changedTouches[0].clientX;
        const diffX = startX - endX;

        if (Math.abs(diffX) > 50) {
            if (diffX > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
        isDragging = false;
    });

    // Initialize
    updateCarousel();
}