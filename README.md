# Fruit Shop Landing Page

This project is a simple fruit-themed landing page built with HTML and CSS. It includes a hero section, about section, service section, and contact section with icon-based social/contact links.

## Project Structure

- `index.html` — the main page structure and content
- `style.css` — all styling for the page
- `Image/` — local image assets used in the project
- `Demo/` — demo or preview folder for screenshots, mockups, or reference files

## HTML Links and Navigation

In the HTML file, links are created using the `a` tag:

```html
<a href="#shop">Shop</a>
```

### What this means

- `href="#shop"` tells the browser to jump to the section with `id="shop"` on the same page.
- The `#` symbol is used for internal page navigation.
- This is why the menu items move smoothly to each section when clicked.

Example:

```html
<li><a href="#about">About</a></li>
```

This links to:

```html
<section id="about">...</section>
```

This is a common HTML technique for single-page websites.

## CSS Imports

The CSS file imports Google Fonts and Font Awesome icons.

### Google Fonts

```css
@import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,400;0,500;0,600;0,800;1,600&display=swap");
@import url("https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap");
@import url("https://fonts.googleapis.com/css2?family=Poppins&display=swap");
```

These lines load custom fonts so the page has a more modern and clean design.

### Font Awesome

The HTML also imports Font Awesome for icons:

```html
<link
  rel="stylesheet"
  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/css/all.min.css"
/>
```

This gives access to icons such as:

- Telegram
- Facebook Messenger
- Phone

Example usage:

```html
<i class="fa-brands fa-telegram"></i>
```

## Demo Folder

The `Demo/` folder is included to store a preview or demonstration version of the project. It can contain:

- screenshots
- mockups
- exported design previews
- sample images for presentation

This helps show how the page looks before or after final adjustments.

## How to Run the Project

1. Open the project folder.
2. Double-click `index.html` in your file explorer, or
3. Open it in a browser using VS Code Live Server / a local browser.

## Notes

- The project is static HTML/CSS only.
- No backend or database is required.
- It is designed to be lightweight and easy to customize.

## Author

This project was created for a fruit shop / organic landing page design.
