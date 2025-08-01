
$(function () {

    "use strict";

    // Initialize Swiper for brands
    var brands = new Swiper(".brands .brand-swiper", {
        slidesPerView: 4,
        spaceBetween: 30,
        speed: 1500,
        autoplay: {
            delay: 5000,
        },
        loop: true,
        breakpoints: {
            0: {
                slidesPerView: 2,
            },
            480: {
                slidesPerView: 2,
            },
            787: {
                slidesPerView: 3,
            },
            991: {
                slidesPerView: 4,
            },
            1200: {
                slidesPerView: 4,
            }
        }
    });

    // Hover effects for interactive elements
    $('.work-min .item, .services-min .item, .team-min .item, .blog-cst .item').hover(
        function() {
            $(this).addClass('hover-active');
        },
        function() {
            $(this).removeClass('hover-active');
        }
    );

    // Enhanced cursor effects
    $(document).on('mousemove', function(e) {
        $('.cursor').css({
            left: e.clientX + 'px',
            top: e.clientY + 'px'
        });
    });

    // Add hover effect to interactive elements
    $('a, button, .cursor-pointer').hover(
        function() {
            $('.cursor').addClass('cursor-active');
        },
        function() {
            $('.cursor').removeClass('cursor-active');
        }
    );

});
