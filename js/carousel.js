document.addEventListener('DOMContentLoaded', function() {
    const carouselContainers = document.querySelectorAll('.best-seller .container');
    
    carouselContainers.forEach(container => {
        const track = container.querySelector('.carousel-track');
        const slides = container.querySelectorAll('.carousel-track .book-card');
        const dotsContainer = container.querySelector('.carousel-dots');
        
        if (!track || slides.length === 0) return;
        
        let currentGroup = 0;
        let cardsPerGroup = calculateCardsPerGroup();
        let dots;
        
        function calculateCardsPerGroup() {
            const cardWidth = slides[0].offsetWidth;
            const gap = 40;
            const containerWidth = track.parentElement.offsetWidth;
            
            const cardsThatFit = Math.floor(containerWidth / (cardWidth + gap));
            return Math.max(1, cardsThatFit);
        }
        
        function createDots() {
            dotsContainer.innerHTML = '';
            
            const totalGroups = Math.ceil(slides.length / cardsPerGroup);
            
            for (let i = 0; i < totalGroups; i++) {
                const dot = document.createElement('button');
                dot.className = 'carousel-dot';
                dot.innerHTML = '•';
                dot.addEventListener('click', () => {
                    currentGroup = i;
                    updateCarousel();
                });
                dotsContainer.appendChild(dot);
            }
            
            dots = dotsContainer.querySelectorAll('.carousel-dot');
        }
        
        function updateCarousel() {
            slides.forEach((slide, index) => {
                const startIndex = currentGroup * cardsPerGroup;
                const endIndex = startIndex + cardsPerGroup - 1;
                
                slide.style.display = (index >= startIndex && index <= endIndex) ? 'block' : 'none';
            });

            if (dots) {
                dots.forEach((dot, index) => {
                    dot.classList.toggle('active', index === currentGroup);
                });
            }
        }
        
        function handleResize() {
            cardsPerGroup = calculateCardsPerGroup();
            createDots();
            updateCarousel();
        }
        
        createDots();
        updateCarousel();
        window.addEventListener('resize', handleResize);
    });
});