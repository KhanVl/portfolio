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

  $(document).on('scroll', function () {
    if ($(document).scrollTop() > 1) {
      $('.app-header__fixBlock').addClass('isScroll');
    } else if ($(document).scrollTop() == 0) {
      $('.app-header__fixBlock').removeClass('isScroll');
    }
  }).trigger('scroll');
  /**
       * Мобильное меню сайта
       */

  var asideMenuBtn = $('.b-aside-menu-btn');
  var asideMenu = $('.b-aside-menu');
  var asideHead = $('.b-aside-menu__head');
  var asideMenuContent = $('.b-aside-menu__content');
  var asideMenuScroller = $('.b-aside-menu__scroller-content');
  var asideMenuFoot = $('.b-aside-menu__foot');

  function openAsideMenu() {
    console.log('ASDASD');
    asideMenu.addClass('js-animate js-opening');
  }

  function closeAsideMenu() {
    asideMenu.removeClass('js-animate');
    setTimeout(function () {
      asideMenu.removeClass('js-opening');
    }, 150);
  }

  var pxScroller = document.querySelector('.b-aside-menu__scroller');
  asideMenuBtn.on('click', function (event) {
    event.preventDefault();
    openAsideMenu();
  });
  $('.b-aside-menu__close').on('click', function (event) {
    event.preventDefault();
    closeAsideMenu();
  });
  $('.b-aside-menu__overlay').on('click', function (event) {
    event.preventDefault();
    closeAsideMenu();
  });
  /**
     * Клонирование меню в мобильное
     */

  if ($.exists('.mainMenuUl')) {
    var newAsideNav = $('.mainMenuUl').clone(true);
    newAsideNav.removeClass('mainMenuUl contaner menu-default').addClass('aside-nav-list aside-nav-list_mainMenuUl').prependTo(asideMenuScroller);
  }

  $.each($('.aside-nav-list').find('li'), function (index, element) {
    if ($(element).find('ul').length) {
      var triggerIcon = ['<div class="svg-icon svg-icon--angle-down">', '<svg class="svg-icon__link" fill="#000000" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">', '<path d="M7 10l5 5 5-5z"/> <path d="M0 0h24v24H0z" fill="none"/>', '</svg>', '</div>'].join('');
      var subMenuTrigger = $('<div class="sub-menu-trigger">' + triggerIcon + '</div>');
      $(element).addClass('is-has-child').append(subMenuTrigger);
    }
  });

  if ($.exists('.aside-nav-list')) {
    $('.aside-nav-list').simpleMenu({
      timing: 500,
      menu: {
        trigger: '.sub-menu-trigger'
      }
    });
  }

  if ($('.b-companysNews--slider .b-companysNews__items').length) {
    var mainSlider1 = tns({
      container: '.b-companysNews--slider .b-companysNews__items',
      items: 1,
      speed: 600,
      mouseDrag: true,
      loop: true,
      nav: false,
      controls: true,
      autoHeight: true,
      controlsContainer: ".b-companysNews--slider .b-companysNews__controls",
      responsive: {
        769: {
          gutter: 50,
          items: 2
        },
        1025: {
          gutter: 36,
          controls: false,
          items: 3
        }
      }
    });
  }

  ;

  if ($('.b-companysNews--slider2 .b-companysNews__items').length) {
    var mainSlider2 = tns({
      container: '.b-companysNews--slider2 .b-companysNews__items',
      items: 1,
      speed: 600,
      mouseDrag: true,
      loop: true,
      nav: false,
      controls: true,
      autoHeight: true,
      controlsContainer: ".b-companysNews--slider2 .b-companysNews__controls",
      responsive: {
        769: {
          gutter: 50,
          items: 2
        },
        1025: {
          gutter: 36,
          controls: false,
          items: 3
        }
      }
    });
  }

  ;

  if ($('.b-action__slider').length) {
    var actionSlider = tns({
      container: '.b-action__slider',
      items: 1,
      speed: 600,
      mouseDrag: true,
      loop: true,
      nav: true,
      controls: false
    });
  }

  if ($('#contactMap').length) {
    var init = function init() {
      var map = new ymaps.Map("contactMap", {
        center: [55.770811, 37.647405],
        zoom: 18,
        controls: ['zoomControl'],
        behaviors: ['drag']
      });

      for (var i = 0; i < placemarks.length; i++) {
        geoObjects[i] = new ymaps.Placemark([placemarks[i].latitude, placemarks[i].longitude], {
          hintContent: placemarks[i].hintContent,
          balloonContent: placemarks[i].balloonContent
        }, {
          iconLayout: 'default#image',
          iconImageHref: 'img/map-icon.png',
          iconImageSIze: [25, 32],
          iconImageOffset: [-12, -16]
        });
      }

      var clusterer = new ymaps.Clusterer({});
      map.geoObjects.add(clusterer);
      clusterer.add(geoObjects);
    };

    var placemarks = [{
      latitude: 55.770811,
      longitude: 37.647405,
      hintContent: 'Садовая-Черногрязская улица, 3Ас1',
      balloonContent: 'Садовая-Черногрязская улица, 3Ас1'
    }];
    ymaps.ready(init);
    var geoObjects = [];
  }

  if ($('.b-history__slider').length) {
    $('.b-history__item').each(function (index, el) {
      var item = '#' + $(this).attr('id');
      var itemSlider = item + ' .b-history__slider';
      var sliderHis = tns({
        container: itemSlider,
        items: 1,
        controls: false,
        navPosition: 'bottom',
        mouseDrag: true
      });
      $('.b-history__list').append('<li><a href="' + item + '">' + $(item).find('.b-history__year').html() + '</a></li>');
    });
  }

  $(document).on('click', '.b-history__list a', function (event) {
    event.preventDefault();
    $('html, body').animate({
      'scrollTop': $($(this).attr('href')).offset().top - 120
    }, 700);
  });
  {}

  if ($('.b-offer').length) {
    $('.b-offer:not(.b-offer--catalog)').each(function (index, el) {
      $(this).find('.b-offer__slider, .b-offer__controls').addClass('js-slider' + index);

      if ($(this).hasClass('b-offer--one')) {
        console.log('test');
        var offerSlider = tns({
          container: '.b-offer__slider.js-slider' + index,
          items: 1,
          speed: 600,
          mouseDrag: true,
          loop: true,
          nav: false,
          controls: true,
          autoHeight: true,
          controlsContainer: ".b-offer__controls.js-slider" + index
        });
      } else {
        console.log('test2');
        var offerSlider = tns({
          container: '.b-offer__slider.js-slider' + index,
          items: 1,
          speed: 600,
          mouseDrag: true,
          loop: true,
          nav: false,
          controls: true,
          autoHeight: true,
          controlsContainer: ".b-offer__controls.js-slider" + index,
          responsive: {
            560: {
              items: 2
            },
            769: {
              items: 3
            },
            1181: {
              items: 4
            }
          }
        });
      }
    });
  }

  ;

  if ($('.b-offer__header').length) {
    var media1024max = true;
    var media1024min = true;
    $(window).on('resize', function (event) {
      if (window.matchMedia("(max-width: 1024px)").matches && media1024max) {
        media768max = false;
        media768min = true;
        var offerHeader = $('.b-offer__header');
        $('.b-offer--catalog').prepend(offerHeader);
      } else if (window.matchMedia("(min-width: 1025px)").matches && media1024min) {
        media768max = true;
        media768min = false;
        var offerHeader = $('.b-offer__header');
        $('.b-offer__content').prepend(offerHeader);
      }
    }).trigger('resize');
  }

  $('.b-offer__search-button').on('click', function (event) {
    event.preventDefault();
    $('.b-offer__search-button, .b-offer__search').toggleClass('is-opened');
  });

  if ($('.b-product__slider').length) {
    var sliderThum;
    var sliderArrow2 = '<svg width="12" height="7" viewBox="0 0 12 7"  xmlns="http://www.w3.org/2000/svg"><path d="M1.83895 0.31045L6.0056 4.43531L10.1722 0.31045C10.2717 0.212025 10.3897 0.133951 10.5196 0.0806839C10.6495 0.0274169 10.7887 1.03707e-09 10.9293 0C11.0699 -1.03707e-09 11.2092 0.0274169 11.3391 0.0806839C11.469 0.133951 11.587 0.212025 11.6864 0.31045C11.7858 0.408874 11.8647 0.525721 11.9185 0.654319C11.9723 0.782917 12 0.920748 12 1.05994C12 1.19913 11.9723 1.33696 11.9185 1.46556C11.8647 1.59416 11.7858 1.71101 11.6864 1.80943L6.75731 6.6891C6.65796 6.78765 6.53996 6.86584 6.41005 6.91919C6.28014 6.97254 6.14087 7 6.00023 7C5.85958 7 5.72032 6.97254 5.59041 6.91919C5.4605 6.86584 5.34249 6.78765 5.24314 6.6891L0.314049 1.80943C0.214496 1.71108 0.135515 1.59426 0.0816267 1.46565C0.0277379 1.33704 0 1.19917 0 1.05994C0 0.920708 0.0277379 0.782841 0.0816267 0.654233C0.135515 0.525625 0.214496 0.408802 0.314049 0.31045C0.732861 -0.0935314 1.42014 -0.104162 1.83895 0.31045Z" /></svg> ';
    var sliderProduction = tns({
      container: '.b-product__slider',
      items: 1,
      loop: false,
      mouseDrag: true,
      navContainer: ".b-product__thumbnails",
      controlsText: [sliderArrow2, sliderArrow2]
    });

    if ($('.b-product__thumbnails').length) {
      sliderThum = tns({
        container: '.b-product__thumbnails',
        items: 2,
        loop: false,
        swipeAngle: false,
        mouseDrag: true,
        controls: false,
        gutter: 10,
        nav: false,
        responsive: {
          640: {
            items: 3
          },
          768: {
            items: 4
          },
          1024: {
            gutter: 20,
            items: 5
          }
        }
      });
    }

    sliderProduction.events.on('transitionEnd', function (info, eventName) {
      // direct access to info object
      sliderThum.goTo(info.index);
    });
  }

  $(document).on('click', '.b-production__link', function (event) {
    event.preventDefault();
    var thisBlock = $(this).closest('.b-production');
    thisBlock.find('.b-production__link').removeClass('is-opened');
    $(this).addClass('is-opened');
    thisBlock.find('.b-production__block').slideUp();
    thisBlock.find($(this).attr('href')).slideDown();
  });

  if ($('.b-production').length) {
    var media768max = true;
    var media768min = true;
    $(window).on('resize', function (event) {
      if (window.matchMedia("(max-width: 768px)").matches && media768max) {
        media768max = false;
        media768min = true;
        var itemsHeader = $('.b-production__header-item--green');
        $('.b-production').after('<div class="b-production is-mobile"><div class="b-production__header"></div><div class="b-production__content"></div></div>');
        $('.b-production.is-mobile .b-production__header').html(itemsHeader);
        $('.b-production__header-item--green .b-production__link').each(function (index, el) {
          $('.b-production.is-mobile .b-production__content').append($($(this).attr('href')));
        });
        $('.b-production__link').removeClass('is-opened');
        $('.b-production__block').slideUp();
        $('.b-production__header-item--green .b-production__link').first().trigger('click');
        $('.b-production__header-item--orange .b-production__link').first().trigger('click');
      } else if (window.matchMedia("(min-width: 769px)").matches && media768min) {
        media768max = true;
        media768min = false;
        var itemsHeader = $('.b-production__header-item--green');
        $('.b-production:not(.is-mobile) .b-production__header').append(itemsHeader);
        $('.b-production:not(.is-mobile) .b-production__content').append($('.b-production.is-mobile .b-production__content').html());
        $('.b-production__link').removeClass('is-opened');
        $('.b-production__block').slideUp();
        $('.b-production__header .b-production__link').first().trigger('click');
        $('.b-production.is-mobile').remove();
      }
    }).trigger('resize');
  }

  $(document).on('click', '.b-tabs__link:not(.is-link)', function (event) {
    event.preventDefault();
    $(this).closest('.b-tabs__item').find('.b-tabs__content').stop().slideToggle();
    $(this).toggleClass('is-opened');
  });

  if ($('.b-topMenu').length) {
    var title = '';

    if ($('.b-topMenu a').hasClass('active')) {
      title = $('.b-topMenu a.active').html();
    } else {
      title = $('.b-topMenu a:first-child').html();
    }

    $('.b-topMenu').prepend('<div class="b-topMenu__button"><span class="b-topMenu__button-icon"></span>' + title + '<span class="b-topMenu__button-icon2"></span></div>');
  }

  $(document).on('click', '.b-topMenu__button', function (event) {
    event.preventDefault();
    $('.b-topMenu').toggleClass('is-opened');
  });

  if ($('.productionSlider__slider').length) {
    var sliderThum;
    var sliderArrow2 = '<svg width="12" height="7" viewBox="0 0 12 7"  xmlns="http://www.w3.org/2000/svg"><path d="M1.83895 0.31045L6.0056 4.43531L10.1722 0.31045C10.2717 0.212025 10.3897 0.133951 10.5196 0.0806839C10.6495 0.0274169 10.7887 1.03707e-09 10.9293 0C11.0699 -1.03707e-09 11.2092 0.0274169 11.3391 0.0806839C11.469 0.133951 11.587 0.212025 11.6864 0.31045C11.7858 0.408874 11.8647 0.525721 11.9185 0.654319C11.9723 0.782917 12 0.920748 12 1.05994C12 1.19913 11.9723 1.33696 11.9185 1.46556C11.8647 1.59416 11.7858 1.71101 11.6864 1.80943L6.75731 6.6891C6.65796 6.78765 6.53996 6.86584 6.41005 6.91919C6.28014 6.97254 6.14087 7 6.00023 7C5.85958 7 5.72032 6.97254 5.59041 6.91919C5.4605 6.86584 5.34249 6.78765 5.24314 6.6891L0.314049 1.80943C0.214496 1.71108 0.135515 1.59426 0.0816267 1.46565C0.0277379 1.33704 0 1.19917 0 1.05994C0 0.920708 0.0277379 0.782841 0.0816267 0.654233C0.135515 0.525625 0.214496 0.408802 0.314049 0.31045C0.732861 -0.0935314 1.42014 -0.104162 1.83895 0.31045Z" /></svg> ';
    var sliderProduction = tns({
      container: '.productionSlider__slider',
      items: 1,
      loop: false,
      mouseDrag: true,
      navContainer: ".productionSlider__thumbnails",
      controlsText: [sliderArrow2, sliderArrow2]
    });

    if ($('.productionSlider__thumbnails').length) {
      sliderThum = tns({
        container: '.productionSlider__thumbnails',
        items: 2,
        loop: false,
        swipeAngle: false,
        mouseDrag: true,
        controls: false,
        gutter: 10,
        nav: false,
        responsive: {
          640: {
            items: 3
          },
          768: {
            items: 5
          },
          1024: {
            gutter: 20,
            items: 7
          }
        }
      });
    }

    sliderProduction.events.on('transitionEnd', function (info, eventName) {
      // direct access to info object
      sliderThum.goTo(info.index);
    });
  }

  var whiteArrowSlider = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18.03 51.08"><defs><style>.cls-1{fill:none;stroke:#fff;stroke-miterlimit:10;stroke-width:2px;}</style></defs><title>Р РµСЃСѓСЂСЃ 11</title><g id="РЎР»РѕР№_2" data-name="РЎР»РѕР№ 2"><g id="РЎР»РѕР№_1-2" data-name="РЎР»РѕР№ 1"><polyline class="cls-1" points="17.19 50.54 1.19 25.54 17.19 0.54"/></g></g></svg>';

  if ($('.topSlider__slider').length) {
    var mainSlider = tns({
      container: '.topSlider__slider',
      items: 1,
      speed: 600,
      touch: false,
      mouseDrag: true,
      loop: true,
      nav: true,
      autoHeight: true,
      controlsText: [whiteArrowSlider, whiteArrowSlider]
    });
  }

  ;
});