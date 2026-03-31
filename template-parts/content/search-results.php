<?php if (!defined('ABSPATH')) exit; ?>
<div class="rts-section-gap">
    <div class="container">
        <div class="row mb--30">
            <div class="col-lg-12">
                <div class="title-area-between">
                    <h2 class="title-left">Kết quả tìm kiếm cho “<?php echo esc_html(get_search_query()); ?>”</h2>
                </div>
            </div>
        </div>
        <div class="row g-4">
            <?php if (have_posts()) : ?>
                <?php while (have_posts()) : the_post(); ?>
                    <div class="col-lg-4 col-md-6">
                        <article class="single-support-card">
                            <a class="thumbnail" href="<?php the_permalink(); ?>">
                                <?php if (has_post_thumbnail()) : ?>
                                    <img src="<?php echo esc_url(get_the_post_thumbnail_url(get_the_ID(), 'medium')); ?>" alt="<?php the_title_attribute(); ?>" />
                                <?php else : ?>
                                    <div class="product-image-placeholder">Ảnh bài viết</div>
                                <?php endif; ?>
                            </a>
                            <div class="body-text">
                                <h4 class="title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h4>
                                <p><?php echo esc_html(wp_trim_words(get_the_excerpt(), 20, '...')); ?></p>
                                <a href="<?php the_permalink(); ?>" class="rts-btn btn-primary radious-sm">Xem chi tiết</a>
                            </div>
                        </article>
                    </div>
                <?php endwhile; ?>
            <?php else : ?>
                <div class="col-lg-12">
                    <p class="medium_gray">Không có nội dung phù hợp. Thử lại với từ khóa khác.</p>
                </div>
            <?php endif; ?>
        </div>
        <?php
        the_posts_pagination([
            'mid_size' => 2,
            'prev_text' => '« Trước',
            'next_text' => 'Sau »',
        ]);
        ?>
    </div>
</div>
