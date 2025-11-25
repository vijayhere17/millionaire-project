import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.history.scrollRestoration = "manual"; // prevents browser restore
    window.scrollTo(0, 0); // always scroll to top
  }, [pathname]);

  return null;
}
