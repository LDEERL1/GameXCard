document.getElementById('signup-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = this.querySelector('input[type="text"]').value.trim();
    const email = this.querySelector('input[type="email"]').value.trim();

    if (!name || !email) {
        alert('Пожалуйста, заполните все поля!');
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert('Пожалуйста, введите корректный email!');
        return;
    }

    alert('Спасибо за заявку! Мы свяжемся с вами, когда карта будет готова.');
    this.reset();
});
document.querySelector('.burger-menu').addEventListener('click', function() {
    document.querySelector('.menu').classList.toggle('active');
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault(); 
        const targetId = this.getAttribute('href'); 
        const targetElement = document.querySelector(targetId); 

        if (targetElement) {
        
            const offset = window.innerHeight / 2 - targetElement.offsetHeight / 2;
            const targetPosition = targetElement.offsetTop - offset;

            // Плавная прокрутка
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

particlesJS("particles-js", {
  particles: {
    number: { value: 50 },
    color: { value: "#FF6B00" },
    shape: { type: "circle" },
    size: { value: 3 },
    move: { speed: 2 }
  }
});

AOS.init();

