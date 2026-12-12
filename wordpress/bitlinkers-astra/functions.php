<?php
defined('ABSPATH') || exit;
add_action('wp_enqueue_scripts', static function () {
    if (is_page()) {
        wp_enqueue_style('bitlinkers-astra', get_stylesheet_uri(), array('astra-theme-css'), wp_get_theme()->get('Version'));
    }
}, 30);

// Resolve site links from the WordPress base URL, including on subdirectory hosts.
add_filter('render_block_core/html', static function ($html) {
    if (!is_page()) { return $html; }
    return preg_replace_callback('~href="(/(?:business-it|home-tech|support|contact)/(?:#[a-z-]+)?)"~', static function ($match) {
        return 'href="' . esc_url(home_url($match[1])) . '"';
    }, $html);
});
