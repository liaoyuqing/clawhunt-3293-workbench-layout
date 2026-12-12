import { useEffect, useState } from 'react';

function readWidth(): number {
  if (typeof window === 'undefined') return 1440;
  return window.innerWidth;
}

/** 视口宽度（px）。订阅 resize，浏览器与 jsdom 都可用。 */
export function useViewportWidth(): number {
  const [width, setWidth] = useState<number>(readWidth);

  useEffect(() => {
    const handleResize = () => setWidth(readWidth());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return width;
}
