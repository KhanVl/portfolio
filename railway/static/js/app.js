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

  $(window).on('scroll', function (event) {
    if ($(window).scrollTop() > 120) {
      $('.app-header').addClass("is-fixed");
    } else {
      $('.app-header').removeClass("is-fixed");
    }
  }).trigger('scroll');
  $('.app-header__button').on('click', function (event) {
    event.preventDefault();
    $($(this).attr('href')).toggleClass('is-opened');
    $(this).toggleClass('is-opened');
  });

  if ($('.js-clone').length) {
    $('.js-clone').each(function (index, el) {
      $('.b-fixed__aside-in').prepend($(this).clone().attr('class', $(this).clone().attr('class').replace('app-header', 'b-fixed')));
    });
  }

  $('.b-fixed__menu li').each(function (index, el) {
    if ($(this).find('ul').length) {
      $(this).addClass('is-child');
      $(this).prepend('<div class="b-fixed__menu-button"></div>');
    }
  });
  $('.b-fixed__menu-button').on('click', function (event) {
    event.preventDefault();
    $(this).closest('li').find('> ul').slideToggle();
    $(this).toggleClass('is-opened');
  });
  $('.b-fixed__shadow, .b-fixed__close').on('click', function (event) {
    event.preventDefault();
    $('.b-fixed, [href="#siteMenu"]').removeClass('is-opened');
  });

  var _beforeShowDay = function beforeShowDay(events, date) {
    var res = {
      enabled: false
    };
    var eventsByDate = getEventsByDate(date, events);

    if (eventsByDate.length) {
      res.enabled = true;
      res.classes = 'event inner';
      res.tooltip = event.title;
    }

    return res;
  };

  var getEventsByDate = function getEventsByDate(date, events) {
    var eventData = [];
    $.each(events, function (key, event) {
      var from = new Date(event.at);
      from.setHours(0, 0, 0, 0);

      if (from.getTime() === date.getTime()) {
        eventData.push(event);
      }
    });
    return eventData;
  };

  var onChangeDate = function onChangeDate(e, events, dp) {
    var eventData = getEventsByDate(e.date, events);
    var items = '';

    if (eventData.length) {
      var dateHuman = eventData[0].dateHuman;
      $.each(eventData, function (k, v) {
        var itemImage = '';

        if (v.image) {
          itemImage = '<div style="background-image: url(' + v.image + ');" class="b-event__image"><img src="' + v.image + '" alt=""></div>';
        }

        items += '<div class="b-event__item">' + itemImage + '<div class="b-event__date"><div class="b-event__num">' + dateHuman.split(' ')[0] + '</div><div class="b-event__month">' + dateHuman.split(' ')[1] + '</div><div class="b-event__year">' + e.date.getFullYear() + '</div></div><div class="b-event__info"><div class="b-event__title">' + v.title + '</div><div class="b-event__text">' + v.content + '</div><a href="' + v.url + '" class="b-event__link">Подробнее</a></div></div>';
      });
    }

    $('.b-event__items').html(items);
  };

  if ($('.b-event').length) {
    var eventUrl = $('.b-event').data('url');

    var loadData = function loadData() {
      $.getJSON(eventUrl, function (events) {
        var dp = $('.dk-calendar');
        dp.find('.dk-calendar__holder').datepicker({
          todayBtn: false,
          language: 'ru',
          todayHighlight: false,
          beforeShowDay: function beforeShowDay(date) {
            return _beforeShowDay(events, date);
          }
        });
        dp.on('changeDate', function (e) {
          onChangeDate(e, events, dp);
        });
        dp.removeClass('dk-calendar_loading');
      });
    };

    loadData();
  }

  if ($('.b-gallery__items').length) {
    $('.b-gallery__items').slick({
      dots: true,
      infinite: true,
      prevArrow: $('.b-gallery__arrows .b-prev'),
      nextArrow: $('.b-gallery__arrows .b-next'),
      speed: 300,
      slidesToShow: 4,
      slidesToScroll: 2,
      responsive: [{
        breakpoint: 1320,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 2
        }
      }, {
        breakpoint: 980,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2
        }
      }, {
        breakpoint: 672,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }]
    });
  }

  if ($('.b-partners__items').length) {
    $('.b-partners__items').slick({
      dots: true,
      infinite: true,
      prevArrow: $('.b-partners__arrows .b-prev'),
      nextArrow: $('.b-partners__arrows .b-next'),
      autoplay: true,
      speed: 300,
      slidesToShow: 5,
      slidesToScroll: 2,
      responsive: [{
        breakpoint: 880,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 2
        }
      }, {
        breakpoint: 700,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 2
        }
      }, {
        breakpoint: 550,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2
        }
      }, {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }]
    });
  }

  $('.b-profhelped__title-menu').on('click', function (event) {
    event.preventDefault();
    $(this).toggleClass('is-opened');
    $('.b-profhelped__list').slideToggle();
  });

  if ($('.b-slider__items').length) {
    $('.b-slider__items').slick({
      dots: false,
      infinite: true,
      prevArrow: $('.b-slider__arrows .b-prev'),
      nextArrow: $('.b-slider__arrows .b-next'),
      speed: 1000,
      slidesToShow: 1,
      slidesToScroll: 1
    });
  }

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