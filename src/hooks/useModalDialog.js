import { useLayoutEffect, useRef } from "react";

/**
 * Opens a <dialog> over the page for as long as the component is mounted. The
 * browser's own dialog keeps focus inside, closes on Escape and returns focus
 * afterwards. Spread the result onto the <dialog>.
 */
export default function useModalDialog(onClose) {
  const dialogRef = useRef(null);

  // A layout effect, so the dialog closes while it is still in the page.
  // Otherwise the browser cannot hand focus back.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const { overflow } = document.body.style;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      dialog.close();
    };
  }, []);

  return {
    ref: dialogRef,
    // Escape closes the dialog itself; this tells the page about it.
    onClose: () => {
      if (dialogRef.current && !dialogRef.current.open) onClose();
    },
  };
}
