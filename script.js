document.addEventListener('DOMContentLoaded', () => {
    // --- Responsive Hamburger Menu ---
    const hamburgerBtn = document.querySelector('.hamburger-menu');
    const navMenu = document.querySelector('#main-nav');

    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', () => {
            const isOpened = hamburgerBtn.getAttribute('aria-expanded') === 'true';
            hamburgerBtn.setAttribute('aria-expanded', !isOpened);
            navMenu.classList.toggle('nav-active');
            hamburgerBtn.classList.toggle('is-active');
        });
    }

    // --- Scroll Arrow Navigation ---
    const sections = document.querySelectorAll('main, section');
    const scrollArrowsContainer = document.querySelector('.scroll-arrows');

    function updateArrows() {
        if (!scrollArrowsContainer) return;
        let currentSectionIndex = -1;
        
        sections.forEach((section, index) => {
            const rect = section.getBoundingClientRect();
            if (rect.top >= 0 && rect.top < window.innerHeight / 2) { // Adjusted threshold
                currentSectionIndex = index;
            }
        });

        const upArrow = document.getElementById('scroll-up');
        const downArrow = document.getElementById('scroll-down');

        if (upArrow && downArrow) {
            upArrow.style.display = (currentSectionIndex <= 0) ? 'none' : 'inline-block';
            downArrow.style.display = (currentSectionIndex >= sections.length - 1) ? 'none' : 'inline-block';

            upArrow.onclick = () => {
                if (currentSectionIndex > 0) {
                    sections[currentSectionIndex - 1].scrollIntoView({ behavior: 'smooth' });
                }
            };

            downArrow.onclick = () => {
                if (currentSectionIndex < sections.length - 1) {
                    sections[currentSectionIndex + 1].scrollIntoView({ behavior: 'smooth' });
                }
            };
        }
    }

    // Use a throttled scroll listener for performance
    let scrollTimeout;
    document.addEventListener('scroll', () => {
        if (scrollTimeout) {
            window.cancelAnimationFrame(scrollTimeout);
        }
        scrollTimeout = window.requestAnimationFrame(updateArrows);
    });
    updateArrows(); // Initial check

    // --- Main Hero Carousel (Background Slider) ---
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    const slideInterval = 5000;

    if (slides.length > 0) {
        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            slides[index].classList.add('active');
            dots[index].classList.add('active');
        }

        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }
        
        setInterval(nextSlide, slideInterval);
        showSlide(currentSlide);
    }
    
    // --- Responsive Product Carousel ---
    const productCarousel = document.querySelector('.product-carousel');
    if (productCarousel) {
        const track = productCarousel.querySelector('.carousel-track');
        const items = Array.from(track.children);
        const nextButton = productCarousel.querySelector('.right-arrow');
        const prevButton = productCarousel.querySelector('.left-arrow');
        const totalItems = items.length;

        let itemsToShow = 3;
        let itemWidth = 0;
        let currentIndex = 0;
        let autoplayInterval;

        const updateCarouselSettings = () => {
            if (window.innerWidth <= 768) {
                itemsToShow = 1;
            } else if (window.innerWidth <= 1024) {
                itemsToShow = 2;
            } else {
                itemsToShow = 3;
            }
            
            // Ensure we use the width of the container for calculations
            const trackContainerWidth = track.parentElement.getBoundingClientRect().width;
            itemWidth = trackContainerWidth / itemsToShow;
        };

        const moveToSlide = (targetIndex) => {
            const maxIndex = totalItems - itemsToShow;
            if (targetIndex > maxIndex) {
                targetIndex = 0;
            } else if (targetIndex < 0) {
                targetIndex = maxIndex;
            }
            
            // We use the item's actual width from layout for the transform
            const liveItemWidth = items[0].getBoundingClientRect().width;
            const newTransform = -liveItemWidth * targetIndex;
            track.style.transform = `translateX(${newTransform}px)`;
            currentIndex = targetIndex;
        };

        const startAutoplay = () => {
            clearInterval(autoplayInterval); // Clear any existing interval
            autoplayInterval = setInterval(() => {
                moveToSlide(currentIndex + 1);
            }, 4000);
        };
        
        // Event Listeners
        nextButton.addEventListener('click', () => {
            moveToSlide(currentIndex + 1);
            startAutoplay(); // Reset autoplay on manual navigation
        });

        prevButton.addEventListener('click', () => {
            moveToSlide(currentIndex - 1);
            startAutoplay(); // Reset autoplay on manual navigation
        });

        // Debounced resize event for performance
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                updateCarouselSettings();
                moveToSlide(currentIndex);
                startAutoplay();
            }, 250);
        });

        // Initial Setup
        updateCarouselSettings();
        moveToSlide(0);
        startAutoplay();
    }
    
    // --- Specials Section Image Hover ---
    const specialItems = document.querySelectorAll('.special-item img');
    specialItems.forEach(img => {
        const originalSrc = img.src;
        const hoverSrc = img.getAttribute('data-hover-src');

        img.addEventListener('mouseenter', () => {
            if (hoverSrc) img.src = hoverSrc;
        });

        img.addEventListener('mouseleave', () => {
            img.src = originalSrc;
        });
    });
});