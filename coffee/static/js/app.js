"use strict";

function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

/* ^^^
 * Глобальные-вспомогательные функции
 * ========================================================================== */

/* ^^^
 * Viewport Height Correction
 *
 * @link https://www.npmjs.com/package/postcss-viewport-height-correction
 * ========================================================================== */
function setViewportProperty() {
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

  $('input[type=checkbox],input[type=file]').not('.no-styler').styler(); //$('input[type=checkbox],input[type=file]').trigger('refresh');

  var headerFlag = false;
  var aboutSliderFlag = false;
  var bigAboutSlider = $('.about-slider--big-item .about-slider__block');
  var bigAboutSliderOptions = {
    items: 1,
    dots: false,
    smartSpeed: 1000,
    nav: true,
    navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>']
  };
  var bigAboutSliderItems = bigAboutSlider.find('.about-slider__block-item');
  var bigAboutSliderHtml = bigAboutSlider.html();
  $(window).on('resize', function (event) {
    if (window.matchMedia("(max-width:750px)").matches) {
      if (!headerFlag) {
        $('.app-header__callback').prependTo('.app-header__layout--logo');
        $('.app-header__socials').appendTo('.b-aside-menu__layout--menu');
        $('.app-header__menu-button-wrap').appendTo('.app-header__layout--logo');

        if ($.exists($('.why__blocks, .c-products__items'))) {
          $('.why__blocks, .c-products__items').addClass('owl-carousel').owlCarousel({
            items: 1,
            nav: true,
            dots: false,
            navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="#000" stroke-width="4"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="#000" stroke-width="4"/></svg>']
          });
        }

        if ($.exists($('.about-slider--big-item'))) {
          bigAboutSlider.trigger('destroy.owl.carousel').html(bigAboutSliderItems).owlCarousel(bigAboutSliderOptions);
        }

        headerFlag = true;
      }
    } else {
      if (headerFlag) {
        $('.app-header__callback').prependTo('.app-header__layout--call');
        $('.app-header__callback').after($('.app-header__socials'));
        $('.app-header__menu-button-wrap').appendTo('.app-header__layout--call');

        if ($.exists($('.why__blocks, .c-products__items'))) {
          $('.why__blocks, .c-products__items').trigger('destroy.owl.carousel').removeClass('owl-carousel');
        }

        if ($.exists($('.about-slider--big-item'))) {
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
    var widthNoScroll = outer.offsetWidth; // force scrollbars

    outer.style.overflow = "scroll"; // add innerdiv

    var inner = document.createElement("div");
    inner.style.width = "100%";
    outer.appendChild(inner);
    var widthWithScroll = inner.offsetWidth; // remove divs

    outer.parentNode.removeChild(outer);
    return widthNoScroll - widthWithScroll;
  }

  ;
  ;

  (function () {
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

  $(function () {
    $('input[type=tel]').attr('placeholder', '+7(___) ___-____').mask("+7(999) 999-9999");
  });

  (function () {
    if (!$('#footermap').length) {
      return;
    }

    ymaps.ready(init);
    var myMap, myPlacemark;

    function init() {
      myMap = new ymaps.Map("footermap", {
        center: [55.749813, 37.537878],
        zoom: 17,
        controls: []
      });
      myPlacemark = new ymaps.Placemark([55.749813, 37.537878], {
        hintContent: 'Москва',
        balloonContent: ''
      }, {
        iconLayout: 'default#image',
        iconImageHref: 'img/balun.png',
        iconImageSize: [42, 59],
        iconImageOffset: [-10, -70]
      });
      myMap.geoObjects.add(myPlacemark);
    }
  })();

  if ($.exists($('.about-slider__block'))) {
    if ($('.about-slider').hasClass('about-slider--big-item')) {
      var aboutSlider = $('.about-slider__block').addClass('owl-carousel').owlCarousel({
        items: 1,
        dots: false,
        smartSpeed: 1000,
        nav: true,
        navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>']
      });
    } else {
      var aboutSlider = $('.about-slider__block').addClass('owl-carousel').owlCarousel({
        items: 3,
        loop: false,
        margin: 40,
        dots: false,
        autoplayTimeout: 7000,
        autoplayHoverPause: true,
        smartSpeed: 1000,
        autoWidth: false,
        nav: true,
        navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>'],
        responsive: {
          0: {
            items: 1,
            autoWidth: false
          },
          601: {
            items: 2,
            autoWidth: false
          },
          751: {
            items: 3,
            autoWidth: false
          },
          980: {
            items: 3,
            autoWidth: false
          },
          981: {
            items: 3,
            autoWidth: true
          }
        },
        onInitialized: function onInitialized() {
          setTimeout(function () {
            aboutSlider.trigger('refresh.owl.carousel');
          }, 200);
        }
      });
    }
  }

  $('.accordion__item-topline').on('click', function (event) {
    event.preventDefault();
    $(this).find('.accordion__item-trigger').toggleClass('active').closest('.accordion__item').find('.accordion__item-bottom').stop().slideToggle();
  });
  ;

  (function () {
    $.preventScrolling = function (selector, options) {
      // запрещаем прокрутку страницы при прокрутке элемента
      var defaults = {
        classes: {
          scrolled: 'is-scrolled',
          onTop: 'is-onTop',
          onBottom: 'is-onBottom'
        },
        onTop: function onTop() {},
        onBottom: function onBottom() {}
      };
      var options = $.extend({}, defaults, options);
      var scroller = $(selector);
      scroller.on('scroll', function () {
        if (scroller.scrollTop() == 0) {
          scroller.addClass(options.classes.onTop).removeClass(options.classes.onBottom);
        }

        if (scroller.scrollTop() == scroller[0].scrollHeight - scroller.height()) {
          scroller.removeClass(options.classes.onTop).addClass(options.classes.onBottom);
        }
      });

      if (scroller[0].scrollHeight > scroller.height()) {
        scroller.addClass('with-scroll');
      } else {
        scroller.removeClass('with-scroll');
      }

      $(window).on('resize', function () {
        if (scroller[0].scrollHeight > scroller.height()) {
          scroller.addClass('with-scroll');
        } else {
          scroller.removeClass('with-scroll');
        }
      });
      scroller.off('mousewheel DOMMouseScroll').on('mousewheel DOMMouseScroll', function (e) {
        var scrollTo = null;

        if (e.type == 'mousewheel') {
          scrollTo = e.originalEvent.wheelDelta * -1;
        } else if (e.type == 'DOMMouseScroll') {
          scrollTo = 40 * e.originalEvent.detail;
        }

        if (scrollTo && scroller[0].scrollHeight > scroller.height()) {
          e.stopPropagation();
          e.preventDefault();
          $(this).scrollTop(scrollTo + $(this).scrollTop());
        }
      });
    };
  })();
  /**
     * Мобильное меню сайта
     */


  var asideMenuBtn = $('.app-header__menu-button');
  var asideMenu = $('.b-aside-menu');
  var asideHead = $('.b-aside-menu__head');
  var asideMenuContent = $('.b-aside-menu__content');
  var asideMenuScroller = $('.b-aside-menu__scroller-content');
  var asideMenuFoot = $('.b-aside-menu__foot');

  function openAsideMenu() {
    asideMenuBtn.addClass('js-opening');
    asideMenu.css('padding-right', getScrollbarWidth() + 'px').addClass('js-animate js-opening');
    $('body').addClass('menu-fixed').css('padding-right', getScrollbarWidth() + 'px');
    $('.app-header').css('padding-right', getScrollbarWidth() + 'px');
  }

  function closeAsideMenu() {
    asideMenu.removeClass('js-opening');
    asideMenuBtn.removeClass('js-opening');
    $('body').removeClass('menu-fixed').css('padding-right', 0);
    $('.app-header').css('padding-right', 0);
    asideMenu.css('padding-right', 0).removeClass('js-animate');
  }

  asideMenuBtn.on('pointerup', function (event) {
    event.preventDefault();

    if ($(this).hasClass('js-opening')) {
      closeAsideMenu();
    } else {
      openAsideMenu();
    }
  });
  /**
     * запрещаем прокрутку страницы при прокрутке бокового-мобильного
     */

  $.preventScrolling($('.b-aside-menu__scroller'));
  /**
     * Клонирование верхнего-левого меню в боковое-мобильное
     */

  if ($.exists('.app-header__menu')) {
    var newTopNav = $('.app-header__menu').clone();
    newTopNav.removeClass('app-header__menu').addClass('aside-nav-list aside-nav-list__app-header-menu').appendTo(asideMenuScroller);
  }

  if ($.exists($('.brand'))) {
    $('.brand__block').addClass('owl-carousel').owlCarousel({
      items: 3,
      dots: false,
      margin: 40,
      smartSpeed: 1000,
      nav: true,
      responsive: {
        0: {
          items: 1
        },
        481: {
          items: 2
        },
        751: {
          items: 3
        }
      },
      navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>']
    });
  }

  if ($('.c-collection__slider').length) {
    $('.c-collection__slider').each(function (index, el) {
      var itemsLength = $(this).find('.c-collection__item').length;
      var startPosition = 3;

      if (itemsLength == 3) {
        startPosition = 2;
      }

      $(this).owlCarousel({
        dots: 0,
        nav: 1,
        items: 1,
        startPosition: 1,
        navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>'],
        responsive: {
          580: {
            items: 2
          },
          768: {
            items: 3
          },
          1181: {
            center: 1,
            items: 6.4,
            startPosition: startPosition
          }
        }
      });
    });
    $('.c-collection__part:not(.active)').hide();
  }

  $('.c-collection__list-item').on('click', function (event) {
    event.preventDefault();

    if (!$(this).hasClass('active')) {
      $('.c-collection__part').slideUp();
      $('.c-collection__list-item, .c-collection__part').removeClass('active');
      $(this).addClass('active');
      $($(this).attr('href')).slideDown();
    }
  });
  $('.c-gallery__slider').owlCarousel({
    items: 1.2,
    center: 1,
    nav: 0,
    dots: 0,
    smartSpeed: 1000,
    margin: 10,
    loop: 1,
    navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>'],
    responsive: {
      751: {
        items: 2
      },
      981: {
        margin: 20,
        items: 3.2
      },
      1181: {
        margin: 40,
        items: 3.8
      }
    }
  });

  var initPhotoSwipeFromDOM = function initPhotoSwipeFromDOM(gallerySelector) {
    // parse slide data (url, title, size ...) from DOM elements 
    // (children of gallerySelector)
    var parseThumbnailElements = function parseThumbnailElements(el) {
      var thumbElements = el.childNodes,
          numNodes = thumbElements.length,
          items = [],
          figureEl,
          linkEl,
          size,
          item;

      for (var i = 0; i < numNodes; i++) {
        figureEl = thumbElements[i]; // <figure> element
        // include only element nodes 

        if (figureEl.nodeType !== 1) {
          continue;
        }

        linkEl = figureEl.children[0]; // <a> element

        size = linkEl.getAttribute('data-size').split('x'); // create slide object

        item = {
          src: linkEl.getAttribute('href'),
          w: parseInt(size[0], 10),
          h: parseInt(size[1], 10)
        };

        if (figureEl.children.length > 1) {
          // <figcaption> content
          item.title = figureEl.children[1].innerHTML;
        }

        if (linkEl.children.length > 0) {
          // <img> thumbnail element, retrieving thumbnail url
          item.msrc = linkEl.children[0].getAttribute('src');
        }

        item.el = figureEl; // save link to element for getThumbBoundsFn

        items.push(item);
      }

      return items;
    }; // find nearest parent element


    var closest = function closest(el, fn) {
      return el && (fn(el) ? el : closest(el.parentNode, fn));
    }; // triggers when user clicks on thumbnail


    var onThumbnailsClick = function onThumbnailsClick(e) {
      e = e || window.event;
      e.preventDefault ? e.preventDefault() : e.returnValue = false;
      var eTarget = e.target || e.srcElement; // find root element of slide

      var clickedListItem = closest(eTarget, function (el) {
        return el.tagName && el.tagName.toUpperCase() === 'FIGURE';
      });

      if (!clickedListItem) {
        return;
      } // find index of clicked item by looping through all child nodes
      // alternatively, you may define index via data- attribute


      var clickedGallery = clickedListItem.parentNode,
          childNodes = clickedListItem.parentNode.childNodes,
          numChildNodes = childNodes.length,
          nodeIndex = 0,
          index;

      for (var i = 0; i < numChildNodes; i++) {
        if (childNodes[i].nodeType !== 1) {
          continue;
        }

        if (childNodes[i] === clickedListItem) {
          index = nodeIndex;
          break;
        }

        nodeIndex++;
      }

      if (index >= 0) {
        // open PhotoSwipe if valid index found
        openPhotoSwipe(index, clickedGallery);
      }

      return false;
    }; // parse picture index and gallery index from URL (#&pid=1&gid=2)


    var photoswipeParseHash = function photoswipeParseHash() {
      var hash = window.location.hash.substring(1),
          params = {};

      if (hash.length < 5) {
        return params;
      }

      var vars = hash.split('&');

      for (var i = 0; i < vars.length; i++) {
        if (!vars[i]) {
          continue;
        }

        var pair = vars[i].split('=');

        if (pair.length < 2) {
          continue;
        }

        params[pair[0]] = pair[1];
      }

      if (params.gid) {
        params.gid = parseInt(params.gid, 10);
      }

      return params;
    };

    var openPhotoSwipe = function openPhotoSwipe(index, galleryElement, disableAnimation, fromURL) {
      var pswpElement = document.querySelectorAll('.pswp')[0],
          gallery,
          options,
          items;
      items = parseThumbnailElements(galleryElement); // define options (if needed)

      options = {
        // define gallery index (for URL)
        galleryUID: galleryElement.getAttribute('data-pswp-uid'),
        getThumbBoundsFn: function getThumbBoundsFn(index) {
          // See Options -> getThumbBoundsFn section of documentation for more info
          var thumbnail = items[index].el.getElementsByTagName('img')[0],
              // find thumbnail
          pageYScroll = window.pageYOffset || document.documentElement.scrollTop,
              rect = thumbnail.getBoundingClientRect();
          return {
            x: rect.left,
            y: rect.top + pageYScroll,
            w: rect.width
          };
        }
      }; // PhotoSwipe opened from URL

      if (fromURL) {
        if (options.galleryPIDs) {
          // parse real index when custom PIDs are used 
          // http://photoswipe.com/documentation/faq.html#custom-pid-in-url
          for (var j = 0; j < items.length; j++) {
            if (items[j].pid == index) {
              options.index = j;
              break;
            }
          }
        } else {
          // in URL indexes start from 1
          options.index = parseInt(index, 10) - 1;
        }
      } else {
        options.index = parseInt(index, 10);
      } // exit if index not found


      if (isNaN(options.index)) {
        return;
      }

      if (disableAnimation) {
        options.showAnimationDuration = 0;
      } // Pass data to PhotoSwipe and initialize it


      gallery = new PhotoSwipe(pswpElement, PhotoSwipeUI_Default, items, options);
      gallery.init();
    }; // loop through all gallery elements and bind events


    var galleryElements = document.querySelectorAll(gallerySelector);

    for (var i = 0, l = galleryElements.length; i < l; i++) {
      galleryElements[i].setAttribute('data-pswp-uid', i + 1);
      galleryElements[i].onclick = onThumbnailsClick;
    } // Parse URL and open gallery if it contains #&pid=3&gid=1


    var hashData = photoswipeParseHash();

    if (hashData.pid && hashData.gid) {
      openPhotoSwipe(hashData.pid, galleryElements[hashData.gid - 1], true, true);
    }
  }; // execute above function


  initPhotoSwipeFromDOM('.c-gallery__slider');
  $('.c-interactive__slider').owlCarousel({
    items: 1,
    nav: 0,
    dots: 0,
    URLhashListener: true,
    startPosition: 'URLHash',
    animateOut: 'fadeOut',
    animateIn: 'fadeIn'
  });
  $('.c-interactive__list a:not(.js-region)').on('click', function (event) {
    $('.c-interactive__list .is-opened').removeClass('is-opened');
    $(this).closest('li').addClass('is-opened');
    $('.c-interactive__column').addClass('is-opened');
    $('.c-interactive__back').removeClass('is-hide');
  });
  $('.c-interactive__back').on('click', function (event) {
    $('.c-interactive__column').removeClass('is-opened');
    $('.c-interactive__list .is-opened').removeClass('is-opened');
    $(this).addClass('is-hide');
  });
  $('.js-region').on('click', function (event) {
    event.preventDefault();
    $('.c-interactive__column').removeClass('is-opened');
  });
  $('.c-made__slider').owlCarousel({
    items: 1,
    dots: 0,
    nav: 1,
    smartSpeed: 1000,
    navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>'],
    URLhashListener: true,
    startPosition: 'URLHash',
    onChanged: function onChanged(el) {
      $('.c-made__list-item').removeClass('active');
      $('[href="#' + $('.c-made__item').eq(el.item.index).data('hash') + '"').addClass('active');
    }
  });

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
      }, {
        iconLayout: 'default#image',
        iconImageHref: 'img/balun.png',
        iconImageSize: [42, 59],
        iconImageOffset: [-10, -70]
      });
      myMap.geoObjects.add(myPlacemark);
    };

    ymaps.ready(init);
    var myMap, myPlacemark;
  }

  var callbackForm = $('[data-remodal-id="callback"]').remodal();
  $(document).on('click', '._js-callback', function (event) {
    event.preventDefault();
    callbackForm.open();
    $('input[type=checkbox],input[type=file]').trigger('refresh');
  });
  $(document).on('opening', '.remodal', function () {
    $('.app-header').css('padding-right', getScrollbarWidth() + 'px');
  });
  $(document).on('closed', '.remodal', function (e) {
    $('.app-header').css('padding-right', 0);
  }); // Ненужный код, при сборке удалить

  $('.callback-form__form-block').on('submit', function (event) {
    $(this).closest('.callback-form').find('.callback-form__form').hide();
    $(this).closest('.callback-form').find('.callback-form__submit-form-content').show();
  }); // Ненужный код, при сборке удалить

  if ($.exists($('.main-slider__block'))) {
    $('.main-slider__block').addClass('owl-carousel').owlCarousel({
      items: 1,
      loop: true,
      dots: false,
      autoplay: false,
      autoplayTimeout: 7000,
      autoplayHoverPause: true,
      smartSpeed: 1000,
      nav: true,
      navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="white" stroke-width="4"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="white" stroke-width="4"/></svg>']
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

  $('.payback__months-spinner-link').on('click', function (event) {
    event.preventDefault();
    $(this).closest('.payback__months-spinner-block').find('.payback__months-spinner').addClass('active');
  });

  if ($.exists($('#percentchart'))) {
    var chartData = [];
    var chartColor = [];
    var chartTitle = [];
    $('.percent__block-item--right').find('.percent__block-elem').each(function (index, el) {
      var percent = Number($(el).data('percent'));
      var color = $(el).data('color');
      var title = $(el).data('title');
      $(el).find('.percent__block-elem-circle').css('background-color', color);
      chartData.push(percent);
      chartColor.push(color);
      chartTitle.push(title);
    });
    $($('.percent__block-item--left').find('.percent__block-elem').get().reverse()).each(function (index, el) {
      var percent = Number($(el).data('percent'));
      var color = $(el).data('color');
      var title = $(el).data('title');
      $(el).find('.percent__block-elem-circle').css('background-color', color);
      chartData.push(percent);
      chartColor.push(color);
      chartTitle.push(title);
    });
    var ctx = document.getElementById('percentchart').getContext('2d');
    var myChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        datasets: [{
          data: chartData,
          backgroundColor: chartColor,
          borderWidth: 0
        }]
      },
      options: {
        tooltips: false,
        cutoutPercentage: 78
      }
    });
  }

  $('.rates__elem-toggle').on('click', function (event) {
    event.preventDefault();
    $(this).toggleClass('active').closest('.rates__elem').find('.rates__elem-accordion').stop().slideToggle();
  });

  if ($.exists($('.reviews-slider__block'))) {
    $('.reviews-slider__block').addClass('owl-carousel').owlCarousel({
      items: 3,
      loop: true,
      margin: 40,
      dots: false,
      autoplay: false,
      autoplayTimeout: 7000,
      autoplayHoverPause: true,
      smartSpeed: 1000,
      nav: true,
      navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>'],
      responsive: {
        0: {
          items: 1
        },
        641: {
          items: 2
        },
        768: {
          items: 2
        },
        1367: {
          items: 3
        }
      }
    });
  }

  var videoBlock = $('[data-remodal-id="video"]').remodal();

  var stopVideo = function stopVideo(element) {
    var iframe = element.querySelector('iframe');
    var video = element.querySelector('video');

    if (iframe) {
      var iframeSrc = iframe.src;
      iframe.src = iframeSrc;
    }

    if (video) {
      video.pause();
    }
  };

  $(document).on('click', '._js-video', function (event) {
    event.preventDefault();
    videoBlock.open();
  });
  $(document).on('closed', videoBlock, function (event) {
    stopVideo(document.querySelector('.video-block'));
  });
});