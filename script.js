$('.scroll').on('click', function () {
    let block = $(this).attr('href');
    $('html, body').animate({
        scrollTop: $(block).offset().top
    }, {
        duration: 370,
        easing: "linear"
    });
    return false;
});
$(document).ready(function () {
    $('.slider').bxSlider({
        pagerCustom: '.slider-nav',
        infiniteLoop: false,
        hideControlOnEnd: true,
    });
});