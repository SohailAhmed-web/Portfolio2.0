import { useEffect, useState } from 'react';

export const useScrollSpy = (sections) => {
  const [active, setActive] = useState('home');
  const [visible, setVisible] = useState({});

  useEffect(() => {
    const handler = () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 100 && rect.bottom >= 100) setActive(id);
        if (rect.top < window.innerHeight * 0.8)
          setVisible((v) => ({ ...v, [id]: true }));
      });
    };
    window.addEventListener('scroll', handler);
    handler();
    return () => window.removeEventListener('scroll', handler);
  }, [sections]);

  return { active, visible };
};
