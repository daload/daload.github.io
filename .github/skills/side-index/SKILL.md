---
name: side-index
description: Apply the Side Index aesthetic to personal portfolios and project sites. Use when the user asks for Side Index or for a light Cyberbougie and Neo-VectorHeart design with rounded navigation, open content, and restrained lime accents.
---

# Side Index

Side Index takes precise typography and clean surfaces from [Cyberbougie](https://cari.institute/aesthetics/cyberbougie). It takes sharp contrast and directional accents from [Neo-VectorHeart](https://cari.institute/aesthetics/neo-vectorheart). Put the visual energy into navigation and actions, not decorative graphics.

## Apply the design

1. Inspect the site's pages, content, and interactions. Preserve routes, wording, and working forms unless the user asks for a change.
2. Give the main content an open canvas. Put the navigation inside one softly rounded panel. Keep it on the left at wide widths and place it above the content on narrow screens. Mark the current page with `aria-current="page"`.
3. Use a system sans-serif for prose and large, closely spaced headings. Use monospace for navigation numbers and short metadata. Use northeast arrows for external links, not as background decoration.
4. Start with the palette below. Use lime for the current page and primary actions. Use dark olive for links and focus outlines. Keep body text and long sections neutral.
5. Use real portraits and project images when they support the content. Skip decorative hero art, gradients, visible textures, and grids of generic cards. Separate sections with whitespace and thin rules.

| Role | Default |
| --- | --- |
| Canvas | `#fbfcf8` |
| Navigation surface | `#f0f1eb` |
| Text / secondary text | `#1c2119` / `#4c5546` |
| Divider | `#c9cfc1` |
| Link and focus / active fill | `#365417` / `#d6f563` |

Use about `22px` for the navigation radius, `12px` for its rows and form fields, and a pill for the primary action. Put dark text on the lime fill.

## Adapt the page layouts

- **Home:** Order the name, portrait, and intro vertically. Put profile links in the footer.
- **About:** Put work experience before education and skills. Give each role a title, organisation and date line, and a consistently formatted list of responsibilities. Do not invent responsibilities or ratings.
- **Projects:** Use full-width linked rows. Crop a product photo only when it improves the composition. Keep screenshots and text-heavy images uncropped.
- **Contact:** Make email easy to spot. Keep form labels visible after typing. Place short fields side by side only when both fit.

## Check the result

Check the result at wide and narrow widths. Confirm that the navigation does not crowd the content and that the page has no horizontal scroll. Navigate by keyboard. Check visible focus, text contrast, current-page state, image crops, form feedback, and existing links.
