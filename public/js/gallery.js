/**
 * BELLA VISTA RESTAURANT - GALLERY SYSTEM
 * Image Gallery with Filtering and Lightbox
 */

// Gallery state
const GallerySystem = {
    currentFilter: 'all',
    currentImageIndex: 0,
    images: [],
    filteredImages: []
};

// Initialize gallery
document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('.gallery-grid')) {
        initializeGallery();
    }
});

function initializeGallery() {
    initializeFilters();
    initializeLightbox();
    collectImages();
    
    console.log('Gallery System - Initialized');
}

/**
 * Filter Management
 */
function initializeFilters() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const filter = this.dataset.filter;
            applyFilter(filter);
            
            // Update tab states
            filterTabs.forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            
            this.classList.add('active');
            this.setAttribute('aria-selected', 'true');
            
            GallerySystem.currentFilter = filter;
        });
    });
}

function applyFilter(filter) {
    const galleryItems = document.querySelectorAll('.gallery-item');
    let visibleCount = 0;
    
    galleryItems.forEach(item => {
        const category = item.dataset.category;
        
        if (filter === 'all' || category === filter) {
            item.classList.remove('hidden');
            item.style.display = 'block';
            visibleCount++;
        } else {
            item.classList.add('hidden');
            item.style.display = 'none';
        }
    });
    
    // Update filtered images array for lightbox
    updateFilteredImages(filter);
    
    // Announce results to screen readers
    if (window.announceToScreenReader) {
        const categoryName = filter === 'all' ? 'all categories' : filter;
        window.announceToScreenReader(`Showing ${visibleCount} images from ${categoryName}`);
    }
}

function updateFilteredImages(filter) {
    if (filter === 'all') {
        GallerySystem.filteredImages = [...GallerySystem.images];
    } else {
        GallerySystem.filteredImages = GallerySystem.images.filter(img => img.category === filter);
    }
}

/**
 * Image Collection
 */
function collectImages() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    GallerySystem.images = [];
    
    galleryItems.forEach((item, index) => {
        const imageElement = item.querySelector('.gallery-image');
        const title = item.querySelector('h3')?.textContent || 'Image';
        const description = item.querySelector('p')?.textContent || '';
        const category = item.dataset.category || 'all';
        
        // Extract background image URL
        let imageUrl = '';
        const backgroundImage = window.getComputedStyle(imageElement).backgroundImage;
        const urlMatch = backgroundImage.match(/url\(['"]?(.*?)['"]?\)/);
        if (urlMatch) {
            imageUrl = urlMatch[1];
        }
        
        GallerySystem.images.push({
            id: index,
            url: imageUrl,
            title: title,
            description: description,
            category: category,
            element: item
        });
    });
    
    GallerySystem.filteredImages = [...GallerySystem.images];
}

/**
 * Lightbox Management
 */
function initializeLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    
    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', prevImage);
    }
    
    if (lightboxNext) {
        lightboxNext.addEventListener('click', nextImage);
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (lightbox && lightbox.style.display !== 'none') {
            switch (e.key) {
                case 'Escape':
                    closeLightbox();
                    break;
                case 'ArrowLeft':
                    prevImage();
                    break;
                case 'ArrowRight':
                    nextImage();
                    break;
            }
        }
    });
    
    // Close lightbox when clicking on backdrop
    if (lightbox) {
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }
}

function openLightbox(buttonElement) {
    const galleryItem = buttonElement.closest('.gallery-item');
    const imageIndex = Array.from(document.querySelectorAll('.gallery-item')).indexOf(galleryItem);
    
    // Find the index in filtered images
    const originalImage = GallerySystem.images[imageIndex];
    const filteredIndex = GallerySystem.filteredImages.findIndex(img => img.id === originalImage.id);
    
    if (filteredIndex !== -1) {
        showLightboxImage(filteredIndex);
    }
}

function showLightboxImage(index) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDescription = document.getElementById('lightbox-description');
    
    if (!lightbox || !lightboxImage || index < 0 || index >= GallerySystem.filteredImages.length) {
        return;
    }
    
    const image = GallerySystem.filteredImages[index];
    GallerySystem.currentImageIndex = index;
    
    // Update lightbox content
    lightboxImage.src = image.url;
    lightboxImage.alt = image.title;
    lightboxTitle.textContent = image.title;
    lightboxDescription.textContent = image.description;
    
    // Show lightbox
    lightbox.style.display = 'flex';
    lightbox.setAttribute('aria-hidden', 'false');
    
    // Focus on close button for accessibility
    const closeButton = lightbox.querySelector('.lightbox-close');
    if (closeButton) {
        closeButton.focus();
    }
    
    // Update navigation button states
    updateNavigationButtons();
    
    // Announce to screen readers
    if (window.announceToScreenReader) {
        window.announceToScreenReader(`Viewing image ${index + 1} of ${GallerySystem.filteredImages.length}: ${image.title}`);
    }
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    
    if (lightbox) {
        lightbox.style.display = 'none';
        lightbox.setAttribute('aria-hidden', 'true');
        
        // Return focus to the view button that opened the lightbox
        const currentImage = GallerySystem.filteredImages[GallerySystem.currentImageIndex];
        if (currentImage && currentImage.element) {
            const viewButton = currentImage.element.querySelector('.view-btn');
            if (viewButton) {
                viewButton.focus();
            }
        }
    }
}

function nextImage() {
    const nextIndex = (GallerySystem.currentImageIndex + 1) % GallerySystem.filteredImages.length;
    showLightboxImage(nextIndex);
}

function prevImage() {
    const prevIndex = (GallerySystem.currentImageIndex - 1 + GallerySystem.filteredImages.length) % GallerySystem.filteredImages.length;
    showLightboxImage(prevIndex);
}

function updateNavigationButtons() {
    const prevButton = document.querySelector('.lightbox-prev');
    const nextButton = document.querySelector('.lightbox-next');
    const totalImages = GallerySystem.filteredImages.length;
    
    if (totalImages <= 1) {
        if (prevButton) prevButton.style.display = 'none';
        if (nextButton) nextButton.style.display = 'none';
    } else {
        if (prevButton) {
            prevButton.style.display = 'block';
            prevButton.setAttribute('aria-label', `Previous image (${GallerySystem.currentImageIndex} of ${totalImages})`);
        }
        if (nextButton) {
            nextButton.style.display = 'block';
            nextButton.setAttribute('aria-label', `Next image (${GallerySystem.currentImageIndex + 2} of ${totalImages})`);
        }
    }
}

/**
 * Image Loading and Error Handling
 */
function preloadImage(url) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error(`Failed to load image: ${url}`));
        img.src = url;
    });
}

function handleImageError(imageElement) {
    const placeholder = document.createElement('div');
    placeholder.className = 'image-placeholder';
    placeholder.innerHTML = `
        <div class="placeholder-content">
            <span class="placeholder-icon">📷</span>
            <p>Image not available</p>
        </div>
    `;
    
    // Replace the image with placeholder
    imageElement.parentNode.replaceChild(placeholder, imageElement);
}

/**
 * Lazy Loading for Gallery Images
 */
function initializeLazyLoading() {
    const galleryImages = document.querySelectorAll('.gallery-image');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const imageElement = entry.target;
                    loadGalleryImage(imageElement);
                    imageObserver.unobserve(imageElement);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '50px'
        });
        
        galleryImages.forEach(image => {
            imageObserver.observe(image);
        });
    } else {
        // Fallback for browsers without Intersection Observer
        galleryImages.forEach(loadGalleryImage);
    }
}

function loadGalleryImage(imageElement) {
    const backgroundImage = window.getComputedStyle(imageElement).backgroundImage;
    const urlMatch = backgroundImage.match(/url\(['"]?(.*?)['"]?\)/);
    
    if (urlMatch) {
        const imageUrl = urlMatch[1];
        
        preloadImage(imageUrl)
            .then(() => {
                imageElement.classList.add('loaded');
            })
            .catch(() => {
                handleImageError(imageElement);
            });
    }
}

/**
 * Gallery Statistics and Info
 */
function getGalleryStats() {
    const stats = {
        total: GallerySystem.images.length,
        categories: {},
        visible: GallerySystem.filteredImages.length
    };
    
    GallerySystem.images.forEach(image => {
        if (!stats.categories[image.category]) {
            stats.categories[image.category] = 0;
        }
        stats.categories[image.category]++;
    });
    
    return stats;
}

function displayGalleryInfo() {
    const stats = getGalleryStats();
    console.log('Gallery Statistics:', stats);
    
    // Could be used to show gallery information to users
    if (window.announceToScreenReader) {
        window.announceToScreenReader(`Gallery contains ${stats.total} images across ${Object.keys(stats.categories).length} categories`);
    }
}

// Initialize lazy loading when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('.gallery-grid')) {
        setTimeout(initializeLazyLoading, 100);
    }
});

// Export for global access
window.GallerySystem = GallerySystem;