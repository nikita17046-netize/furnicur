import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const useCounters = () => {
  const location = useLocation();

  useEffect(() => {
    const counters = document.querySelectorAll('.counter');
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        const step = Math.ceil(target / 60);
        let val = 0;
        const tick = setInterval(() => {
          val = Math.min(val + step, target);
          el.textContent = val >= 1000 ? (val / 1000).toFixed(0) + 'K+' : val + '+';
          if (val >= target) clearInterval(tick);
        }, 25);
        counterObserver.unobserve(el);
      });
    }, { threshold: 0.5 });
    
    counters.forEach(c => counterObserver.observe(c));

    return () => {
      counterObserver.disconnect();
    };
  }, [location.pathname]);
};

export default useCounters;
