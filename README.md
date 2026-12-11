# Community Wellbeing Hub – Website Prototype (505IT)

## How to view
1. Unzip the folder.
2. Open `index.html` in any modern browser (Chrome, Edge, Firefox, Safari).
   No installation or server is needed.
3. To see the mobile layout, make the browser window narrow or use
   DevTools device mode (F12, then the phone icon).

## Pages
| Page | What to try |
|------|-------------|
| `index.html` | Homepage: intro and service category cards |
| `services.html` | Service directory grouped by category |
| `events.html` | Event listing: use the filter buttons, then "Book a place" |
| `booking.html` | 3-step booking wizard: try leaving fields empty to see errors |
| `news.html` | Community news and success stories |
| `contact.html` | Urgent help info and contact form |

## Implemented UI design
- Card-based layout (CSS Grid) for services, events and news
- Hamburger menu on screens under 768px
- Multi-step (wizard) booking form with progress indicator

## Technologies
HTML5, CSS3 (Grid, Flexbox, custom properties, media queries), vanilla JavaScript.
No frameworks. Forms are front-end only; no data is stored or sent.

## Accessibility features
Skip link, semantic landmarks, labelled form fields, inline error messages,
visible focus outlines, 44px touch targets, ARIA for the menu, filters and wizard,
WCAG AA colour contrast.
