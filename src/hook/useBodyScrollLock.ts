import { useEffect } from "react";

const useBodyScrollLock = (isOpen: boolean = false) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);
};

export default useBodyScrollLock;
