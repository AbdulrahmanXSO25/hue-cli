import { useState, useEffect } from "react";

const queries = {
  mobile: "(max-width: 639px)",
  tablet: "(min-width: 640px) and (max-width: 1023px)",
  laptop: "(min-width: 1024px) and (max-width: 1919px)",
  desktop: "(min-width: 1920px)",
};

export default function useResponsive() {
  const [state, setState] = useState(() => {
    if (typeof window === "undefined") return { mobile: true, tablet: false, laptop: false, desktop: false, breakpoint: "mobile" };
    const mobile = window.matchMedia(queries.mobile).matches;
    const tablet = window.matchMedia(queries.tablet).matches;
    const laptop = window.matchMedia(queries.laptop).matches;
    const desktop = window.matchMedia(queries.desktop).matches;
    return {
      mobile,
      tablet,
      laptop,
      desktop,
      breakpoint: mobile ? "mobile" : tablet ? "tablet" : laptop ? "laptop" : "desktop",
    };
  });

  useEffect(() => {
    const mqls = Object.entries(queries).map(([key, q]) => {
      const mql = window.matchMedia(q);
      const handler = () => {
        const mobile = window.matchMedia(queries.mobile).matches;
        const tablet = window.matchMedia(queries.tablet).matches;
        const laptop = window.matchMedia(queries.laptop).matches;
        const desktop = window.matchMedia(queries.desktop).matches;
        setState({
          mobile,
          tablet,
          laptop,
          desktop,
          breakpoint: mobile ? "mobile" : tablet ? "tablet" : laptop ? "laptop" : "desktop",
        });
      };
      mql.addEventListener("change", handler);
      return () => mql.removeEventListener("change", handler);
    });

    return () => mqls.forEach((cleanup) => cleanup());
  }, []);

  return state;
}
