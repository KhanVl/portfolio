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



  // открытие меню
  $('.js-column').on('click', function(event) {

    event.preventDefault();
    var type = $(this).data('type');

    if (type == 'menu') {
      $('.b-column--menu').toggleClass('is-opened');
    } else {
      $('.b-column--cart').toggleClass('is-opened');
    }


  });

  if ($('.app-header__menu').length) {
    var cloneBlock = $('.app-header__menu > ul').clone().addClass('is-mobile desktop-list');
    $('.b-column--menu .b-column__content').prepend(cloneBlock);
  }

  if ($('.app-header__phone').length) {
    var cloneBlock = $('.app-header__phone').clone().removeAttr('class').addClass('is-mobile b-column__phone');
    $('.b-column--menu .b-column__content').append(cloneBlock);
  }

  if ($('.app-header__time').length) {
    var cloneBlock = $('.app-header__time').clone().removeAttr('class').addClass('is-mobile b-column__time');
    $('.b-column--menu .b-column__content').append(cloneBlock);
  }

  $('.is-search').on('click', function(event) {
    event.preventDefault();
    $('.app-header__form').toggleClass('is-opened');
  });



  $('.b-amount__button').on('click', function(event) {
    event.preventDefault();
    
    var amountItem = $(this).closest('.b-amount');
    var amount = Number(amountItem.find('.b-amount__number').html());

    if ($(this).hasClass('b-amount__button--plus')) {
      
      amount = amount + 1;
      
    } else if (amount != 0) {
      amount = amount - 1;
    }
 

    amountItem.find('.b-amount__number').html(amount);

  });

  $('.b-filter__preference-button').on('click', function(event) {
    event.preventDefault();
    $('.b-filter__preference-button, .b-filter__preference-content').toggleClass('is-opened');
  });

  $(document).on('click','.b-filter__preference-item', function(event) {
    event.preventDefault();
    $('.b-filter__preference-block').append($(this));
  });

  $('.b-filter__preference-reset').on('click', function(event) {
    event.preventDefault();
    $('.b-filter__preference-content').prepend($('.b-filter__preference-block').html());
    $('.b-filter__preference-block').html("");
  });

  $('.b-filter__close, .b-filter__open').on('click', function(event) {
    event.preventDefault();
    $('.b-filter__content').toggleClass('is-opened');
  });

    
  //=require ../_blocks/**/*.js
});
