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

  if ($('.b-banner__slider').length) {
    $('.b-banner__slider').owlCarousel({
      items: 1,
      nav: 1,
      dots: 0,
      loop: 1,
      smartSpeed: 1000,
      navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"/></svg>']
    });
  }

  if ($('.b-certificates__items').length) {
    $('.b-certificates__items').owlCarousel({
      margin: 10,
      loop: true,
      items: 1,
      nav: true,
      dots: 0,
      navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"/></svg>'],
      smartSpeed: 1000,
      responsive: {
        640: {
          items: 2
        },
        769: {
          margin: 20,
          items: 3
        }
      }
    });
  }

  if ($('.b-confidence__items').length) {
    $('.b-confidence__items').owlCarousel({
      items: 2,
      loop: true,
      nav: 1,
      margin: 10,
      dots: 0,
      navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"/></svg>'],
      smartSpeed: 1000,
      autoplay: true,
      responsive: {
        641: {
          items: 3
        },
        769: {
          margin: 20,
          items: 4
        },
        1025: {
          items: 6,
          margin: 10
        }
      }
    });
  }

  if ($('.b-first__slider').length) {
    $('.b-first__slider').owlCarousel({
      items: 1,
      nav: 1,
      dots: 0,
      loop: 1,
      smartSpeed: 1000,
      navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"/></svg>'],
      margin: 10,
      responsive: {
        481: {
          items: 2
        },
        641: {
          items: 3
        },
        1281: {
          items: 3,
          margin: 21
        }
      }
    });
  }

  $(".b-form__phone").mask("+7(999) 999-99-99");

  if ($('#map_contact').length) {
    var init = function init() {
      myMap = new ymaps.Map("map_contact", {
        center: [55.7488088, 37.5372826],
        zoom: 16.3,
        controls: []
      });
      myPlacemark = new ymaps.Placemark([55.7488088, 37.5372826], {
        hintContent: 'Москва',
        balloonContent: ''
      });
      myMap.geoObjects.add(myPlacemark);
    };

    ymaps.ready(init);
    var myMap, myPlacemark;
  }

  if ($('.b-projects__items').length) {
    $('.b-projects__items').owlCarousel({
      margin: 10,
      loop: true,
      items: 1,
      nav: true,
      navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"/></svg>'],
      smartSpeed: 1000,
      responsive: {
        640: {
          items: 2
        },
        769: {
          margin: 20,
          items: 3
        }
      }
    });
  }

  if ($('.b-slider__items').length) {
    $('.b-slider__items').owlCarousel({
      items: 2,
      loop: true,
      nav: false,
      margin: 10,
      dots: 0,
      navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"/></svg>'],
      smartSpeed: 1000,
      responsive: {
        641: {
          items: 3
        },
        769: {
          margin: 20,
          items: 4
        },
        1025: {
          items: 6,
          margin: 10
        }
      }
    });
  }

  if ($('.b-slider2__inner').length) {
    $('.b-slider2__inner').owlCarousel({
      items: 1,
      nav: 1,
      dots: 0,
      loop: 1,
      smartSpeed: 1000,
      navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"/></svg>'],
      margin: 10,
      responsive: {
        481: {
          items: 2
        },
        641: {
          items: 3
        },
        1281: {
          items: 3,
          margin: 27
        }
      }
    });
  } // $('.b-slider2__items').owlCarousel({
  // margin: 10,
  // loop: true,
  // items: 3,
  // nav: true,
  // navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></svg>' ,'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"/></svg>'] ,
  // // responsive:{
  // //       640:{
  // //           items:2,
  // //       },
  // //       769:{
  // //     margin: 20,
  // //           items:3,
  // //       }
  // //   }
  // })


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

  $(window).on('scroll', function (event) {
    if ($(window).scrollTop() > 0) {
      $('.app-header').addClass("is-fixed");
    } else {
      $('.app-header').removeClass("is-fixed");
    }
  }).trigger('scroll');
  $('.app-header__open, .app-header__close').on('click', function (event) {
    event.preventDefault();
    $('.app-header__inner').toggleClass('is-opened');
  });
});