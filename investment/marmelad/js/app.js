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
  opts = Object.assign({
    tag: 'div',
    type: 'icons',
    class: '',
    mode: 'inline',
    url: '',
  }, opts);

  let external = '';
  let typeClass = '';

  if (opts.mode === 'external') {
    external = `${opts.url}/sprite.${opts.type}.svg`;
  }

  if (opts.type !== 'icons') {
    typeClass = ` svg-icon--${opts.type}`;
  }

  opts.class = opts.class ? ` ${opts.class}` : '';

  return `
    <${opts.tag} class="svg-icon svg-icon--${name}${typeClass}${opts.class}" aria-hidden="true" focusable="false">
      <svg class="svg-icon__link">
        <use xlink:href="${external}#${name}"></use>
      </svg>
    </${opts.tag}>
  `;
}

/* ^^^
 * JQUERY Actions
 * ========================================================================== */
$(function() {

  'use strict';

  /**
   * определение существования элемента на странице
   */
  $.exists = (selector) => $(selector).length > 0;

  var arrowRight = '<svg width="20" height="34" viewBox="0 0 20 34" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 2L17 17L2 32" stroke-width="4"/></svg> ';
  var arrowLeft = '<svg width="20" height="34" viewBox="0 0 20 34" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18 2L3 17L18 32" stroke-width="4"/></svg> ';


  $(document).on('scroll', function (event) {
    if ($(document).scrollTop() > 0) {
      $('.app-header').addClass('is-fixed');
    } else {
      $('.app-header').removeClass('is-fixed');
    }
  }).trigger('scroll');

  $('.app-header__button').on('click', function(event) {
    event.preventDefault();
    $('.app-header').toggleClass('is-opened');
  });

  //=require ../_blocks/**/*.js

  if ($('.b-tabs').length) {
    
    $('.b-tabs').each(function(index, el) {
      $(this).responsiveTabs({
        animation: 'slide',
        rotate: false,
        startCollapsed: 'accordion',
        collapsible: 'accordion',
      });
    });
    
  }

  if ($('.b-calc__tabs').length) {

    $(document).on('click', '.b-calc__tabs .r-tabs-anchor', function(event) {
      var item = $(this);
      setTimeout(function() {
        var position = item.offset().top;
        var height = item.outerHeight();
        position = position - height;
        $('html, body').animate({'scrollTop':position}, 700);
      }, 700);
      
    });

    
    $('.b-calc__tabs').each(function(index, el) {
      $(this).responsiveTabs({
        rotate: false,
        startCollapsed: false,
        collapsible: false,
      });
    });
    
  }
  
});
