<?php

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

add_action('after_setup_theme', function (): void {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', ['search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script']);
});

add_action('wp_enqueue_scripts', function (): void {
    $uri = get_template_directory_uri();

    wp_enqueue_style('duclan-plugins', $uri . '/assets/main/css/plugins.css', [], null);
    wp_enqueue_style('duclan-select2', $uri . '/assets/main/css/select2.min.css', ['duclan-plugins'], null);
    wp_enqueue_style('duclan-flatpickr', $uri . '/assets/main/css/flatpickr.min3860.css', ['duclan-plugins'], '1');
    wp_enqueue_style('duclan-style', $uri . '/assets/main/css/style5a54.css', ['duclan-plugins'], '89');
    wp_enqueue_style('duclan-tk', $uri . '/assets/main/css/tk91c3.css', ['duclan-style'], '1755');

    wp_enqueue_script('duclan-lang-vn', $uri . '/assets/main/js/lang/VN8e0e.js', [], '8', false);
    wp_enqueue_script('duclan-plugins', $uri . '/assets/main/js/plugins.js', ['jquery'], null, true);
    wp_enqueue_script('duclan-select2', $uri . '/assets/main/js/select2.min.js', ['duclan-plugins'], null, true);
    wp_enqueue_script('duclan-main', $uri . '/assets/main/js/main8e5e.js', ['duclan-plugins'], '15', true);
    wp_enqueue_script('duclan-flatpickr', $uri . '/assets/main/js/flatpickr5e1f.js', ['duclan-plugins'], '2', true);
    wp_enqueue_script('duclan-tk', $uri . '/assets/main/js/tkfddc.js', ['duclan-plugins'], '417', true);
    wp_enqueue_script('duclan-search', $uri . '/assets/main/js/search80ba.js', ['duclan-plugins'], '23', true);
    wp_enqueue_script('duclan-cart', $uri . '/assets/main/js/cartfddd.js', ['duclan-plugins'], '150', true);
    wp_enqueue_script('duclan-print', $uri . '/assets/main/js/print2aec.js', ['duclan-plugins'], '40', true);
});

add_action('wp_enqueue_scripts', function (): void {
    wp_dequeue_style('wp-block-library');
    wp_dequeue_style('wp-block-library-theme');
    wp_dequeue_style('global-styles');
}, 100);

add_filter('show_admin_bar', '__return_false');

add_action('init', function (): void {
    add_rewrite_tag('%duclan_html_request%', '(.+?)');
    add_rewrite_rule('^(.+?)\.html/?$', 'index.php?duclan_html_request=$matches[1]', 'top');
});

add_filter('query_vars', function (array $vars): array {
    $vars[] = 'duclan_html_request';
    return $vars;
});

add_filter('request', function (array $query_vars): array {
    if (empty($query_vars['duclan_html_request'])) {
        return $query_vars;
    }

    $raw_request = trim((string) $query_vars['duclan_html_request'], '/');
    $raw_request = remove_accents($raw_request);

    $candidates = [
        sanitize_title($raw_request),
        sanitize_title(str_replace('.cat', '', $raw_request)),
        sanitize_title(str_replace('.', '-', $raw_request)),
        sanitize_title(preg_replace('/-cat$/', '', str_replace('.', '-', $raw_request)) ?? ''),
    ];

    $post = duclan_find_content_by_path_candidates($candidates);

    if ($post) {
        if ($post->post_type === 'post') {
            $query_vars['name'] = $post->post_name;
            $query_vars['post_type'] = 'post';
            unset($query_vars['pagename']);
        } else {
            $query_vars['pagename'] = $post->post_name;
            unset($query_vars['name']);
        }
    }

    unset($query_vars['duclan_html_request']);
    return $query_vars;
});

add_action('after_switch_theme', function (): void {
    flush_rewrite_rules();
});

function duclan_body_class_default(): string
{
    return (string) apply_filters('duclan_body_class_default', 'tk');
}

function duclan_get_login_url(): string
{
    $login_page = get_page_by_path('dang-nhap', OBJECT, 'page');

    if ($login_page instanceof WP_Post) {
        return get_permalink($login_page);
    }

    return wp_login_url(home_url('/'));
}

function duclan_find_content_by_path_candidates(array $candidates): ?WP_Post
{
    $normalized_candidates = array_values(array_unique(array_filter(array_map(
        static function ($candidate): string {
            return sanitize_title((string) $candidate);
        },
        $candidates
    ))));

    foreach ($normalized_candidates as $candidate) {
        $post = get_page_by_path($candidate, OBJECT, ['page', 'post']);
        if ($post instanceof WP_Post) {
            return $post;
        }
    }

    return null;
}

function duclan_rewrite_legacy_links(string $html): string
{
    $rewritten = preg_replace_callback(
        '/href=(["\'])([^"\']+)\1/i',
        static function (array $matches): string {
            $quote = $matches[1];
            $href = $matches[2];
            $resolved = duclan_resolve_legacy_link($href);

            return 'href=' . $quote . esc_url($resolved) . $quote;
        },
        $html
    );

    return is_string($rewritten) ? $rewritten : $html;
}

function duclan_resolve_legacy_link(string $href): string
{
    $href = trim($href);

    if (
        $href === ''
        || str_starts_with($href, '#')
        || str_starts_with($href, 'javascript:')
        || str_starts_with($href, 'tel:')
        || str_starts_with($href, 'mailto:')
        || preg_match('#^(?:https?:)?//#i', $href)
    ) {
        return $href;
    }

    $parts = wp_parse_url($href);
    $path = trim((string) ($parts['path'] ?? ''), '/');

    if ($path === '' || strtolower($path) === 'index.html') {
        return home_url('/');
    }

    if (!str_ends_with(strtolower($path), '.html')) {
        return home_url('/' . $path);
    }

    $raw_request = preg_replace('/\.html$/i', '', $path) ?? $path;
    $raw_request = remove_accents($raw_request);

    $candidates = [
        sanitize_title($raw_request),
        sanitize_title(str_replace('.cat', '', $raw_request)),
        sanitize_title(str_replace('.', '-', $raw_request)),
        sanitize_title(preg_replace('/-cat$/', '', str_replace('.', '-', $raw_request)) ?? ''),
    ];

    $post = duclan_find_content_by_path_candidates($candidates);
    $url = $post instanceof WP_Post ? get_permalink($post) : home_url('/' . $path);

    if (!is_string($url) || $url === '') {
        $url = home_url('/');
    }

    if (!empty($parts['query'])) {
        $url .= (str_contains($url, '?') ? '&' : '?') . $parts['query'];
    }

    if (!empty($parts['fragment'])) {
        $url .= '#' . $parts['fragment'];
    }

    return $url;
}
