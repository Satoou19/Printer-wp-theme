<?php

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

$GLOBALS['duclan_body_class'] = 'tk shop-grid-top';
get_header();
get_template_part('template-parts/content/listing');
get_footer();
