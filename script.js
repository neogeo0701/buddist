document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.script-section');
    const body = document.body;

    // Set initial state
    body.className = 'state-intro';

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.4
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add active class to the visible section
                sections.forEach(sec => sec.classList.remove('active'));
                entry.target.classList.add('active');

                // Get the data-step attribute to trigger CSS animations
                const step = entry.target.getAttribute('data-step');
                if (step) {
                    body.className = `state-${step}`;
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });
});
