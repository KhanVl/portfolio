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

  $('.cookie__button').on('click', function (e) {
    e.preventDefault();
    $(this).parents('.cookie').remove();
  });
  $('.app-header__open').on('click', function (event) {
    event.preventDefault();
    $('.b-fixed').toggleClass('is-opened');
    $(this).toggleClass('is-opened');
  });
  $('.b-fixed__shadow, .b-fixed__close').on('click', function (event) {
    event.preventDefault();
    $('.b-fixed, .app-header__open').removeClass('is-opened');
  });
  $('.js-scroll').on('click', function (event) {
    event.preventDefault();
    $('.js-scroll, .b-fixed, .app-header__open').removeClass('is-opened');
    $(this).addClass('is-opened');
    $('html, body').animate({
      'scrollTop': $($(this).attr('href')).offset().top - 130
    }, 700);
  });
  $('.js-clone').each(function (e) {
    $('.b-fixed__container').append($(this).clone(true));
  });
  $(document).on('click', '.b-company__add', function (e) {
    e.preventDefault();

    if ($(this).hasClass('js-delete')) {
      $(this).closest('.b-company__item').remove();
    } else {
      var cloneElem = $(this).closest('.b-company__item').clone(true).addClass('is-add');
      cloneElem.find("input, textarea").val('').end().find('.not-clone').remove().end().find('.b-company__add').addClass('js-delete');
      $(this).closest('.b-company__item').after(cloneElem);
    }
  });
  $('.b-edit__add').on('click', function (e) {
    e.preventDefault();
    $(this).closest('.b-edit__item').before($(this).closest('.b-edit__item').prev('.b-edit__item').clone(true));
  });
  $('#responsiveTabsDemo').responsiveTabs({
    startCollapsed: 'accordion',
    animation: 'slide'
  });
  $(".b-settings__phone").mask("+7(999) 999-99-99");
  $('.is-child > a').on('click', function (event) {
    event.preventDefault();
    var elemWrap = $(this).closest('.is-child');
    elemWrap.toggleClass('is-opened');
    elemWrap.find('> ul').slideToggle();
  });
  $('.js-menu').on('click', function (e) {
    e.preventDefault();
    $('.b-dropdown__menu').toggleClass("is-opened");
  });
  $(".b-summary__phone").mask("+7(999) 999-99-99");
  $('.b-summary__add').on('click', function (e) {
    e.preventDefault();
    var cloneElem = $(this).closest('.b-summary__block').clone(true);
    cloneElem.find("input, textarea").val('').end().find('.not-clone').remove();
    $(this).closest('.b-summary__block').addClass('is-add');
    $(this).closest('.b-summary__block').after(cloneElem);
    $(this).closest('.b-summary__item').remove();
  });
  $('.js-today').on('click', function (event) {
    event.preventDefault();
    var today = new Date();
    today = today.getFullYear() + "-" + ((today.getMonth() + 1 < 10 ? '0' : '') + (today.getMonth() + 1)) + "-" + ((today.getDate() < 10 ? '0' : '') + today.getDate());
    $(this).prev('.js-last-date').val(today);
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