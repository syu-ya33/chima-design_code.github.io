const rows = document.querySelectorAll('.row');
    const railFill = document.getElementById('railFill');
    const timeline = document.querySelector('.timeline');

    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
        }
      });
    }, { threshold: 0.25 });

    rows.forEach(r => io.observe(r));

    function updateRail() {
      const rect = timeline.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height;
      const scrolled = Math.min(Math.max(vh * 0.7 - rect.top, 0), total);
      const pct = total > 0 ? (scrolled / total) * 100 : 0;
      railFill.style.height = pct + '%';
    }

    window.addEventListener('scroll', updateRail);
    window.addEventListener('resize', updateRail);
    updateRail();