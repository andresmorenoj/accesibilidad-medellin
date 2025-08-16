// Global variables
let currentSlide = 0;
let totalSlides = 3;
let selectedRating = '';

// Navigation Menu Toggle
function toggleMenu() {
    const nav = document.getElementById('navigation');
    const menuButton = document.querySelector('.nav-menu');
    
    if (nav.classList.contains('nav-hidden')) {
        nav.classList.remove('nav-hidden');
        nav.classList.add('nav-visible');
        
        // For accessible version: update ARIA attributes
        if (menuButton.hasAttribute('aria-expanded')) {
            menuButton.setAttribute('aria-expanded', 'true');
        }
        
        // Focus management for keyboard users
        const firstLink = nav.querySelector('a');
        if (firstLink) {
            firstLink.focus();
        }
    } else {
        nav.classList.remove('nav-visible');
        nav.classList.add('nav-hidden');
        
        // For accessible version: update ARIA attributes
        if (menuButton.hasAttribute('aria-expanded')) {
            menuButton.setAttribute('aria-expanded', 'false');
        }
    }
}

// Navigation functions (placeholder)
function goTo(page) {
    console.log('Navigating to:', page);
    // In a real app, this would handle navigation
    alert(`Navigating to ${page} page`);
}

// Search functionality
function searchMovies() {
    const searchInput = document.getElementById('movie-search') || document.querySelector('input[type="text"]');
    const searchTerm = searchInput ? searchInput.value : '';
    console.log('Searching for:', searchTerm);
    alert(`Searching for: "${searchTerm}"`);
}

// Custom Dropdown Functions
function toggleDropdown() {
    const dropdown = document.getElementById('rating-dropdown');
    const trigger = document.querySelector('.dropdown-trigger');
    
    if (dropdown.classList.contains('show')) {
        dropdown.classList.remove('show');
        
        // For accessible version: update ARIA attributes
        if (trigger && trigger.hasAttribute('aria-expanded')) {
            trigger.setAttribute('aria-expanded', 'false');
        }
    } else {
        dropdown.classList.add('show');
        
        // For accessible version: update ARIA attributes
        if (trigger && trigger.hasAttribute('aria-expanded')) {
            trigger.setAttribute('aria-expanded', 'true');
        }
        
        // Focus management for accessible version
        const firstOption = dropdown.querySelector('[role="option"]');
        if (firstOption) {
            firstOption.focus();
        }
    }
}

function selectRating(rating) {
    selectedRating = rating;
    const trigger = document.querySelector('.dropdown-trigger');
    const dropdown = document.getElementById('rating-dropdown');
    
    // Update trigger text
    if (trigger) {
        const ratingText = rating.toUpperCase();
        if (trigger.innerHTML.includes('▼')) {
            trigger.innerHTML = `${ratingText} <span aria-hidden="true">▼</span>`;
        } else {
            trigger.textContent = ratingText + ' ▼';
        }
    }
    
    // Close dropdown
    dropdown.classList.remove('show');
    
    // Update ARIA attributes for accessible version
    if (trigger && trigger.hasAttribute('aria-expanded')) {
        trigger.setAttribute('aria-expanded', 'false');
    }
    
    console.log('Selected rating:', rating);
}

// Keyboard navigation for dropdown (accessible version only)
function handleDropdownKeydown(event, rating) {
    switch (event.key) {
        case 'Enter':
        case ' ':
            event.preventDefault();
            selectRating(rating);
            break;
        case 'Escape':
            event.preventDefault();
            toggleDropdown();
            document.querySelector('.dropdown-trigger').focus();
            break;
        case 'ArrowUp':
            event.preventDefault();
            focusPreviousOption(event.target);
            break;
        case 'ArrowDown':
            event.preventDefault();
            focusNextOption(event.target);
            break;
    }
}

function focusPreviousOption(currentOption) {
    const options = Array.from(document.querySelectorAll('[role="option"]'));
    const currentIndex = options.indexOf(currentOption);
    const previousIndex = currentIndex > 0 ? currentIndex - 1 : options.length - 1;
    options[previousIndex].focus();
}

function focusNextOption(currentOption) {
    const options = Array.from(document.querySelectorAll('[role="option"]'));
    const currentIndex = options.indexOf(currentOption);
    const nextIndex = currentIndex < options.length - 1 ? currentIndex + 1 : 0;
    options[nextIndex].focus();
}

// Movie Card Functions
function selectMovie(movieId) {
    console.log('Selected movie:', movieId);
    
    // Get movie details
    const movieTitles = {
        'movie1': 'The Adventure Begins',
        'movie2': 'Comedy Central',
        'movie3': 'Drama Queen'
    };
    
    const movieDescriptions = {
        'movie1': 'Join our heroes on an epic adventure across mystical lands filled with danger and wonder.',
        'movie2': 'A laugh-out-loud comedy that will keep you entertained from start to finish.',
        'movie3': 'An emotional journey through the complexities of human relationships and personal growth.'
    };
    
    // Show modal with movie details
    showMovieModal(movieTitles[movieId], movieDescriptions[movieId]);
}

// Keyboard navigation for movie cards (accessible version only)
function handleCardKeydown(event, movieId) {
    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        selectMovie(movieId);
    }
}

function watchMovie(movieId) {
    console.log('Watching movie:', movieId);
    alert(`Starting movie playback for ${movieId}`);
}

// Modal Functions
function showMovieModal(title, description) {
    const modal = document.getElementById('movie-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    
    if (modal && modalTitle && modalDescription) {
        modalTitle.textContent = title;
        modalDescription.textContent = description;
        modal.classList.add('show');
        
        // For accessible version: update ARIA and manage focus
        if (modal.hasAttribute('aria-hidden')) {
            modal.setAttribute('aria-hidden', 'false');
            
            // Trap focus in modal
            trapFocusInModal(modal);
            
            // Focus the close button
            const closeButton = modal.querySelector('.close-button');
            if (closeButton) {
                closeButton.focus();
            }
        }
        
        // Disable scrolling on body
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    const modal = document.getElementById('movie-modal');
    
    if (modal) {
        modal.classList.remove('show');
        
        // For accessible version: update ARIA and restore focus
        if (modal.hasAttribute('aria-hidden')) {
            modal.setAttribute('aria-hidden', 'true');
            
            // Return focus to the element that opened the modal
            // This is a simplified version - in real apps, you'd store the trigger element
            const firstMovieCard = document.querySelector('.movie-card');
            if (firstMovieCard) {
                firstMovieCard.focus();
            }
        }
        
        // Restore scrolling on body
        document.body.style.overflow = '';
    }
}

// Focus trap for modal (accessible version)
function trapFocusInModal(modal) {
    const focusableElements = modal.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];
    
    modal.addEventListener('keydown', function(event) {
        if (event.key === 'Tab') {
            if (event.shiftKey && document.activeElement === firstFocusable) {
                event.preventDefault();
                lastFocusable.focus();
            } else if (!event.shiftKey && document.activeElement === lastFocusable) {
                event.preventDefault();
                firstFocusable.focus();
            }
        }
        
        if (event.key === 'Escape') {
            closeModal();
        }
    });
}

function playMovie() {
    console.log('Playing movie...');
    alert('Movie playback started!');
    closeModal();
}

function addToWatchlist() {
    console.log('Adding to watchlist...');
    alert('Movie added to your watchlist!');
    closeModal();
}

// Carousel Functions
function moveCarousel(direction) {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    // Remove active class from current slide and indicator
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    
    // Update current slide
    currentSlide += direction;
    
    if (currentSlide >= totalSlides) {
        currentSlide = 0;
    } else if (currentSlide < 0) {
        currentSlide = totalSlides - 1;
    }
    
    // Add active class to new slide and indicator
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
    
    // Update ARIA attributes for accessible version
    slides.forEach((slide, index) => {
        if (slide.hasAttribute('aria-hidden')) {
            slide.setAttribute('aria-hidden', index !== currentSlide);
        }
    });
    
    indicators.forEach((indicator, index) => {
        if (indicator.hasAttribute('aria-selected')) {
            indicator.setAttribute('aria-selected', index === currentSlide);
        }
    });
    
    // Announce slide change for screen readers
    const container = document.querySelector('.carousel-container');
    if (container && container.hasAttribute('aria-live')) {
        // Temporarily update aria-live content
        const announcement = document.createElement('div');
        announcement.className = 'visually-hidden';
        announcement.setAttribute('aria-live', 'polite');
        announcement.textContent = `Slide ${currentSlide + 1} of ${totalSlides}`;
        container.appendChild(announcement);
        
        setTimeout(() => {
            container.removeChild(announcement);
        }, 1000);
    }
}

function goToSlide(slideIndex) {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    // Remove active class from current slide and indicator
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    
    // Update current slide
    currentSlide = slideIndex;
    
    // Add active class to new slide and indicator
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
    
    // Update ARIA attributes for accessible version
    slides.forEach((slide, index) => {
        if (slide.hasAttribute('aria-hidden')) {
            slide.setAttribute('aria-hidden', index !== currentSlide);
        }
    });
    
    indicators.forEach((indicator, index) => {
        if (indicator.hasAttribute('aria-selected')) {
            indicator.setAttribute('aria-selected', index === currentSlide);
        }
    });
}

// Keyboard navigation for carousel arrows (accessible version only)
function handleArrowKeydown(event, direction) {
    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        moveCarousel(direction);
    }
}

// Keyboard navigation for carousel indicators (accessible version only)
function handleIndicatorKeydown(event, slideIndex) {
    switch (event.key) {
        case 'Enter':
        case ' ':
            event.preventDefault();
            goToSlide(slideIndex);
            break;
        case 'ArrowLeft':
            event.preventDefault();
            const prevIndicator = slideIndex > 0 ? slideIndex - 1 : totalSlides - 1;
            document.querySelectorAll('.indicator')[prevIndicator].focus();
            break;
        case 'ArrowRight':
            event.preventDefault();
            const nextIndicator = slideIndex < totalSlides - 1 ? slideIndex + 1 : 0;
            document.querySelectorAll('.indicator')[nextIndicator].focus();
            break;
        case 'Home':
            event.preventDefault();
            document.querySelectorAll('.indicator')[0].focus();
            break;
        case 'End':
            event.preventDefault();
            document.querySelectorAll('.indicator')[totalSlides - 1].focus();
            break;
    }
}

// Footer functions (placeholder)
function showPage(page) {
    console.log('Showing page:', page);
    alert(`Navigating to ${page} page`);
}

// Auto-advance carousel (optional - can be disabled for accessibility)
function startCarouselAutoplay() {
    return setInterval(() => {
        moveCarousel(1);
    }, 5000);
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    console.log('Page loaded');
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(event) {
        const dropdown = document.getElementById('rating-dropdown');
        const trigger = document.querySelector('.dropdown-trigger');
        
        if (dropdown && !dropdown.contains(event.target) && !trigger.contains(event.target)) {
            dropdown.classList.remove('show');
            
            if (trigger && trigger.hasAttribute('aria-expanded')) {
                trigger.setAttribute('aria-expanded', 'false');
            }
        }
    });
    
    // Close modal when clicking outside (for accessible version)
    const modal = document.getElementById('movie-modal');
    if (modal) {
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                closeModal();
            }
        });
    }
    
    // Handle escape key globally
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            // Close modal if open
            const modal = document.getElementById('movie-modal');
            if (modal && modal.classList.contains('show')) {
                closeModal();
                return;
            }
            
            // Close dropdown if open
            const dropdown = document.getElementById('rating-dropdown');
            if (dropdown && dropdown.classList.contains('show')) {
                toggleDropdown();
                document.querySelector('.dropdown-trigger').focus();
                return;
            }
        }
    });
    
    // Optional: Start carousel autoplay (commented out for better accessibility)
    // const autoplayInterval = startCarouselAutoplay();
    
    // Pause autoplay on hover/focus (if autoplay is enabled)
    /*
    const carouselContainer = document.querySelector('.carousel-container');
    if (carouselContainer) {
        carouselContainer.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
        carouselContainer.addEventListener('mouseleave', () => startCarouselAutoplay());
        carouselContainer.addEventListener('focusin', () => clearInterval(autoplayInterval));
        carouselContainer.addEventListener('focusout', () => startCarouselAutoplay());
    }
    */
});

// Additional accessibility utilities
function announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.className = 'visually-hidden';
    announcement.setAttribute('aria-live', 'polite');
    announcement.textContent = message;
    
    document.body.appendChild(announcement);
    
    setTimeout(() => {
        document.body.removeChild(announcement);
    }, 1000);
}

// Utility function to check if reduced motion is preferred
function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Disable animations if user prefers reduced motion
if (prefersReducedMotion()) {
    document.documentElement.style.setProperty('--animation-duration', '0.01ms');
    document.documentElement.style.setProperty('--transition-duration', '0.01ms');
}
