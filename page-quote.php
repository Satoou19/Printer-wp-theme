<?php
/*
Template Name: Báo giá
*/

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

$GLOBALS['duclan_body_class'] = 'tk tk-quote shop-main-h';
get_header();
get_template_part('template-parts/content/quote');
get_footer();
