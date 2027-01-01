# Outfiter Website — 3D Outfit Builder

A luxury black-and-emerald and ivory frontend storefront in the Outfitters style: 36 men's sale products, animated hero product motion, 3D front/back view, search, filters, wishlist, compare, outfit builder, size finder, basket and a demo payment flow. All website text is in English.

## Project Structure

```
outfiter-website/
  index.html        <- main page (HTML)
  css/
    style.css       <- all design and motion (CSS)
  js/
    script.js       <- all behaviour: products, 3D view, basket, payment (JavaScript)
  assets/           <- all product images (front and back)
  README.md         <- this file
```

`index.html` links the CSS and JavaScript like this:

```html
<link rel="stylesheet" href="css/style.css" />
<script src="js/script.js" defer></script>
```

## How to Open in VS Code

1. Extract the zip file; an `outfiter-website` folder will be created.
2. Open VS Code, click **File > Open Folder** and select the `outfiter-website` folder.
3. On the left you will see `index.html`, `css/style.css` and `js/script.js` as separate files. Open whichever file you want to change.
4. To run the website, right-click `index.html` and choose **Open with Live Server** (install the Live Server extension if needed), or simply double-click `index.html` to open it in your browser.

## Notes

- Fonts (Playfair Display and Jost) load from Google Fonts, so they need internet. Without internet the website still works with a standard font. All images are local in `assets/`.
- Payment and orders are a frontend demo only; a real store needs a backend and a payment gateway. Card details are never stored.
- Some back-view photos are representative of the same style and colour, so the shade may vary slightly; this is labelled on the page.
- Colour options only appear where a real photo of that colour exists.
