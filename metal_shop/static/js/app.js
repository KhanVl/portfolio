"use strict";

function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

/* ^^^
 * Глобальные-вспомогательные функции
 * ========================================================================== */

/**
  * Возвращает HTML-код иконки из SVG-спрайта
  *
  * @param {String} name Название иконки из спрайта
  * @param {Object} opts Объект настроек для SVG-иконки
  *
  * @example SVG-иконка
  * getSVGSpriteIcon('some-icon', {
  *   tag: 'div',
  *   type: 'icons', // colored для подключения иконки из цветного спрайта
  *   class: '', // дополнительные классы для иконки
  *   mode: 'inline', // external для подключаемых спрайтов
  *   url: '', // путь до файла спрайта, необходим только для подключаемых спрайтов
  * });
  */
function getSVGSpriteIcon(name, opts) {
  opts = _extends({
    tag: 'div',
    type: 'icons',
    "class": '',
    mode: 'inline',
    url: ''
  }, opts);
  var external = '';
  var typeClass = '';

  if (opts.mode === 'external') {
    external = "".concat(opts.url, "/sprite.").concat(opts.type, ".svg");
  }

  if (opts.type !== 'icons') {
    typeClass = " svg-icon--".concat(opts.type);
  }

  opts["class"] = opts["class"] ? " ".concat(opts["class"]) : '';
  return "\n    <".concat(opts.tag, " class=\"svg-icon svg-icon--").concat(name).concat(typeClass).concat(opts["class"], "\" aria-hidden=\"true\" focusable=\"false\">\n      <svg class=\"svg-icon__link\">\n        <use xlink:href=\"").concat(external, "#").concat(name, "\"></use>\n      </svg>\n    </").concat(opts.tag, ">\n  ");
}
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

  function documentAddClassOverflowHidden() {
    if (/iPod|iPad|iPhone/i.test(navigator.userAgent)) {
      $('body').addClass('overflow-hidden');
    } else {
      $('body').removeClass('overflow-hidden');
      $(document.documentElement).addClass('overflow-hidden');
    }
  }

  function documentRemoveClassOverflowHidden() {
    $('body').removeClass('overflow-hidden');
    $(document.documentElement).removeClass('overflow-hidden');
  }

  var headerResizeFlag = 1,
      tabletWidth = parseFloat(getComputedStyle(document.body).getPropertyValue('--display-tablet'));
  $('.app-header__menu ul.first').clone().appendTo('.mobile-panel__menu');
  $('.app-header__menu ul.second > li > ul > li > ul > li > ul > li').clone().appendTo('.mobile-panel__menu').wrapAll('<ul class="second">');
  $('.app-header__phone').clone().appendTo('.mobile-panel__content');
  $('.mobile-panel__menu li').each(function () {
    if ($(this).children('ul').length) {
      $(this).addClass('has-child').find('>a').append('<span class="tgl"></span>');
    }
  });
  $('a .tgl').on('click', function (event) {
    event.preventDefault();
    $(this).closest('li').toggleClass('opened');
  });
  $('.app-header__menu li').on({
    mouseover: function mouseover() {
      $(this).addClass("active");
    },
    mouseleave: function mouseleave() {
      $(this).removeClass("active");
    }
  });
  $('.app-header__row-container').css({
    'max-height': $(window).height() - $('.app-header__container').height()
  });
  $('.app-header__menu .close').on('click', function () {
    $(this).closest('.app-header__menu').find('.active').removeClass('active');
  });
  $('.app-header__row-icon').on('click tap', function (event) {
    if ($(window).width() > 1020) {
      event.preventDefault();
    } else {
      if (!$(this).closest('.app-header__row').hasClass('active')) {
        $('.app-header__row').removeClass('active');
        $(this).closest('.app-header__row').addClass('active');
      } else {
        $(this).closest('.app-header__row').removeClass('active');
      }

      if ($(this).closest('.app-header__row').hasClass('search-container')) {
        $('.search').find('input').focus();
      }
    }
  });
  $('.app-header__row-container .link').on('click', function (event) {
    event.preventDefault();
    $('.app-header__row-container-item').removeClass('hide');
    $(this).closest('.app-header__row-container-item').addClass('hide');
  });
  $('.sity .close').on('click', function () {
    $(this).closest('.app-header__row').removeClass('active');
    $(this).closest('.app-header__row').find('.app-header__row-container').removeClass('hide');
    $('.app-header__row-container.sity-container').addClass('hide');
  });
  $('.sity .change').on('click', function () {
    $(this).closest('.app-header__row-container').addClass('hide');
    $('.app-header__row-container.sity-container').removeClass('hide');
  });
  $('.app-header__burger').on('click tap', function () {
    $('.mobile-panel').addClass('opened');
    $('.app__overlay').addClass('opened');
    documentAddClassOverflowHidden();
  });
  $('.form__title').on('click', function () {
    $(this).parent().toggleClass('opened');
  });
  $(document).on('click tap', function (event) {
    if ($(event.target).closest('.app-header__burger, .mobile-panel__content, .app-header__row, .feedback').length) return;
    $('.app-header__row').removeClass('active');
    $('.mobile-panel').removeClass('opened');
    $('.app__overlay').removeClass('opened');
    documentRemoveClassOverflowHidden();
  });
  $('._js-news-slider').each(function () {
    var slider = $(this);
    slider.owlCarousel({
      items: 3,
      loop: false,
      autoplay: false,
      margin: 30,
      autoplayTimeout: 6000,
      smartSpeed: 800,
      autoplayHoverPause: true,
      nav: true,
      dots: true,
      navText: ['', ''],
      responsive: {
        0: {
          items: 1,
          smartSpeed: 300
        },
        580: {
          items: 2
        },
        1021: {
          items: 3
        }
      }
    });
  });
  $(document).on('click', '.video .b-news__item-image', function (event) {
    event.preventDefault();
    $(this).closest('.b-news__item').addClass('play').find('iframe').attr('src', $(this).attr('href') + '?autoplay=1&rel=0');
  });
  $('._js-news-slider').on('resized.owl.carousel', function () {
    setTimeout(function () {
      $('._js-news-slider .owl-dot .svg-icon').remove();
      $('._js-news-slider .owl-dot').append('<span class="svg-icon svg-icon--elips" aria-hidden="true"><svg class="svg-icon__link"><use xlink:href="#elips"></use></svg></span>');
    }, 350);
  });
  $('._js-patrners-slider').each(function () {
    var slider = $(this);
    slider.owlCarousel({
      items: 6,
      loop: false,
      autoplay: true,
      margin: 30,
      autoplayTimeout: 4000,
      smartSpeed: 800,
      autoplayHoverPause: true,
      nav: true,
      dots: true,
      navText: ['', ''],
      responsive: {
        0: {
          items: 2,
          smartSpeed: 300
        },
        380: {
          items: 3,
          smartSpeed: 300
        },
        460: {
          items: 4,
          smartSpeed: 300
        },
        641: {
          items: 5,
          smartSpeed: 300
        },
        761: {
          items: 6
        }
      }
    });
  });
  $('._js-patrners-slider').on('resized.owl.carousel', function () {
    setTimeout(function () {
      $('._js-patrners-slider .owl-dot .svg-icon').remove();
      $('._js-patrners-slider .owl-dot').append('<span class="svg-icon svg-icon--elips" aria-hidden="true"><svg class="svg-icon__link"><use xlink:href="#elips"></use></svg></span>');
    }, 350);
  });
  $('._js-tab-slder.is-active').owlCarousel({
    items: 1,
    loop: true,
    autoplay: false,
    margin: 100,
    autoplayTimeout: 5000,
    smartSpeed: 800,
    autoplayHoverPause: true,
    nav: true,
    dots: true,
    navText: ['', ''],
    responsive: {
      0: {
        smartSpeed: 250
      },
      1021: {
        smartSpeed: 800
      }
    }
  });
  $('.b-tabs__container').attr('style', $('._js-tab-slder.is-active').attr('style'));

  function addImage() {
    $('.b-tabs__slider-wrapper').each(function () {
      var $this = $(this),
          slider = $this.find('._js-tab-slder'),
          image = $this.find('.bg');
      image.clone().addClass('clon').prependTo(slider);
    });
  }

  addImage();
  $('.owl-prev').append('<svg width="19" height="32" viewBox="0 0 19 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17 2L3 16L17 30" stroke="#fff" stroke-width="4"/></svg>');
  $('.owl-next').append('<svg width="19" height="32" viewBox="0 0 19 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 2L16 16L2 30" stroke="#fff" stroke-width="4"/></svg>');
  $('.owl-dot').append('<span class="svg-icon svg-icon--elips" aria-hidden="true"><svg class="svg-icon__link"><use xlink:href="#elips"></use></svg></span>');
  $('.b-tabs__tab-title').each(function () {
    var $this = $(this);
    var index = $this.data('tab-index');
    $('.b-tabs__slider').filter('[data-tab-index="' + index + '"]').before($this.clone().addClass('mobile'));
  });

  (function () {
    var $titles = $('.b-tabs__tab-title');
    var $bodys = $('.b-tabs__slider');

    if (!$titles.length) {
      return;
    }

    $titles.on('click', function (event) {
      event.preventDefault();
      var $this = $(this);
      var indx = $this.data('tab-index');

      if ($this.hasClass('is-active')) {
        return;
      }

      $titles.removeClass('is-active');
      $this.addClass('is-active');

      if ($(window).width() > 760) {
        $bodys.find('.owl-stage-outer').fadeOut(300, function () {
          $bodys.removeClass('is-active').filter('[data-tab-index="' + indx + '"]').addClass('is-active').show().find('.owl-stage-outer').fadeIn();
          $('._js-tab-slder').trigger('destroy.owl.carousel');
          $('._js-tab-slder .svg-icon--tabs-slider-tem-bg').remove();
          $('._js-tab-slder.is-active').owlCarousel({
            items: 1,
            loop: true,
            autoplay: false,
            margin: 100,
            autoplayTimeout: 5000,
            smartSpeed: 800,
            autoplayHoverPause: true,
            nav: true,
            dots: true,
            navText: ['', ''],
            responsive: {
              0: {
                smartSpeed: 250
              },
              1021: {
                smartSpeed: 800
              }
            }
          }).trigger('refresh.owl.carousel');
          $('.b-tabs__container').attr('style', $('._js-tab-slder.is-active').attr('style')); // $('._js-tab-slder').prepend('<span class="svg-icon svg-icon--tabs-slider-tem-bg bg" aria-hidden="true"><svg class="svg-icon__link"><use xlink:href="#tabs-slider-tem-bg"></use></svg></span>');

          addImage();
          $('._js-tab-slder .owl-prev').append('<svg width="19" height="32" viewBox="0 0 19 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17 2L3 16L17 30" stroke="#fff" stroke-width="4"/></svg>');
          $('._js-tab-slder .owl-next').append('<svg width="19" height="32" viewBox="0 0 19 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 2L16 16L2 30" stroke="#fff" stroke-width="4"/></svg>');
          $('._js-tab-slder .owl-dot').append('<span class="svg-icon svg-icon--elips" aria-hidden="true"><svg class="svg-icon__link"><use xlink:href="#elips"></use></svg></span>');
        });
      } else {
        $bodys.slideUp().filter('[data-tab-index="' + indx + '"]').slideDown().addClass('is-active').show();
        $('._js-tab-slder').trigger('destroy.owl.carousel');
        $('._js-tab-slder .svg-icon--tabs-slider-tem-bg').remove();
        $('._js-tab-slder.is-active').owlCarousel({
          items: 1,
          loop: true,
          autoplay: false,
          margin: 100,
          autoplayTimeout: 5000,
          smartSpeed: 800,
          autoplayHoverPause: true,
          nav: true,
          dots: true,
          navText: ['', ''],
          responsive: {
            0: {
              smartSpeed: 250
            },
            1021: {
              smartSpeed: 800
            }
          }
        }).trigger('refresh.owl.carousel');
        addImage();
        $('._js-tab-slder .owl-prev').append('<svg width="19" height="32" viewBox="0 0 19 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17 2L3 16L17 30" stroke="#fff" stroke-width="4"/></svg>');
        $('._js-tab-slder .owl-next').append('<svg width="19" height="32" viewBox="0 0 19 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 2L16 16L2 30" stroke="#fff" stroke-width="4"/></svg>');
        $('._js-tab-slder .owl-dot').append('<span class="svg-icon svg-icon--elips" aria-hidden="true"><svg class="svg-icon__link"><use xlink:href="#elips"></use></svg></span>');
        setTimeout(function () {
          $('html, body').animate({
            scrollTop: $this.offset().top - 50
          });
        }, 350);
      }
    });
    $('._js-tab-slder').on('resized.owl.carousel', function () {
      setTimeout(function () {
        $('._js-tab-slder .owl-dot .svg-icon').remove();
        $('._js-tab-slder .owl-dot').append('<span class="svg-icon svg-icon--elips" aria-hidden="true"><svg class="svg-icon__link"><use xlink:href="#elips"></use></svg></span>');
      }, 350);
    });
  })();

  $('.order__item-title, .button.change').on('click', function (event) {
    event.preventDefault();
    var $this = $(this);

    if ($this.closest('.order__item').hasClass('opened')) {
      $this.closest('.order__item').find('.order__item-content').slideUp(500, function () {
        $this.closest('.order__item').removeClass('opened');
      });
    } else {
      $this.closest('.order__item').find('.order__item-content').slideDown(500, function () {
        $this.closest('.order__item').addClass('opened');
      });
    }

    $this.toggleClass('opened');
  });
  $('.delivery__item').on('click', function () {
    $('.delivery__item').removeClass('checked');
    $('.delivery__item input[type="radio"]').removeAttr('checked');
    $(this).addClass('checked').find('input').attr('checked', 'checked');
  });
  $('.payment__item').on('click', function () {
    $('.payment__item').removeClass('checked');
    $('.payment__item input[type="radio"]').removeAttr('checked');
    $(this).addClass('checked').find('input').attr('checked', 'checked');
  });
  var totalFixFlag = 1;

  function orderPriceContainerFixed() {
    if ($('.order').length) {
      $(document).on('load resize scroll', function () {
        var docScroll = $(document).scrollTop();

        if ($(window).width() > 1020) {
          if (docScroll >= $('.order__container.total').offset().top - 120 && totalFixFlag == 1) {
            $('.order').addClass('fixed-total');
            $('.order__total-in').css({
              'top': $('.app-header__content').height() + 10
            });
            totalFixFlag = 2;
          } else if (docScroll < $('.order__container.total').offset().top - 120 && totalFixFlag == 2) {
            $('.order').removeClass('fixed-total');
            $('.order__total-in').removeAttr('style');
            totalFixFlag = 1;
          }

          if ($('.order').offset().top + $('.order').innerHeight() - $('.order__total-in').innerHeight() - 110 - docScroll <= 0) {
            $('.order__total-in').addClass('absolute').css({
              'top': 'auto'
            });
          } else {
            $('.order__total-in').removeClass('absolute').css({
              'top': $('.app-header__content').height() + 10
            });
          }
        }
      });

      if ($(window).width() < 1020) {
        $('.order').removeClass('fixed-total');
        $('.order__total-in').removeAttr('style');
      }
    }
  }

  $('.p-amount__control').on('click tap', function () {
    var $this = $(this),
        input = $this.parent('.p-amount').find('input'),
        value = parseInt(input.val());

    if ($this.hasClass('minus')) {
      if (value > 1) {
        input.val(value -= 1);
      }

      if (value == 1) {
        $this.addClass('disabled');
      }
    } else {
      input.val(value += 1);
      $this.closest('.p-amount').find('.minus').removeClass('disabled');
    }
  });
  $('.p-amount input').keyup(function (e) {
    if (this.value == "0" || this.value == "") {
      this.value = "1";
      $(this).closest('.p-amount').find('.minus').addClass('disabled');
    } else {
      this.value = this.value.replace(/[^0-9-\.]/g, '');
      $(this).closest('.p-amount').find('.minus').removeClass('disabled');
    }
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

  $('.remove-product').on('click', function (event) {
    event.preventDefault();
    $(this).closest('.product-list__item').removeClass('added');
  });
  $('.product-list__item-button').on('click', function (event) {
    event.preventDefault();
    $(this).closest('.product-list__item').addClass('added');
  });

  (function () {
    var $pTitles = $('[data-index]');
    var $pBodys = $('[data-container-index]');

    if (!$pTitles.length) {
      return;
    }

    $pTitles.on('click', function (event) {
      event.preventDefault();
      var $this = $(this);
      var indx = $this.data('index');

      if ($this.hasClass('is-active')) {
        return;
      }

      $pTitles.removeClass('is-active');
      $this.addClass('is-active');
      $pBodys.removeClass('is-active').hide().filter('[data-container-index="' + indx + '"]').fadeIn().addClass('is-active');
    });
  })();

  var inst1 = $('[data-remodal-id=modal1]').remodal();
  var inst2 = $('[data-remodal-id=modal2]').remodal();
  $('.remodal > .remodal-close').append('<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 23L23 1M23 23L1 1" stroke="#5a5a5a"/></svg>');
  $('input[type=tel]').mask("+7 (999) 99 99 99");
  $('.remodal form, .type-2').on('submit', function (event) {
    event.preventDefault();
    $(this).closest('.form').addClass('success');
  });
  $('.done').on('click', function (event) {
    event.preventDefault();
    var $this = $(this);
    inst1.close();
    setTimeout(function () {
      $this.closest('.form').removeClass('success');
    }, 100);
  });
  $('[data-remodal-id=modal2]').closest('.remodal-overlay').addClass('selection');
  $('.b-selection__item').on('mouseover tap', function () {
    var $this = $(this);
    var index = $(this).data('item-index');
    $this.addClass("hover");
    $('.b-selection__item').removeClass('hover').filter('[data-item-index="' + index + '"]').addClass('hover');
  });
  $(window).on('resize load', function () {
    orderPriceContainerFixed();
  });
});