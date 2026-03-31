<?php
declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

$GLOBALS['duclan_body_class'] = 'tk';
get_header();
if (have_posts()) {
    while (have_posts()) {
        the_post();
        get_template_part('template-parts/content/single-product');
    }
}
get_footer();
