$(document).ready(function () {

   

    

      $('.price__block--head').click(function () {
        if ($(this).hasClass('active')) {
          $(this).toggleClass('active')
          $(this).removeClass('active')
          $(this).next().slideUp(300)
        } else {
          $('.price__block--head').removeClass('active')
          $('.price__block--body').slideUp(300)
          $(this).toggleClass('active')
          $(this).next().slideToggle(300)
        }
      });
      

      $("[data-tabs-type]").on("click", function () {
        if (!$(this).hasClass("active")) {
          var index = $(this).index();
          $(this).addClass("active").siblings().removeClass("active");
          $("[data-tabs-typecontent]")
            .removeClass("active") 
            .hide() 
            .eq(index) 
            .addClass("active") 
            .css("display", "flex")
            .hide()
            .fadeIn(); 
        }
        return false; 
      });

      $('.footer__up').click(function(event) {
        event.preventDefault()
        $('html, body').animate({ scrollTop: 0 }, 500)
      })

    var showcaseSwiper = new Swiper('.about__swiper', {
        spaceBetween: 100,
        slidesPerView: 1,
        initialSlide: 1,
        lazy: true,
        lazy: {
          loadPrevNext: true, 
          loadOnTransitionStart: true,
          loadPrevNextAmount: 2, 
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },

        breakpoints: {
            320: {
                slidesPerView: 1,
                initialSlide: 0,
            },

            767: {
                slidesPerView: 1,
            },

            991: {
                slidesPerView: 1,
            },

            1260: {
                slidesPerView: 1,
            },

        },
    });

});





