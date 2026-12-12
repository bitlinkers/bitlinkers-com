<?php
defined('ABSPATH') || exit;
add_action('wp_enqueue_scripts', static function () {
    if (is_page()) {
        wp_enqueue_style('bitlinkers-astra', get_stylesheet_uri(), array('astra-theme-css'), wp_get_theme()->get('Version'));
    }
}, 30);
