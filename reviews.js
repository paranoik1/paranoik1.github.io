let reviews = [];
let currentIndex = 0;

async function loadReviews() {
    try {
        const response = await fetch('reviews.json');
        if (!response.ok) throw new Error('Файл не найден');
        reviews = await response.json();
        renderSlider();
    } catch (error) {
        console.error('Ошибка загрузки отзывов:', error);
        document.getElementById('sliderError').style.display = 'block';
    }
}

function renderSlider() {
    const track = document.getElementById('sliderTrack');
    track.innerHTML = '';

    reviews.forEach(review => {
        const slide = document.createElement('div');
        slide.className = 'review-slide';
        slide.innerHTML = `
        <div class="review-author">${review.author}</div>
        <div class="review-date">${review.date}</div>
        <p>${review.text}</p>
        `;
        track.appendChild(slide);
    });

    updateSlider();
}

function updateSlider() {
    const track = document.getElementById('sliderTrack');
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
}

document.addEventListener('DOMContentLoaded', () => {
    loadReviews();

    document.querySelector('.slider-btn.prev').addEventListener('click', () => {
        if (reviews.length === 0) return;
        currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
        updateSlider();
    });

    document.querySelector('.slider-btn.next').addEventListener('click', () => {
        if (reviews.length === 0) return;
        currentIndex = (currentIndex + 1) % reviews.length;
        updateSlider();
    });
});

