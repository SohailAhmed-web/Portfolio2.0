import { useEffect, useState, useRef } from 'react';

export const useTypingEffect = (texts, speed = 100, delay = 2000) => {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const currentText = texts[index];
    
    const handleTyping = () => {
      if (!isDeleting) {
        // Typing forward
        if (text.length < currentText.length) {
          setText(currentText.slice(0, text.length + 1));
          timeoutRef.current = setTimeout(handleTyping, speed);
        } else {
          // Finished typing, wait before deleting
          timeoutRef.current = setTimeout(() => {
            setIsDeleting(true);
          }, delay);
        }
      } else {
        // Deleting
        if (text.length > 0) {
          setText(currentText.slice(0, text.length - 1));
          timeoutRef.current = setTimeout(handleTyping, speed / 2);
        } else {
          // Finished deleting, move to next text
          setIsDeleting(false);
          setIndex((prev) => (prev + 1) % texts.length);
        }
      }
    };

    timeoutRef.current = setTimeout(handleTyping, speed);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [text, isDeleting, index, texts, speed, delay]);

  return text;
};
