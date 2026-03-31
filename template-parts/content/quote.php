<?php if (!defined('ABSPATH')) exit; ?>
<div class="rts-navigation-area-breadcrumb">
    <div class="container">
        <div class="row">
            <div class="col-lg-12">
                <div class="navigator-breadcrumb-wrapper">
                    <a href="<?php echo esc_url(home_url('/')); ?>"><i class="fa-regular fa-home"></i></a>
                    <i class="fa-regular fa-chevron-right"></i>
                    <span class="current">Báo giá</span>
                </div>
            </div>
        </div>
    </div>
</div>
<div class="section-seperator"><div class="container"><hr class="section-seperator" /></div></div>
<div class="rts-map-contact-area rts-section-gap tk-quote-listing" id="quote">
    <div class="container">
        <div class="row mb--40">
            <div class="col-lg-12">
                <form class="search-header" role="search">
                    <input class="search-input" type="text" placeholder="Nhập tên sản phẩm, mã hoặc mã lỗi" value="<?php echo esc_attr(get_search_query()); ?>" />
                    <button class="rts-btn btn-primary radious-sm" type="submit">Tìm kiếm</button>
                </form>
            </div>
        </div>
        <div class="row">
            <?php
            $quote_query = new WP_Query([
                'post_type' => 'post',
                'posts_per_page' => 6,
            ]);
            if ($quote_query->have_posts()) :
                while ($quote_query->have_posts()) :
                    $quote_query->the_post();
                    ?>
                    <div class="col-lg-12">
                        <article class="single-quote-item">
                            <div class="row align-items-center">
                                <div class="col-lg-2 col-md-3">
                                    <?php if (has_post_thumbnail()) : ?>
                                        <img src="<?php echo esc_url(get_the_post_thumbnail_url(get_the_ID(), 'medium')); ?>" alt="<?php the_title_attribute(); ?>" />
                                    <?php endif; ?>
                                </div>
                                <div class="col-lg-6 col-md-5">
                                    <h4><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h4>
                                    <p><?php echo esc_html(wp_trim_words(get_the_excerpt(), 25, '...')); ?></p>
                                </div>
                                <div class="col-lg-2 col-md-2">
                                    <strong><?php echo esc_html(get_post_meta(get_the_ID(), 'duclan_product_quote_price', true) ?: 'Liên hệ'); ?></strong>
                                </div>
                                <div class="col-lg-2 col-md-2 text-end">
                                    <a href="<?php the_permalink(); ?>" class="rts-btn btn-border-only">Xem chi tiết</a>
                                </div>
                            </div>
                        </article>
                    </div>
                <?php endwhile; ?>
            <?php else : ?>
                <div class="col-lg-12">
                    <p class="medium_gray">Danh sách báo giá đang được cập nhật.</p>
                </div>
            <?php endif; ?>
        </div>
        <?php wp_reset_postdata(); ?>
    </div>
</div>
