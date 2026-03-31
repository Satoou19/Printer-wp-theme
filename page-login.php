<?php
/*
Template Name: Đăng nhập
*/

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

$GLOBALS['duclan_body_class'] = 'tk';
get_header();
get_template_part('template-parts/content/login-form');
get_footer();
