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

  var scrollPos;

  $('.app-header__menu-button').on('click', function(event) {
    event.preventDefault();
    if ($(this).hasClass('is-opened')) {

      scrollPos = $(window).scrollTop();
      
      $(this).removeClass('is-opened');
      $('body').removeClass('nav-active');
      
    } else {

      $(this).addClass('is-opened');
      $('body').addClass('nav-active');

    }
  });

  $(window).on('scroll', function(event) {


    if ($(window).scrollTop() > 0) {
      $('.app-header').addClass("is-fixed");
    } else {
      $('.app-header').removeClass("is-fixed");
    }

    // animation 
    if ($(window).scrollTop() >= $('.b-return').offset().top - $('.b-return').outerHeight()) {
      $('.b-return').addClass('is-visible');
    } 


    // animation 
    if ($(window).scrollTop() >= $('.b-question').offset().top - $('.b-question').outerHeight()) {
      $('.b-question').addClass('is-visible');
    }  


    // animation 
    if ($(window).scrollTop() >= $('.b-first').offset().top - $('.b-first').outerHeight()) {
      $('.b-first, .app-header').addClass('is-visible');
    }  


    // animation 
    if ($(window).scrollTop() >= $('.b-work').offset().top - $('.b-work').outerHeight()) {
      $('.b-work').addClass('is-visible');
    }  



    // animation 
    if ($(window).scrollTop() >= $('.b-rating').offset().top - $('.b-rating').outerHeight()) {
      $('.b-rating').addClass('is-visible');
    } 



    // animation 
    if ($(window).scrollTop() >= $('.b-reviews').offset().top - $('.b-reviews').outerHeight()) {
      $('.b-reviews').addClass('is-visible');
    }  




    // animation 
    if ($(window).scrollTop() >= $('.b-insider').offset().top - $('.b-insider').outerHeight()) {
      $('.b-insider').addClass('is-visible');
    }  




    // animation 
    if ($(window).scrollTop() >= $('.b-info').offset().top - $('.b-info').outerHeight()) {
      $('.b-info').addClass('is-visible');
    }  


    
  }).trigger('scroll');


    var locationWindow = $('[data-remodal-id=loacation]').remodal();
    
    $('.js-loacation').on('click', function(event) {
        event.preventDefault();
        locationWindow.open();
    });

    $('.l-list__item a').on('click', function(event) {
      event.preventDefault();
      locationWindow.close();
      $('.js-loacation').html($(this).html());
    });

    $('.js-scroll').on('click', function(event) {
      event.preventDefault();
      $('.nav-active, .app-header__menu-button').removeClass('nav-active is-opened');
      $('html, body').animate({'scrollTop':$($(this).attr('href')).offset().top - 100}, 700);

    });


  //=require ../_blocks/**/*.js
});
