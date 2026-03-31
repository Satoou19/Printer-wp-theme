<?php
declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

$GLOBALS['duclan_body_class'] = 'tk';
get_header();
?>
<div class="rts-section-gap">
    <div class="container">
        <div class="row justify-content-center text-center">
            <div class="col-lg-8">
                <div class="error-content">
                    <h1 class="title">404</h1>
                    <p class="mb--20">Không thể tìm thấy trang mà bạn đang yêu cầu.</p>
                    <?php get_search_form(); ?>
                    <a href="<?php echo esc_url(home_url('/')); ?>" class="rts-btn btn-primary radious-sm mt--30">Về trang chủ</a>
                </div>
            </div>
        </div>
    </div>
</div>
<?php
get_footer();
