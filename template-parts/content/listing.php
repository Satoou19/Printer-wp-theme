<?php
if (!defined('ABSPATH')) {
    exit;
}
?>
<div class="rts-navigation-area-breadcrumb">
    <div class="container">
        <div class="row">
            <div class="col-lg-12">
                <div class="navigator-breadcrumb-wrapper">
                    <a href="<?php echo esc_url(home_url('/')); ?>" title="<?php esc_attr_e('Trang chủ', 'duclan'); ?>"><i class="fa-regular fa-home"></i></a>
                    <i class="fa-regular fa-chevron-right"></i>
                    <span class="current"><?php echo esc_html(get_the_archive_title() ?: esc_html__('Danh mục', 'duclan')); ?></span>
                </div>
            </div>
        </div>
    </div>
</div>
<div class="section-seperator">
    <div class="container">
        <hr class="section-seperator" />
    </div>
</div>
<div class="rts-map-contact-area rts-section-gap tk-manu-model">
    <div class="container">
        <div class="row mb-15">
            <div class="col-lg-4 col-md-4 col-sm-12 col-12">
                <div class="coupon-input-area-1 login-form">
                    <div class="single-input">
                        <select class="form-select tk-manu-parent tk-select2" name="manu_parent">
                            <option value=""><?php esc_html_e('-- Chọn thương hiệu --', 'duclan'); ?></option>
                            <?php
                            $brands = get_terms([
                                'taxonomy' => 'category',
                                'hide_empty' => true,
                            ]);
                            foreach ($brands as $brand) :
                                ?>
                                <option value="<?php echo esc_attr($brand->term_id); ?>"><?php echo esc_html($brand->name); ?></option>
                            <?php endforeach; ?>
                        </select>
                    </div>
                </div>
            </div>
            <div class="col-lg-4 col-md-4 col-sm-12 col-12">
                <div class="coupon-input-area-1 login-form">
                    <div class="single-input">
                        <input type="text" class="form-control" placeholder="<?php esc_attr_e('Tìm mã máy, tên sản phẩm...', 'duclan'); ?>" />
                    </div>
                </div>
            </div>
            <div class="col-lg-4 col-md-4 col-sm-12 col-12">
                <div class="coupon-input-area-1 login-form">
                    <div class="single-input">
                        <button class="rts-btn btn-primary radious-sm w-100"><?php esc_html_e('Lọc sản phẩm', 'duclan'); ?></button>
                    </div>
                </div>
            </div>
        </div>
        <div class="row">
            <div class="col-lg-12">
                <?php if (have_posts()) : ?>
                    <div class="div-show-model">
                        <div class="row div-content">
                            <?php while (have_posts()) : the_post(); ?>
                                <div class="col-xl-3 col-lg-4 col-md-6 col-sm-6 col-12 model">
                                    <article <?php post_class('model-card'); ?>>
                                        <a class="tk-img" href="<?php the_permalink(); ?>">
                                            <?php if (has_post_thumbnail()) : ?>
                                                <img src="<?php echo esc_url(get_the_post_thumbnail_url(get_the_ID(), 'medium')); ?>" alt="<?php the_title_attribute(); ?>" />
                                            <?php else : ?>
                                                <div class="product-image-placeholder"><?php esc_html_e('Hình ảnh đang cập nhật', 'duclan'); ?></div>
                                            <?php endif; ?>
                                        </a>
                                        <div class="div-name">
                                            <h3 class="mb-2"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
                                            <p class="small"><?php echo esc_html(wp_trim_words(get_the_excerpt(), 18, '...')); ?></p>
                                        </div>
                                    </article>
                                </div>
                            <?php endwhile; ?>
                        </div>
                    </div>
                    <div class="row mt--40">
                        <div class="col-lg-12">
                            <?php
                            the_posts_pagination([
                                'mid_size' => 2,
                                'prev_text' => esc_html__('« Trước', 'duclan'),
                                'next_text' => esc_html__('Sau »', 'duclan'),
                                'screen_reader_text' => esc_html__('Danh mục sản phẩm', 'duclan'),
                            ]);
                            ?>
                        </div>
                    </div>
                <?php else : ?>
                    <p class="medium_gray"><?php esc_html_e('Không có sản phẩm phù hợp.', 'duclan'); ?></p>
                <?php endif; ?>
            </div>
        </div>
    </div>
</div>
