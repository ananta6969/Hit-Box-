$(document).ready(function () {
  $(".toggle-btn").click(function () {
    $(this).toggleClass("active");
    $(".menu-bar").toggleClass("show");
    $(".menu-overlay").toggleClass("active");
  });

  $(".menu-overlay").click(function () {
    $(".toggle-btn").removeClass("active");
    $(this).removeClass("active");
    $(".menu-bar").removeClass("show");
  })

  $(".menu-links.has-subMenu").click(function () {
    // Close all other open sub-menus and remove their active class
    $(".menu-links.has-subMenu").not(this).removeClass("active").find(".sub-menu").slideUp(300);

    // Toggle the clicked item
    $(this).toggleClass("active").find(".sub-menu").slideToggle(300);
  });

})

window.onscroll = function () {
  var header = document.querySelector(".header");
  if (window.pageYOffset > 50) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
};


$(document).ready(function () {
  $('.service-col').on('mouseenter', function () {
    $(this).addClass('active').siblings().removeClass('active');
  });
})


var counted = 0;
$(window).scroll(function () {

  var oTop = $('#counter').offset().top - window.innerHeight;
  if (counted == 0 && $(window).scrollTop() > oTop) {
    $('.count').each(function () {
      var $this = $(this),
        countTo = $this.attr('data-count');
      $({
        countNum: $this.text()
      }).animate({
        countNum: countTo
      },

        {

          duration: 2000,
          easing: 'swing',
          step: function () {
            $this.text(Math.floor(this.countNum));
          },
          complete: function () {
            $this.text(this.countNum);
            //alert('finished');
          }

        });
    });
    counted = 1;
  }

});


$(function () {
  $('.js-logo-carousel').slick({
    autoplay: true,
    autoplaySpeed: 0,
    speed: 4000,
    arrows: false,
    swipe: false,
    slidesToShow: 1,
    cssEase: 'linear',
    variableWidth: true,
    pauseOnFocus: false,
    pauseOnHover: true,
  });
});


$(document).ready(function () {
  $('.achieve-listing li').hover(function () {
    var targetId = $(this).data('id');

    $('.achieve-logo, .achieve-listing li').removeClass('active');

    $(this).addClass('active');
    $('.achieve-logo[data-id="' + targetId + '"]').addClass('active');
  });
});


$('.js-team-slider').slick({
  dots: false,
  infinite: true,
  arrows: false,
  autoplay: true,
  autoplaySpeed: 2500,
  speed: 700,
  slidesToShow: 4,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 1199,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
        variableWidth: true
      }
    },
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        variableWidth: true
      }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        variableWidth: true
      }
    }
  ]
});