import { useEffect, useState } from "react";
export function useRoute() {
  const [path, setPath] = useState(() => window.location.pathname);
  useEffect(() => {
    const handlePopState = () => {
      setPath(window.location.pathname);
    };
    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);
  function navigate(newPath) {
    if (newPath === window.location.pathname) {
      return;
    }
    window.history.pushState({}, "", newPath);
    setPath(newPath);
  }
  return { path, navigate };
}
