import { useState, useEffect } from "react";

export default function useScroll(offset = 80) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return {
    scrollY,
    isScrolled: scrollY > offset,
  };
}
