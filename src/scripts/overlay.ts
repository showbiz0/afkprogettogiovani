// Shared behaviour for the full-screen overlays (event popup, photo lightbox):
// open/close, Escape to close, click outside the content to close,
// keep keyboard focus inside while open, and give focus back when closed.

const FOCUSABLE = 'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

export function createOverlay(overlay: HTMLElement, closeButton: HTMLElement, display = 'block') {
    let opener: HTMLElement | null = null;

    function isOpen() {
        return overlay.style.display === display;
    }

    function open(from?: HTMLElement) {
        opener = from ?? (document.activeElement as HTMLElement | null);
        overlay.style.display = display;
        overlay.setAttribute('aria-hidden', 'false');
        closeButton.focus();
    }

    function close() {
        if (!isOpen()) return;
        overlay.style.display = 'none';
        overlay.setAttribute('aria-hidden', 'true');
        opener?.focus();
    }

    closeButton.addEventListener('click', close);

    // A click on the dark background (not on the content) closes it.
    overlay.addEventListener('click', (event) => {
        if (event.target === overlay) close();
    });

    document.addEventListener('keydown', (event) => {
        if (!isOpen()) return;
        if (event.key === 'Escape') {
            close();
        } else if (event.key === 'Tab') {
            const items = [...overlay.querySelectorAll<HTMLElement>(FOCUSABLE)];
            if (items.length === 0) return;
            const first = items[0];
            const last = items[items.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    });

    overlay.setAttribute('aria-hidden', 'true');
    return { open, close };
}
