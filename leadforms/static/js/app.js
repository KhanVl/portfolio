"use strict";

/* ^^^
 * Глобальные-вспомогательные функции
 * ========================================================================== */

/* ^^^
 * JQUERY Actions
 * ========================================================================== */
$(function () {
  'use strict';
  /**
  * определение существования элемента на странице
  */

  $.exists = function (selector) {
    return $(selector).length > 0;
  };

  $(window).on('scroll', function (event) {
    if ($('.b-result').length) {
      if ($(window).scrollTop() >= $('.b-result').offset().top - 200) {
        $('.tns-slide-active .b-result__block-percent').addClass('is-active');
      } else if ($(window).scrollTop() <= $('.b-result').offset().top - 400) {
        $('.b-result__block-percent').removeClass('is-active');
      }
    }

    if ($(window).scrollTop() > 0) {
      $('.app-header').addClass("is-fixed");
    } else {
      $('.app-header').removeClass("is-fixed");
    }

    if ($('.b-conversion').length) {
      // animation 
      if ($(window).scrollTop() >= $('.b-conversion').offset().top - 100) {
        $('.b-conversion').addClass('is-visible');
      }
    }

    if ($('.b-map').length) {
      // animation 
      if ($(window).scrollTop() >= $('.b-map').offset().top - 100) {
        $('.b-map').addClass('is-visible');
      }
    }
  }).trigger('scroll');
  $('.m-button, .m-close').on('click', function (event) {
    event.preventDefault();
    $('.app-header').toggleClass('is-opened');
  });
  $(document).mouseup(function (e) {
    var appHeader = $(".app-header");

    if (!appHeader.is(e.target) && appHeader.has(e.target).length === 0) {
      appHeader.removeClass('is-opened');
    }
  });

  if ($('.b-integration__slider').length) {
    var sliderIntegration = tns({
      container: '.b-integration__slider',
      items: 2,
      loop: true,
      controls: false,
      nav: false,
      autoplay: true,
      autoplayTimeout: 5000,
      autoplayButtonOutput: false,
      speed: 1000,
      responsive: {
        480: {
          items: 3
        },
        640: {
          items: 4
        },
        768: {
          items: 5
        },
        1024: {
          items: 6
        },
        1280: {
          items: 9
        }
      }
    });
  }

  $('.b-look__button').on('click', function (event) {
    event.preventDefault();
    var scrollPos = 0;

    if ($(this).hasClass('b-look__button--next')) {
      if ($('.b-look__item.is-visible').index() != $('.b-look__item').length - 1) {
        $('.b-look__item.is-visible').removeClass('is-visible').next('.b-look__item').addClass('is-visible');
      }
    } else {
      if ($('.b-look__item.is-visible').index() != 0) {
        $('.b-look__item.is-visible').removeClass('is-visible').prev('.b-look__item').addClass('is-visible');
      }
    }

    scrollPos = $('.b-look__item.is-visible').offset().top - 100;
    $('html, body').animate({
      'scrollTop': scrollPos
    }, 700);
  });

  if ($('.b-result__slider').length) {
    var sliderArrowL = '<svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 9L1 5L5 1" stroke="#9FAFBD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>  ';
    var sliderArrowR = '<svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L5 5L1 9" stroke="#9FAFBD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg> ';
    var sliderResult = tns({
      container: '.b-result__slider',
      items: 1,
      loop: true,
      mouseDrag: false,
      controlsText: [sliderArrowL, sliderArrowR],
      nav: false,
      speed: 1000
    });
    sliderResult.events.on('indexChanged', function (info, eventName) {
      $('.b-result__block-percent').removeClass('is-active');
      $('.b-result__item').eq(info.index).find('.b-result__block-percent').addClass('is-active');
    });
  }

  $('.b-tabs__list-wrap').on('click', function (event) {
    event.preventDefault();
    $(this).closest('.b-tabs__list').toggleClass('is-opened');
  });
  $(document).mouseup(function (e) {
    // событие клика по веб-документу
    if (!$(".b-tabs__list").is(e.target) // если клик был не по нашему блоку
    && $(".b-tabs__list").has(e.target).length === 0) {
      // и не по его дочерним элементам
      $(".b-tabs__list").removeClass('is-opened'); // скрываем его
    }
  });
  $(document).on('click', '.b-tabs:not(.b-tabs--list) .b-tabs__list-item:not(.is-active)', function (event) {
    event.preventDefault();
    $(".b-tabs__list").removeClass('is-opened');
    $(this).closest('.b-tabs').find('.b-tabs__item').slideUp();
    $(this).closest('.b-tabs').find('.b-tabs__item[data-type="' + $(this).data('type') + '"]').slideDown();
    $(this).closest('.b-tabs').find('[data-type]').removeClass('is-active');
    $('.b-tabs__list-item[data-type="' + $(this).data('type') + '"], .b-tabs__list-title[data-type="' + $(this).data('type') + '"]').addClass('is-active');
  });

  if ($('.b-tabs:not(.b-tabs--list) .b-tabs__block').length) {
    $('.b-tabs__block').each(function (index, el) {
      if ($(this).find('.b-product').length > 3) {
        $(this).find('.b-product').each(function (index, el) {
          if ($(this).index() > 2) {
            $(this).addClass('is-hide');
          }
        });
        $(this).append('<div class="b-tabs__block-more"><a href="#">Больше примеров<div class="svg-icon svg-icon--menu" aria-hidden="true"><svg class="svg-icon__link"><use xlink:href="#menu"></use></svg></div></a></div>');
      }
    });
    $(document).on('click', '.b-tabs__block-more a', function (event) {
      event.preventDefault();
      var hideElem = $(this).closest('.b-tabs__block').find('.b-product.is-hide');
      hideElem.first().removeClass('is-hide').next('.is-hide').removeClass('is-hide').next('.is-hide').removeClass('is-hide');

      if (!$(this).closest('.b-tabs__block').find('.b-product.is-hide').length) {
        $(this).closest('.b-tabs__block-more').remove();
      }
    });
  }

  if ($(".b-text").length) {
    if ($('.b-text__content').outerHeight() > 200) {
      $('.b-text__block').height(216).after('<div class="b-text__more"><a href="#" class="b-text__more-link"><div class="svg-icon svg-icon--arrow-d" aria-hidden="true"><svg class="svg-icon__link"><use xlink:href="#arrow-d"></use></svg></div></a></div>');
    }

    $(document).on('click', '.b-text__more-link', function (event) {
      event.preventDefault();
      var heightContent = $('.b-text__content').outerHeight();
      var thisWrap = $(this).closest('.b-text__more');

      if (thisWrap.hasClass('is-opened')) {
        thisWrap.removeClass('is-opened');
        $('.b-text__block').animate({
          height: 200
        }, 700);
      } else {
        thisWrap.addClass('is-opened');
        $('.b-text__block').animate({
          height: heightContent
        }, 700);
      }
    });
  }

  $('.b-work__button').on('click', function (event) {
    event.preventDefault();
    $('.b-work__button').removeClass('is-active');
    $('.b-work__tab').slideUp(1000);
    $('.b-work__tab[data-type="' + $(this).data('type') + '"]').slideDown(1000);
    $('.b-work__tab').removeClass('is-active');
    $('.b-work__button[data-type="' + $(this).data('type') + '"]').addClass('is-active');
  });
  var PAGE = $('html, body');
  var pageScroller = $('.page-scroller');
  var inMemoryClass = 'page-scroller--memorized';
  var isVisibleClass = 'page-scroller--visible';
  var enabledOffset = 60;
  var pageYOffset = 0;
  var inMemory = false;

  function resetPageScroller() {
    setTimeout(function () {
      if (window.pageYOffset > enabledOffset) {
        pageScroller.addClass(isVisibleClass);
      } else if (!pageScroller.hasClass(inMemoryClass)) {
        pageScroller.removeClass(isVisibleClass);
      }
    }, 150);

    if (!inMemory) {
      pageYOffset = 0;
      pageScroller.removeClass(inMemoryClass);
    }

    inMemory = false;
  }

  if (pageScroller.length > 0) {
    window.addEventListener('scroll', resetPageScroller, window.supportsPassive ? {
      passive: true
    } : false);
    pageScroller.on('click', function (event) {
      event.preventDefault();
      window.removeEventListener('scroll', resetPageScroller);

      if (window.pageYOffset > 0 && pageYOffset === 0) {
        inMemory = true;
        pageYOffset = window.pageYOffset;
        pageScroller.addClass(inMemoryClass);
        PAGE.stop().animate({
          scrollTop: 0
        }, 500, 'swing', function () {
          window.addEventListener('scroll', resetPageScroller, window.supportsPassive ? {
            passive: true
          } : false);
        });
      } else {
        pageScroller.removeClass(inMemoryClass);
        PAGE.stop().animate({
          scrollTop: pageYOffset
        }, 500, 'swing', function () {
          pageYOffset = 0;
          window.addEventListener('scroll', resetPageScroller, window.supportsPassive ? {
            passive: true
          } : false);
        });
      }
    });
  }
});