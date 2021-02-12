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

  var prevArr2 = '<svg width="64" height="8" viewBox="0 0 64 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.646446 3.64645C0.451183 3.84171 0.451183 4.15829 0.646446 4.35355L3.82843 7.53553C4.02369 7.7308 4.34027 7.7308 4.53553 7.53553C4.7308 7.34027 4.7308 7.02369 4.53553 6.82843L1.70711 4L4.53553 1.17157C4.7308 0.976311 4.7308 0.659728 4.53553 0.464466C4.34027 0.269204 4.02369 0.269204 3.82843 0.464466L0.646446 3.64645ZM64 3.5H1V4.5H64V3.5Z"/></svg>';
  var nextArr2 = '<svg width="64" height="8" viewBox="0 0 64 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M63.3536 4.35355C63.5488 4.15829 63.5488 3.84171 63.3536 3.64645L60.1716 0.464466C59.9763 0.269204 59.6597 0.269204 59.4645 0.464466C59.2692 0.659728 59.2692 0.976311 59.4645 1.17157L62.2929 4L59.4645 6.82843C59.2692 7.02369 59.2692 7.34027 59.4645 7.53553C59.6597 7.7308 59.9763 7.7308 60.1716 7.53553L63.3536 4.35355ZM0 4.5H63V3.5H0V4.5Z" /></svg>';
  $(window).on('scroll', function (event) {
    if ($(window).scrollTop() > 0) {
      $('.app-header').addClass("is-fixed");
    } else {
      $('.app-header').removeClass("is-fixed");
    }
  }).trigger('scroll');
  $('.app-header__open').on('click', function (event) {
    event.preventDefault();
    $('.b-fixed').toggleClass('is-opened');
    $(this).toggleClass('is-opened');
  });
  $('.b-fixed__shadow, .b-fixed__close').on('click', function (event) {
    event.preventDefault();
    $('.b-fixed, .app-header__open').removeClass('is-opened');
  });
  var videoGallery = $('[data-remodal-id=videoGallery]').remodal();
  $('.a-gallery__item--video').on('click', function (event) {
    event.preventDefault();
    $('[data-remodal-id=videoGallery] .remodal-content').html('<iframe width="100%" height="640" src="' + $(this).attr('href') + '" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>');
    videoGallery.open();
  });
  $('.b-dropdown__title').on('click', function (event) {
    event.preventDefault();
    $('.b-dropdown__text').slideToggle();
    $(this).toggleClass('is-opened');
  });

  if ($('#contactMap').length) {
    var init = function init() {
      myMap = new ymaps.Map("contactMap", {
        center: [55.966966, 37.414891],
        zoom: 16.3,
        controls: []
      });
      myPlacemark = new ymaps.Placemark([55.966966, 37.414891], {
        hintContent: 'ДЦ Шереметьевский',
        balloonContent: ''
      }, {
        // iconLayout: 'default#image',
        // iconImageHref: 'img/balun.png',
        iconImageSize: [42, 59],
        iconImageOffset: [-10, -70]
      });
      myMap.geoObjects.add(myPlacemark);
    };

    ymaps.ready(init);
    var myMap, myPlacemark;
  }

  if ($('#aboutMap').length) {
    var _init = function _init() {
      myMap = new ymaps.Map("aboutMap", {
        center: [55.966966, 37.414891],
        zoom: 16.3,
        controls: []
      });
      myPlacemark = new ymaps.Placemark([55.966966, 37.414891], {
        hintContent: 'ДЦ Шереметьевский',
        balloonContent: ''
      }, {
        // iconLayout: 'default#image',
        // iconImageHref: 'img/balun.png',
        iconImageSize: [42, 59],
        iconImageOffset: [-10, -70]
      });
      myMap.geoObjects.add(myPlacemark);
    };

    ymaps.ready(_init);
    var myMap, myPlacemark;
  }

  if ($('.owl-theme--main').length) {
    var fixOwlCurrentIdx = function fixOwlCurrentIdx(event) {
      var current = event.item.index + 1 - event.relatedTarget._clones.length / 2;
      var itemsCount = event.item.count;

      if (current > itemsCount || current == 0) {
        current = itemsCount - current % itemsCount;
      }

      return current - 1;
      console.log(current);
    };

    var owlMain = $('.owl-theme--main');
    var owlCtrl = $('.owl-theme--ctrl');
    owlMain.owlCarousel({
      items: 1,
      dots: 1,
      nav: false,
      loop: 1,
      mouseDrag: 0,
      animateOut: 'fadeOut',
      responsive: {
        1025: {
          dots: 0
        }
      }
    });
    owlCtrl.owlCarousel({
      loop: true,
      items: 3,
      dots: 0,
      dotsEach: true,
      nav: 1,
      rtl: 1,
      navText: ['Следующий слайд ' + nextArr2, 'Предыдущий слайд ' + prevArr2],
      margin: 10,
      autoplay: 0,
      autoplayTimeout: 1000,
      responsive: {
        1281: {
          margin: 25
        }
      },
      onInitialized: function onInitialized(event) {
        owlCtrl.find('.item').on('click', function () {
          owlCtrl.trigger('to.owl.carousel', [$(this).data('index') - 1]);
        });
      },
      onChanged: function onChanged(event) {
        var currentIdx = fixOwlCurrentIdx(event);

        if (!isNaN(currentIdx)) {
          owlMain.trigger('to.owl.carousel', [currentIdx]);
        }
      }
    });
  }

  if ($('.b-other__items').length) {
    $('.b-other__items').owlCarousel({
      margin: 10,
      loop: true,
      autoWidth: true,
      smartSpeed: 1000,
      items: 1,
      mouseDrag: 0,
      nav: 1,
      navText: ['Предыдущий слайд ' + prevArr2, 'Следующий слайд ' + nextArr2],
      responsive: {
        1025: {
          margin: 25
        }
      }
    });
  }

  $('select').styler();
  var desctopMedia = true;
  var mobileMedia = true;
  var owlServices = $('.b-services__items');

  if ($('.b-services__items').length) {
    $(window).on("resize", function () {
      if (window.matchMedia("(max-width: 1024px)").matches && mobileMedia) {
        desctopMedia = true;
        mobileMedia = false;
        owlServices.addClass("owl-carousel").owlCarousel({
          items: 1,
          loop: true,
          nav: 0,
          margin: 15,
          dots: 1,
          autoHeight: true,
          smartSpeed: 1000
        });
      } else if (window.matchMedia("(min-width: 1025px)").matches && desctopMedia) {
        desctopMedia = false;
        mobileMedia = true;
        owlServices.removeClass("owl-carousel").trigger('destroy.owl.carousel');
      }
    }).trigger("resize");
  }

  var prevArr3 = '<svg width="18" height="31" viewBox="0 0 18 31" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.24082 15.8335L15.1167 29.671C15.5713 30.1241 16.3074 30.1233 16.7612 29.6687C17.2148 29.214 17.2136 28.4776 16.7589 28.0241L3.70895 15.0102L16.7594 1.99635C17.214 1.54284 17.2152 0.806843 16.7617 0.352158C16.5342 0.124229 16.2361 0.0102635 15.9381 0.0102635C15.6408 0.0102636 15.3439 0.123467 15.1168 0.349814L1.24082 14.187C1.02185 14.4048 0.898984 14.7013 0.898984 15.0102C0.898984 15.3191 1.02221 15.6152 1.24082 15.8335Z"></svg>';
  var nextArr3 = '<svg width="18" height="30" viewBox="0 0 18 30" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16.7592 14.1768L2.8833 0.33925C2.42867 -0.113854 1.69262 -0.113092 1.23875 0.341594C0.785241 0.796221 0.786413 1.53268 1.2411 1.98614L14.291 15.0001L1.24063 28.0139C0.786003 28.4674 0.784831 29.2034 1.23829 29.6581C1.4658 29.886 1.76387 30 2.06194 30C2.35924 30 2.65613 29.8868 2.88324 29.6604L16.7592 15.8233C16.9781 15.6054 17.101 15.309 17.101 15.0001C17.101 14.6911 16.9778 14.395 16.7592 14.1768Z"></svg>';

  if ($('.b-slider__items').length) {
    $('.b-slider__items').owlCarousel({
      margin: 10,
      loop: true,
      autoWidth: 0,
      smartSpeed: 1000,
      items: 1,
      nav: 1,
      autoHeight: 1,
      dots: 0,
      navText: [prevArr3, nextArr3],
      responsive: {
        1481: {
          margin: 30,
          autoWidth: 1
        },
        480: {
          items: 3,
          autoWidth: 1
        }
      }
    });
  }

  $('.b-sorting__item-title').on('click', function (event) {
    event.preventDefault();
    $(this).closest('.b-sorting__item').toggleClass('is-opened');
  });
  $('.b-sorting__item-drop a').on('click', function (event) {
    event.preventDefault();
    $(this).closest('.b-sorting__item-drop').find('a').removeClass('active');
    $(this).addClass('active');
  });
  var prevArr1 = '<svg width="18" height="31" viewBox="0 0 18 31" fill="none"xmlns="http://www.w3.org/2000/svg"><path d="M1.24082 15.8335L15.1167 29.671C15.5713 30.1241 16.3074 30.1233 16.7612 29.6687C17.2148 29.214 17.2136 28.4776 16.7589 28.0241L3.70895 15.0102L16.7594 1.99635C17.214 1.54284 17.2152 0.806843 16.7617 0.352158C16.5342 0.124229 16.2361 0.0102635 15.9381 0.0102635C15.6408 0.0102636 15.3439 0.123467 15.1168 0.349814L1.24082 14.187C1.02185 14.4048 0.898984 14.7013 0.898984 15.0102C0.898984 15.3191 1.02221 15.6152 1.24082 15.8335Z" /></svg> ';
  var nextArr1 = '<svg width="18" height="30" viewBox="0 0 18 30" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16.7592 14.1768L2.8833 0.33925C2.42867 -0.113854 1.69262 -0.113092 1.23875 0.341594C0.785241 0.796221 0.786413 1.53268 1.2411 1.98614L14.291 15.0001L1.24063 28.0139C0.786003 28.4674 0.784831 29.2034 1.23829 29.6581C1.4658 29.886 1.76387 30 2.06194 30C2.35924 30 2.65613 29.8868 2.88324 29.6604L16.7592 15.8233C16.9781 15.6054 17.101 15.309 17.101 15.0001C17.101 14.6911 16.9778 14.395 16.7592 14.1768Z" /></svg>';

  if ($('.b-trust__items').length) {
    $('.b-trust__items').owlCarousel({
      speed: 500,
      loop: 1,
      margin: 10,
      dots: 0,
      autoplay: 1,
      items: 1,
      nav: 1,
      navText: [prevArr1, nextArr1],
      autoplaySpeed: 5000,
      smartSpeed: 1000,
      responsive: {
        1481: {
          items: 6,
          margin: 46,
          nav: 0
        },
        1025: {
          items: 4,
          margin: 20
        },
        641: {
          items: 3
        },
        480: {
          items: 2
        }
      }
    });
  }

  $('.n-news__button').on('click', function (event) {
    event.preventDefault();
    var newsClone = $(this).closest('.n-news').clone(true);
    $(this).closest('.n-news').after(newsClone);
    $(this).remove();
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