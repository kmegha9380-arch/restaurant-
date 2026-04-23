// Smooth Scroll for Navbar Links
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Order Button Action
function orderNow() {
    const menuSection = document.querySelector('#menu');
    menuSection.scrollIntoView({ behavior: 'smooth' });
}

// Contact Form Validation
function submitForm() {
    const name = document.querySelector('input[type="text"]').value.trim();
    const email = document.querySelector('input[type="email"]').value.trim();
    const message = document.querySelector('textarea').value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill all fields!");
        return false;
    }

    if (!email.includes("@")) {
        alert("Enter a valid email!");
        return false;
    }

    alert("Message sent successfully!");
    return false; // prevent actual submission
}

// Navbar Active Link Highlight on Scroll
window.addEventListener('scroll', () => {
    let sections = document.querySelectorAll('section');
    let navLinks = document.querySelectorAll('nav ul li a');

    sections.forEach(section => {
        let top = window.scrollY;
        let offset = section.offsetTop - 100;
        let height = section.offsetHeight;
        let id = section.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                document.querySelector(`nav ul li a[href="#${id}"]`).classList.add('active');
            });
        }
    });
});

// Scroll Animation (Fade In Effect)
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = "translateY(0)";
        }
    });
});

document.querySelectorAll('.item, section').forEach(el => {
    el.style.opacity = 0;
    el.style.transform = "translateY(50px)";
    el.style.transition = "all 0.6s ease";
    observer.observe(el);
});