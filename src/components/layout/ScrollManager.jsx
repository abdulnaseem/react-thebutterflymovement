import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/**
 * New pages open at the top, and links such as /#programmes go to their
 * section. Back and Forward are left to the browser. A link can opt out with
 * `state={{ keepScroll: true }}`, as gallery photographs do.
 */
export default function ScrollManager() {
  const { key, pathname, hash, state } = useLocation();
  const keepScroll = Boolean(state?.keepScroll);
  const navigationType = useNavigationType();

  useEffect(() => {
    if (keepScroll) return;
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else if (navigationType !== "POP") {
      window.scrollTo(0, 0);
    }
  }, [key, pathname, hash, keepScroll, navigationType]);

  return null;
}
