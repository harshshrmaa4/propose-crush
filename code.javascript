const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const response = document.getElementById('response');

yesBtn.addEventListener('click', () => {
    response.textContent = "Yay! I love you! 💖";
    response.style.display = 'block';
    confetti(); // Trigger confetti
});

noBtn.addEventListener('click', () => {
    response.textContent = "Are you sure? Think again! 😢";
    response.style.display = 'block';
    // Make "No" button move away on hover for fun
    noBtn.addEventListener('mouseover', () => {
        const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
        const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
        noBtn.style.position = 'absolute';
        noBtn.style.left = `${x}px`;
        noBtn.style.top = `${y}px`;
    });
});
