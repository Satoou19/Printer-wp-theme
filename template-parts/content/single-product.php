<?php if (!defined('ABSPATH')) exit; ?>
<?php
$duclan_post_id = get_the_ID();
$duclan_specs_raw = get_post_meta($duclan_post_id, 'duclan_product_specs', true);
$duclan_specs = [];
if ($duclan_specs_raw) {
    $decoded = is_string($duclan_specs_raw) ? json_decode($duclan_specs_raw, true) : $duclan_specs_raw;
    if (is_array($decoded)) {
        $duclan_specs = $decoded;
    }
}
if (empty($duclan_specs)) {
    $duclan_specs = [
        'Xuất xứ' => 'Việt Nam',
        'Chu kỳ bảo hành' => '12 tháng',
        'Thương hiệu' => 'Đức Lan',
    ];
}
$duclan_price = get_post_meta($duclan_post_id, 'duclan_product_price', true);
$duclan_price_label = $duclan_price ? number_format((float) $duclan_price, 0, ',', '.') . ' đ' : 'Liên hệ để báo giá';
$duclan_brands = get_the_terms($duclan_post_id, 'category');
$duclan_brand = $duclan_brands && !is_wp_error($duclan_brands) ? reset($duclan_brands)->name : '';
$duclan_description = apply_filters('the_content', get_post_field('post_content', $duclan_post_id));
$duclan_technical = get_post_meta($duclan_post_id, 'duclan_product_technical', true);
$duclan_technical = $duclan_technical ? wpautop($duclan_technical) : '<p>Thông số kỹ thuật đang cập nhật.</p>';
$duclan_support = [
     [
         'icon' => 'fa-headset',
         'title' => 'Hỗ trợ online',
         'text' => 'Giải đáp mọi câu hỏi về sản phẩm',
     ],
     [
         'icon' => 'fa-gift',
         'title' => 'Ưu đãi hấp dẫn',
         'text' => 'Giá tốt khi mua số lượng lớn',
     ],
     [
         'icon' => 'fa-truck-fast',
         'title' => 'Giao hàng nhanh',
         'text' => 'Vận chuyển miễn phí khu vực Hồ Chí Minh',
     ],
 ];
?>
<div class="rts-product-detail-area rts-section-gap">
    <div class="container">
        <div class="row g-4">
            <div class="col-lg-6">
                <div class="product-gallery-wrapper">
                    <?php if (has_post_thumbnail($duclan_post_id)) : ?>
                        <img src="<?php echo esc_url(get_the_post_thumbnail_url($duclan_post_id, 'large')); ?>" alt="<?php echo esc_attr(get_the_title($duclan_post_id)); ?>" />
                    <?php else : ?>
                        <div class="product-image-placeholder">Hình ảnh đang cập nhật</div>
                    <?php endif; ?>
                </div>
            </div>
            <div class="col-lg-6">
                <div class="product-summary">
                    <div class="product-brand">
                        <?php if ($duclan_brand) : ?>
                            <span><?php echo esc_html($duclan_brand); ?></span>
                        <?php endif; ?>
                    </div>
                    <h1 class="product-title"><?php the_title(); ?></h1>
                    <p class="product-subtitle"><?php echo wp_kses_post(wp_trim_words(get_the_excerpt($duclan_post_id), 45, '...')); ?></p>
                    <div class="product-price">
                        <span class="price-label">Giá tham khảo</span>
                        <strong class="price-value"><?php echo esc_html($duclan_price_label); ?></strong>
                    </div>
                    <div class="product-commands">
                        <a href="#contact" class="rts-btn btn-primary radious-sm me-2">Liên hệ</a>
                        <a href="#quote" class="rts-btn btn-primary radious-sm ghost">In báo giá</a>
                    </div>
                    <div class="product-details-list">
                        <?php foreach ($duclan_specs as $key => $value) : ?>
                            <div class="detail-item">
                                <span class="label"><?php echo esc_html($key); ?></span>
                                <span class="value"><?php echo esc_html($value); ?></span>
                            </div>
                        <?php endforeach; ?>
                    </div>
                </div>
            </div>
        </div>
        <div class="row mt--50">
            <div class="col-lg-8">
                <div class="product-tabs">
                    <ul class="nav nav-tabs" role="tablist">
                        <li class="nav-item" role="presentation">
                            <button class="nav-link active" id="tab-description-tab" data-bs-toggle="tab" data-bs-target="#tab-description" type="button" role="tab" aria-controls="tab-description" aria-selected="true">Chi tiết</button>
                        </li>
                        <li class="nav-item" role="presentation">
                            <button class="nav-link" id="tab-technical-tab" data-bs-toggle="tab" data-bs-target="#tab-technical" type="button" role="tab" aria-controls="tab-technical" aria-selected="false">Thông số</button>
                        </li>
                    </ul>
                    <div class="tab-content">
                        <div class="tab-pane fade show active" id="tab-description" role="tabpanel" aria-labelledby="tab-description-tab">
                            <?php echo $duclan_description ?: '<p>Nội dung đang được cập nhật.</p>'; ?>
                        </div>
                        <div class="tab-pane fade" id="tab-technical" role="tabpanel" aria-labelledby="tab-technical-tab">
                            <?php echo $duclan_technical; ?>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-lg-4">
                <div class="product-support-card bg_light-1">
                    <h4 class="title">Hỗ trợ</h4>
                        <?php foreach ($duclan_support as $support) : ?>
                            <div class="support-item d-flex align-items-center">
                                <div class="icon">
                                    <i class="fa-light <?php echo esc_attr($support['icon']); ?>"></i>
                                </div>
                                <div class="text">
                                    <h5><?php echo esc_html($support['title']); ?></h5>
                                    <p><?php echo esc_html($support['text']); ?></p>
                                </div>
                            </div>
                        <?php endforeach; ?>
                </div>
            </div>
        </div>
        <?php
        $related_query = new WP_Query([
            'post_type' => 'post',
            'posts_per_page' => 4,
            'post__not_in' => [$duclan_post_id],
            'tax_query' => $duclan_brands && !is_wp_error($duclan_brands) ? [
                [
                    'taxonomy' => 'category',
                    'field' => 'term_id',
                    'terms' => wp_list_pluck($duclan_brands, 'term_id'),
                ],
            ] : [],
        ]);
        if ($related_query->have_posts()) :
            ?>
            <div class="row mt--60">
                <div class="col-lg-12">
                    <div class="title-area-between">
                        <h3 class="title-left">Sản phẩm liên quan</h3>
                    </div>
                </div>
            </div>
            <div class="row g-4">
                <?php while ($related_query->have_posts()) : $related_query->the_post(); ?>
                    <div class="col-lg-3 col-md-6">
                        <article class="single-support-card">
                            <a href="<?php the_permalink(); ?>" class="thumbnail">
                                <?php if (has_post_thumbnail()) : ?>
                                    <img src="<?php echo esc_url(get_the_post_thumbnail_url(get_the_ID(), 'medium')); ?>" alt="<?php the_title_attribute(); ?>" />
                                <?php endif; ?>
                            </a>
                            <div class="body-text">
                                <h4><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h4>
                                <p><?php echo esc_html(wp_trim_words(get_the_excerpt(), 15, '...')); ?></p>
                            </div>
                        </article>
                    </div>
                <?php endwhile; ?>
            </div>
        <?php endif; wp_reset_postdata(); ?>
    </div>
</div>
