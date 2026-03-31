<?php

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

$GLOBALS['duclan_body_class'] = 'tk';
get_header();
get_template_part('template-parts/content/static-page');
get_footer();
