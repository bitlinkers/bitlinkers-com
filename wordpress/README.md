# BitLinkers: WordPress + Astra

This branch does not change GitHub Pages, DNS, or email. It provides a mobile-first Astra child theme, five editable pages, and a disposable WordPress Playground preview.

## Preview

Open [BitLinkers on WordPress Playground](https://playground.wordpress.net/?blueprint-url=https%3A%2F%2Fraw.githubusercontent.com%2Fbitlinkers%2Fbitlinkers-com%2Fwordpress-astra%2Fwordpress%2Fblueprint.json). It is a temporary WordPress instance, not the production site.

## Deploy

Use a WordPress host with HTTPS, install the Astra parent theme, then install and activate the child theme in `wordpress/bitlinkers-astra`. Import the page content from `pages.json`, set Home as the static front page, set post-name permalinks, and assign a menu to Astra’s Primary Menu location. The seed script is for the disposable Playground and assumes its WordPress path; do not run it against a live WordPress database.

Verify all five pages, desktop/mobile menus, contact links, and HTTPS before switching .com DNS. Keep Microsoft 365 records unchanged and leave .net live until the new .com site works.
