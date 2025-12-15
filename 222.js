document.addEventListener('DOMContentLoaded', function() {

    const starsContainer = document.createElement('div');
    starsContainer.className = 'stars-container';
    document.body.appendChild(starsContainer);

    function createStars(count) {
        for (let i = 0; i < count; i++) {
            const star = document.createElement('div');
            star.className = 'star';

            const size = Math.random() * 4 + 1;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;

            star.style.left = `${Math.random() * 100}%`;
            star.style.top = `${Math.random() * 100}%`;

            const duration = Math.random() * 4 + 2;
            star.style.animationDuration = `${duration}s`;

            star.style.animationDelay = `${Math.random() * 5}s`;

            starsContainer.appendChild(star);
        }
    }

    createStars(100);

    const gifContainer = document.getElementById('neymar-gif');

    const loadingText = document.createElement('p');
    loadingText.textContent = '正在加载内马尔精彩动图...';
    loadingText.style.color = '#666';
    loadingText.style.marginBottom = '10px';
    gifContainer.appendChild(loadingText);

    const neymarGif = document.createElement('img');
    neymarGif.src = '1.jpg';
    neymarGif.alt = '内马尔足球精彩瞬间';
    neymarGif.style.maxWidth = '600px';
    neymarGif.onload = function() {
        gifContainer.removeChild(loadingText);
    };

    neymarGif.onerror = function() {
        gifContainer.removeChild(loadingText);
        const errorText = document.createElement('p');
        errorText.textContent = '动图加载失败，请刷新页面重试！';
        errorText.style.color = '#e74c3c';
        gifContainer.appendChild(errorText);
    };

    gifContainer.appendChild(neymarGif);
});