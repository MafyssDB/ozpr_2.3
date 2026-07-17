document.addEventListener('DOMContentLoaded', function() {

    const images = [
        './img/images_1.jpeg',
        './img/images_2.jpeg',
        './img/images_3.jpeg',
        './img/images_4.jpeg',
    ];

    let currentIndex = 0;

    const currentImage = document.getElementById('current-image');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const imageCounter = document.getElementById('image-counter');


    function updateSlider() {
        currentImage.src = images[currentIndex];
        imageCounter.textContent = `Изображение ${currentIndex + 1} из ${images.length}`;
    }

    function showNextImage() {
        currentIndex = (currentIndex + 1) % images.length;
        updateSlider();
    }

    function showPrevImage() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        updateSlider();
    }

    nextBtn.addEventListener('click', showNextImage);
    prevBtn.addEventListener('click', showPrevImage);

    updateSlider();
});