import { BookAPI } from './api.js';
import { createBookCard } from './bookcard.js';


export const CarouselModule = (() => {
    const init = async () => {
        await setupCarousels();
    };
    
    const setupCarousels = async () => {
        const containers = document.querySelectorAll('.best-seller .container');
        
        const books = await BookAPI.getBooks(); 
        console.log(' Книги для карусели:', books.length);
        
        containers.forEach(container => {
            setupSingleCarousel(container, books);
        });
    };
    
    const setupSingleCarousel = (container, books) => {        
        let track = container.querySelector('.carousel-track');
        if (!track) {
            track = document.createElement('div');
            track.className = 'carousel-track';
            container.appendChild(track);
        }
        
        track.innerHTML = books.map(book => createBookCard(book)).join('');
        
        const slides = track.querySelectorAll('.book-card');
        let currentGroup = 0;
        let cardsPerView = calculateCardsPerView();
        
        const prevButton = document.createElement('button');
        prevButton.className = 'carousel-prev';
        prevButton.innerHTML = '<';
        
        const nextButton = document.createElement('button');
        nextButton.className = 'carousel-next';
        nextButton.innerHTML = '>';
        
        container.appendChild(prevButton);
        container.appendChild(nextButton);
        
        showCurrentGroup();
        
        prevButton.addEventListener('click', () => {
            if (currentGroup > 0) {
                currentGroup--;
                showCurrentGroup();
            }
        });
        
        nextButton.addEventListener('click', () => {
            const totalGroups = Math.ceil(slides.length / cardsPerView);
            if (currentGroup < totalGroups - 1) {
                currentGroup++;
                showCurrentGroup();
            }
        });
        
        function calculateCardsPerView() {
            if (slides.length === 0) return 1;
            
            const cardWidth = slides[0].offsetWidth || 200;
            const containerWidth = container.offsetWidth;
            const gap = 20;
            
            const cardsThatFit = Math.floor(containerWidth / (cardWidth + gap));
            return Math.max(1, cardsThatFit);
        }
        
        function showCurrentGroup() {
            const totalGroups = Math.ceil(slides.length / cardsPerView);
            
            slides.forEach(slide => {
                slide.style.display = 'none';
            });
            
            const startIndex = currentGroup * cardsPerView;
            const endIndex = startIndex + cardsPerView - 1;
            
            slides.forEach((slide, index) => {
                if (index >= startIndex && index <= endIndex) {
                    slide.style.display = 'block';
                }
            });
            
            prevButton.style.display = currentGroup === 0 ? 'none' : 'block';
            nextButton.style.display = currentGroup === totalGroups - 1 ? 'none' : 'block';
        }
        
        window.addEventListener('resize', () => {
            cardsPerView = calculateCardsPerView();
            showCurrentGroup();
        });
    };
    
    return { init };
})();