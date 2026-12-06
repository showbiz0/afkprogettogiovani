// Font Awesome icons as inline SVG, so the site doesn't load the whole icon font and CSS.
// Use as: <i class={name} set:html={icon(name)} />, where name is e.g. "fa-solid fa-clock".
// To use a new icon, import it below and add it to `icons`.
import {
    faBook,
    faCalendar,
    faChevronRight,
    faCircleChevronLeft,
    faCircleChevronRight,
    faClock,
    faCreditCard,
    faEuroSign,
    faFaceLaughWink,
    faHeart,
    faLocationDot,
    faMasksTheater,
    faPeopleGroup,
    faXmark,
    faGlobe,
    faEnvelope,
    faTicket,
    faLink,
} from '@fortawesome/free-solid-svg-icons';
import {
    faInstagram,
    faFacebook,
    faYoutube,
    faTiktok,
    faWhatsapp,
} from '@fortawesome/free-brands-svg-icons';
import type { IconDefinition } from '@fortawesome/free-solid-svg-icons';

const icons: Record<string, IconDefinition> = {
    'fa-solid fa-book': faBook,
    'fa-solid fa-calendar': faCalendar,
    'fa-solid fa-chevron-right': faChevronRight,
    'fa-solid fa-circle-chevron-left': faCircleChevronLeft,
    'fa-solid fa-circle-chevron-right': faCircleChevronRight,
    'fa-solid fa-clock': faClock,
    'fa-solid fa-credit-card': faCreditCard,
    'fa-solid fa-euro-sign': faEuroSign,
    'fa-solid fa-face-laugh-wink': faFaceLaughWink,
    'fa-solid fa-heart': faHeart,
    'fa-solid fa-location-dot': faLocationDot,
    'fa-solid fa-masks-theater': faMasksTheater,
    'fa-solid fa-people-group': faPeopleGroup,
    'fa-solid fa-xmark': faXmark,
    'fa-solid fa-globe': faGlobe,
    'fa-solid fa-envelope': faEnvelope,
    'fa-solid fa-ticket': faTicket,
    'fa-solid fa-link': faLink,
    'fa-brands fa-instagram': faInstagram,
    'fa-brands fa-facebook': faFacebook,
    'fa-brands fa-youtube': faYoutube,
    'fa-brands fa-tiktok': faTiktok,
    'fa-brands fa-whatsapp': faWhatsapp,
};

export function icon(name: string): string {
    const definition = icons[name.trim()];
    if (!definition) {
        throw new Error(`Icon "${name}" is not in src/icons.ts: import it there first.`);
    }
    const [width, height, , , path] = definition.icon;
    const d = Array.isArray(path) ? path.join(' ') : path;
    return `<svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" aria-hidden="true" focusable="false"><path fill="currentColor" d="${d}"/></svg>`;
}
