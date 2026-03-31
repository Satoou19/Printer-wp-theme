<?php

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

$duclan_body_class = $GLOBALS['duclan_body_class'] ?? duclan_body_class_default();
$duclan_title = wp_get_document_title();
?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>" />
    <meta name="robots" content="index, follow" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <base href="<?php echo esc_url(home_url('/')); ?>" />
    <title><?php echo esc_html($duclan_title); ?></title>
    <link rel="shortcut icon" type="image/x-icon" href="https://admin.duclan.vn/uploads/ckfinder/images/duclan/Home/Logo/logo.png" alt="Đức Lan" />
    <script>
    var baseurl = "<?php echo esc_url(home_url('/')); ?>",
        unsaved = "",
        mobile = "0",
        id_member = 0,
        is_process = false;
    </script>
    <?php wp_head(); ?>
</head>
<body class="<?php echo esc_attr($duclan_body_class); ?>">
<?php get_template_part('template-parts/layout/site', 'header'); ?>
