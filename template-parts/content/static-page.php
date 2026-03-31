<?php
if (!defined('ABSPATH')) {
    exit;
}

?>
<?php if (have_posts()) : ?>
    <?php while (have_posts()) : the_post(); ?>
        <div class="rts-navigation-area-breadcrumb">
            <div class="container">
                <div class="row">
                    <div class="col-lg-12">
                        <div class="navigator-breadcrumb-wrapper">
                            <a href="<?php echo esc_url(home_url('/')); ?>" title="<?php esc_attr_e('Trang chủ', 'duclan'); ?>"><i class="fa-regular fa-home"></i></a>
                            <i class="fa-regular fa-chevron-right"></i>
                            <span class="current"><?php the_title(); ?></span>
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
        <div class="rts-section-gap rts-page-content">
            <div class="container">
                <article <?php post_class('static-page-content'); ?>>
                    <?php the_content(); ?>
                </article>
            </div>
        </div>
    <?php endwhile; ?>
<?php else : ?>
    <div class="rts-section-gap">
        <div class="container">
            <p class="medium_gray"><?php esc_html_e('Nội dung đang được cập nhật.', 'duclan'); ?></p>
        </div>
    </div>
<?php endif; ?>
