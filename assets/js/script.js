        // Timeline accordion
        function toggleTL(card) {
            card.classList.toggle('open');
        }
        // FAQ accordion
        function toggleFaq(qEl) {
            qEl.parentElement.classList.toggle('open');
        }
        // Smooth scroll
        document.querySelectorAll('a[href^="#"]').forEach(a => {
            a.addEventListener('click', e => {
                const t = document.querySelector(a.getAttribute('href'));
                if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
            });
        });
