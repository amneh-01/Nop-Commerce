# FoxNetSoft Mode - fashion theme for nopCommerce 5.00

A free storefront theme by FoxNetSoft for clothing, footwear, handbags and fashion accessories: editorial
photography, a high-contrast serif for headings with a clean sans for text, square black and white buttons,
warm ivory and stone surfaces. It works on its own; the optional companion plugin **FoxNetSoft.ThemeMode**
("Mode Theme Settings") adds colour presets, layout options, the announcement bar, the home page hero,
the service strip, the lookbook stories, the collection tiles, the footer text and custom CSS.

## Install

1. Admin > Configuration > Local plugins > **Upload plugin or theme**, choose `foxnetsoft.thememode.zip`.
   It contains the theme (`Themes\Mode`) and the plugin (`Plugins\FoxNetSoft.ThemeMode`).
   Without the upload: copy the folder `Mode` to `<site>\Themes\` (and the plugin folder to `<site>\Plugins\`).
2. Admin > Configuration > Settings > General settings > **Store theme**: choose *FoxNetSoft Mode*
   (per store in a multi-store installation). Restart the application once after copying the files.
3. Optional: install *Mode Theme Settings* in Local plugins and set the theme up on its configure page
   (FoxNetSoft > Mode theme > Settings), choose the hero picture. No serial number is needed: the theme and the
   plugin are free.
4. Recommended catalogue settings for fashion: *Catalog settings > Display all pictures on catalog pages* on
   (the product card shows the second picture on hover), product pictures in portrait 3:4, at least 900 px wide.
5. Click through the home page, a category, a product, the cart and the checkout once.

The theme has `"SupportRTL": true`: one stylesheet serves left-to-right and right-to-left languages.

## What the theme changes

Views overridden (each started as a copy of the nopCommerce 5.00 default view; every widget zone, id, class and
script hook of the default view is kept):

| View | Change |
|---|---|
| `Views/_ViewImports.cshtml` | copy of `Views/_ViewImports.cshtml` of nopCommerce |
| `Views/Shared/Head.cshtml` | one stylesheet (`styles.css`) for LTR and RTL; Swiper and jQuery UI CSS as the default theme |
| `Views/Shared/_Root.cshtml` | header wrapper (sticky), drawer backdrop, back-to-top button, `mode.js` |
| `Views/Shared/_Header.cshtml` | announcement bar; one bar with logo, text menu (the mobile drawer) and icons; search panel |
| `Views/Shared/Components/HeaderLinks/Default.cshtml` | icon-only buttons with small counters, account menu |
| `Views/Shared/Components/Footer/Default.cshtml` | newsletter row, store column, footer menus, payment marks, bottom bar |
| `Views/Shared/_ProductBox.cshtml` | portrait card: second picture on hover, wishlist / compare / add to cart on the picture, badges, swatch zone |
| `Views/Home/Index.cshtml` | hero zone, intro statement, "Shop by category", new zones for the plugin blocks |
| `Views/Product/ProductTemplate.Simple.cshtml` | details reordered (name, price, attributes, size guide, add to cart, facts); size guide; fit zone |
| `Views/Product/_Availability.cshtml` | class `stock--out` on an out-of-stock product |

Everything else (category, search, cart, checkout, account, blog, topics, ...) is styled by CSS only.
The search box and the main menu keep nopCommerce's markup.

## Fashion features and where they come from

| Feature | How |
|---|---|
| Portrait product pictures (3:4) | CSS (`--mode-media-ratio`); the plugin offers Tall 2:3 and Square, and Contain for packshots on white |
| Second picture on hover | nop sends all pictures when *Display all pictures on catalog pages* is on; the card shows picture 2 on hover |
| Quick-add card | the card's buttons sit on the picture: wishlist always, compare and an "Add to cart" bar on hover; a bag button on touch screens. FoxNetSoft QuickView adds its icon to the stack |
| Size pills | product attributes of type *Radio button list* are shown as pills (CSS only); unavailable values are struck through |
| Colour squares | attributes of type *Color squares* / *Image squares* become 40 px squares |
| Size guide | create a topic with the system name `SizeGuide` (Content management > Topics); its body appears in a "Size guide" disclosure on every simple product page |
| Colour swatches on cards | nop 5.00 sends no attributes to product cards, so the theme offers the zone `mode_productbox_swatches` and the styles `.mode-swatches` / `.mode-swatch` (`--mode-swatch: <colour>`) for a swatch plugin |
| Hero, lookbook, collection tiles, service strip, announcement | companion plugin |
| "Shop by category" | categories marked *Show on home page* as a text list beside the featured products |

## Widget zones added by Mode

| Zone | Where |
|---|---|
| `mode_header_topbar` | announcement bar, in the middle (companion plugin) |
| `mode_home_hero` | home page, after `home_page_top` (companion plugin hero, or a slider such as FoxNetSoft SliderManager) |
| `mode_home_usp` | home page, after "Shop by category" (service strip, companion plugin) |
| `mode_home_lookbook` | home page, after the service strip (lookbook stories, companion plugin) |
| `mode_home_promo` | home page, before the best sellers (collection tiles, companion plugin) |
| `mode_footer_about` | footer, first column (companion plugin) |
| `mode_productbox_swatches` | product card, under the price; additionalData = `ProductOverviewModel` (for a swatch plugin) |
| `mode_product_fit` | product page, under the size guide; additionalData = `ProductDetailsModel` (for a fit-finder plugin) |

The home page intro shows the topic **HomepageText**: its title becomes the serif heading, its body the text.

## Customising

Everything reads CSS custom properties defined in `:root` at the top of `Content/css/styles.css`.
Override them in the plugin's *Custom CSS* field, or in a small stylesheet of your own:

```css
:root {
  --mode-bg: #f4f0e8;              /* page */
  --mode-surface / --mode-surface-2 / --mode-surface-3   /* paper, stone tiles and bands */
  --mode-text: #1f1d1a;  --mode-text-muted: #5c564d;
  --mode-primary: #1f1d1a;         /* buttons, counters */
  --mode-on-primary: #fbf9f4;
  --mode-accent: #8e2b2b;          /* sale price and badge */
  --mode-ink / --mode-on-ink       /* announcement bar and footer */
  --mode-border / --mode-border-strong
  --mode-radius-sm / -md / -lg / -pill (0 = square)
  --mode-font: "Avenir Next", "Segoe UI", ...;        /* text */
  --mode-font-display: Didot, "Bodoni 72", ...;       /* headings */
  --mode-media-ratio: 3 / 4;       /* product pictures */
  --mode-container: 1440px;  --mode-grid-min: 250px;  --mode-header-h
}
```

Classes on `<html>` (set by the plugin, or by hand in a custom layout):
`mode-preset-ivory|noir|sand|sage|blush`, `mode-sticky-header`, `mode-header-centered`,
`mode-container-1200|1320|full`, `mode-corners-soft|rounded`, `mode-font-classic|modern|system`,
`mode-grid-3|5`, `mode-ratio-tall|square`, `mode-media-contain`, `mode-hide-payments`.
`html[data-mode-preset="noir"]` works too.

Images: replace `Content/images/logo.png` (or upload a logo in General settings), the payment marks in
`Content/images/payments/*.svg` (neutral text tags - use the official marks your payment provider allows),
and the icons in `Content/images/icons/*.svg` (24 x 24 thin line icons, used as CSS masks).

## Files

```
theme.json, preview.jpg
Content/css/styles.css   all styles (tokens, presets, components, pages, plugin skins, RTL)
Content/css/print.css    printed order details
Content/js/mode.js       sticky header, search panel, drawer, menu, counters, back to top, mobile buy bar (no dependencies)
Content/images/          logo, icons, payment marks, loading spinner
Views/                   the overrides listed above
```

## Notes

- No web fonts are downloaded (font stacks only). Didot / Bodoni (Apple devices, Office) and Sitka (Windows)
  give the high-contrast headings; other devices fall back to Cambria or Georgia.
- In right-to-left languages the hero photograph is mirrored, so its calm side stays behind the text
  (custom CSS `.mode-hero__img { transform: none; }` keeps it as uploaded).
- The plugin writes a small inline `<style>` (custom colours, custom CSS) into the head. A store with a strict
  Content-Security-Policy must allow it (nonce or `style-src 'unsafe-inline'`). The presets need no inline code.
- "Powered by nopCommerce" stays in the footer as the nopCommerce licence requires, unless the store has a
  copyright removal key.
- "Designed by FoxNetSoft" (a `nofollow` link) can be removed with *Hide theme developer* on the plugin's
  configure page, card Footer.
