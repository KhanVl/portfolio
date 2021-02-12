/* ^^^
 * Глобальные-вспомогательные функции
 * ========================================================================== */

/* ^^^
 * Viewport Height Correction
 *
 * @link https://www.npmjs.com/package/postcss-viewport-height-correction
 * ========================================================================== */
function setViewportProperty(){
  var vh = window.innerHeight * 0.01;
  document.documentElement.style.setProperty('--vh', vh + 'px');
}
window.addEventListener('resize', setViewportProperty);
setViewportProperty(); // Call the fuction for initialisation

/* ^^^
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

  $('input[type=checkbox],input[type=file]').not('.no-styler').styler();

  //$('input[type=checkbox],input[type=file]').trigger('refresh');

  var headerFlag = false;
  var aboutSliderFlag = false;

  var bigAboutSlider        = $('.about-slider--big-item .about-slider__block');
  var bigAboutSliderOptions = {
          items: 1,
          dots: false,
          smartSpeed: 1000,
          nav: true,
          navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>']
    };
  var bigAboutSliderItems   = bigAboutSlider.find('.about-slider__block-item');
  var bigAboutSliderHtml    = bigAboutSlider.html();

  $(window).on('resize', function(event) {

    if (window.matchMedia("(max-width:750px)").matches) {
        if (!headerFlag) {
            $('.app-header__callback').prependTo('.app-header__layout--logo');
            $('.app-header__socials').appendTo('.b-aside-menu__layout--menu');
            $('.app-header__menu-button-wrap').appendTo('.app-header__layout--logo');

            if($.exists($('.why__blocks, .c-products__items'))) {
              $('.why__blocks, .c-products__items').addClass('owl-carousel').owlCarousel({
                items     : 1,
                nav       : true,
                dots      : false,
                navText   : ['<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="#000" stroke-width="4"/></svg>','<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="#000" stroke-width="4"/></svg>']
              });
            }

            if($.exists($('.about-slider--big-item'))) {
              bigAboutSlider.trigger('destroy.owl.carousel').html(bigAboutSliderItems).owlCarousel(bigAboutSliderOptions);
            }

            headerFlag = true;
        }
    } else {
        if (headerFlag) {
          $('.app-header__callback').prependTo('.app-header__layout--call');
          $('.app-header__callback').after($('.app-header__socials'));
          $('.app-header__menu-button-wrap').appendTo('.app-header__layout--call');

          if($.exists($('.why__blocks, .c-products__items'))) {
            $('.why__blocks, .c-products__items').trigger('destroy.owl.carousel').removeClass('owl-carousel');
          }

          if($.exists($('.about-slider--big-item'))) {
            bigAboutSlider.trigger('destroy.owl.carousel').html(bigAboutSliderHtml).owlCarousel(bigAboutSliderOptions);

          }


            headerFlag = false;
        }
    }
  }).trigger('resize');

  function getScrollbarWidth() {
      var outer = document.createElement("div");
      outer.style.visibility = "hidden";
      outer.style.width = "100px";
      outer.style.msOverflowStyle = "scrollbar"; // needed for WinJS apps

      document.body.appendChild(outer);

      var widthNoScroll = outer.offsetWidth;
      // force scrollbars
      outer.style.overflow = "scroll";

      // add innerdiv
      var inner = document.createElement("div");
      inner.style.width = "100%";
      outer.appendChild(inner);

      var widthWithScroll = inner.offsetWidth;

      // remove divs
      outer.parentNode.removeChild(outer);

      return widthNoScroll - widthWithScroll;
  };

  ;(function () {
      var bgCover = $('[data-section-bg]');

      if (!$.exists(bgCover)) {
          return;
      }

      var cover = function cover() {
          var self = $(this);
          var selfBg = self.data('section-bg');

          if (selfBg) {
              self.css('background-image', 'url(' + selfBg + ')');
          }
      };

      $.each(bgCover, cover);
  })();

  $(function() {
        $('input[type=tel]').attr('placeholder', '+7(___) ___-____').mask("+7(999) 999-9999");
    });

  //=require ../_blocks/**/*.js
});
