<?php if (!defined('ABSPATH')) exit; ?>
<div class="rts-navigation-area-breadcrumb">
    <div class="container">
        <div class="row">
            <div class="col-lg-12">
                <div class="navigator-breadcrumb-wrapper">
                    <a href="<?php echo esc_url(home_url('/')); ?>"><i class="fa-regular fa-home"></i></a>
                    <i class="fa-regular fa-chevron-right"></i>
                    <span class="current">Đăng nhập</span>
                </div>
            </div>
        </div>
    </div>
</div>
<div class="section-seperator"><div class="container"><hr class="section-seperator" /></div></div>
<div class="rts-register-area rts-section-gap" id="login-page">
    <div class="container">
        <div class="row justify-content-center">
            <div class="col-lg-8">
                <div class="registration-wrapper-1">
                    <div class="logo-area mb--10"><img src="<?php echo esc_url(get_template_directory_uri() . '/assets/main/imgs/icon-member.png'); ?>" alt="Đăng nhập" /></div>
                    <h3 class="title">Đăng nhập vào tài khoản của bạn</h3>
                    <form class="registration-form" method="POST">
                        <div class="input-wrapper">
                            <label for="duclan-account">Email / Điện thoại / Tài khoản*</label>
                            <input id="duclan-account" name="account" type="text" required />
                        </div>
                        <div class="input-wrapper">
                            <label for="duclan-password">Mật khẩu*</label>
                            <input id="duclan-password" name="password" type="password" required />
                            <div class="text-end mt-10"><a href="#" class="dodger_blue"><i class="fa-light fa-lock"></i>&nbsp;Quên mật khẩu</a></div>
                        </div>
                        <button class="rts-btn btn-primary">Đăng nhập</button>
                        <div class="another-way-to-registration">
                            <div class="registradion-top-text"><span>Hoặc đăng nhập bằng</span></div>
                            <div class="login-with-brand d-flex gap-3 justify-content-center">
                                <a href="#" class="single"><img src="<?php echo esc_url(get_template_directory_uri() . '/assets/main/imgs/google.svg'); ?>" alt="Đăng nhập bằng Google" /></a>
                                <a href="#" class="single"><img src="<?php echo esc_url(get_template_directory_uri() . '/assets/main/imgs/facebook.svg'); ?>" alt="Đăng nhập bằng Facebook" /></a>
                            </div>
                            <p>Chưa có tài khoản? <a href="<?php echo esc_url(home_url('/dang-ky')); ?>">Đăng ký</a></p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</div>
