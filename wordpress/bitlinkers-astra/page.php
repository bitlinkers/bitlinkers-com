<?php
defined('ABSPATH') || exit;
get_header();
?>
<main id="primary" class="bitlinkers-main" aria-label="Page content">
<?php while (have_posts()) : the_post(); the_content(); endwhile; ?>
</main>
<?php get_footer(); ?>
