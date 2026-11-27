# Fruit Shop Landing Page

A static fruit shop landing page built with HTML, CSS, and vanilla JavaScript.
It features a fruit-themed hero, About and Services sections, and a Contact
section. 

Demo Link: https://fruit-shop-landing-pages.vercel.app/

## Features

- Smooth in-page navigation between Shop, About, Service, and Contact.
- Sticky, translucent header with a blurred background.
- Active navigation link updates as you scroll through the sections.
- Green text and an underline highlight the active navigation item.
- Local hero background image and Font Awesome contact icons.

## Project Structure

- `index.html` — page structure and content; loads the stylesheet and script.
- `style.css` — layout, colors, header blur, and navigation active-state styles.
- `index.js` — uses `IntersectionObserver` to track the visible section and
  update the active navigation link.
- `Image/backgroundimage.jpg` — hero section background image.

## Run Locally

Open `index.html` in a browser, or use VS Code Live Server to serve the project
locally. No package installation or build step is required.

Google Fonts and Font Awesome are loaded from external services, so an internet
connection is needed for those fonts and icons.
