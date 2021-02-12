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
    if ($(window).scrollTop() > 700) {
      $('.js-scroll').addClass('is-visible');
    } else {
      $('.js-scroll').removeClass('is-visible');
    }
  }).trigger('scroll');
  $(document).on('click', '.js-navigation', function (event) {
    event.preventDefault();
    $('html, body').animate({
      'scrollTop': $($(this).attr('href')).offset().top - 140
    }, 700);
  });
  var sliderFr = tns({
    container: '.b-block1__items',
    items: 4,
    mouseDrag: true,
    controlsContainer: ".b-block1__controls",
    navContainer: ".b-block1__thumbnails"
  });
  var sliderNews = tns({
    container: '.b-combo__news .b-combo__slider',
    items: 1,
    mouseDrag: true,
    navContainer: ".b-combo__news  .b-combo__thumbnails"
  });
  var sliderArticle = tns({
    container: '.b-combo__article .b-combo__slider',
    items: 1,
    mouseDrag: true,
    navContainer: ".b-combo__article  .b-combo__thumbnails"
  });
  var sliderRev = tns({
    container: '.b-reviews__slider',
    items: 1,
    mouseDrag: true,
    controlsContainer: ".b-reviews__controls",
    navContainer: ".b-reviews__thumbnails"
  });
  var sliderPics = tns({
    container: '.b-slider__block',
    items: 1,
    navContainer: '.b-slider__thumbnails',
    navAsThumbnails: true
  });
  $('.b-video__more').on('click', function (event) {
    event.preventDefault();
    $(this).hide();
    $('.b-video__item.is-hide').removeClass('is-hide');
  });
  var extendedVideo = $('[data-remodal-id=extendedVideo]').remodal();
  $('.is-video').on('click', function (event) {
    event.preventDefault();
    $('[data-remodal-id=extendedVideo] .remodal-content').html('<iframe width="700" height="380" src="' + $(this).data('video') + '" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>');
    event.preventDefault();
    extendedVideo.open();
  });
});