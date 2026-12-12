import { useEffect, useRef } from "react";

const useOutsideClick = (callback: () => void) => {
  const elementRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        elementRef.current &&
        !elementRef.current.contains(e.target as Node)
      ) {
        callback();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [callback]);

  return elementRef;
};

export default useOutsideClick;
