"use strict";

/* ^^^
 * JQUERY Actions
 * ========================================================================== */
$(function () {
  'use strict';

  $(window).on('scroll', function (event) {
    if ($(window).scrollTop() > 0) {
      $('.app-header').addClass("is-fixed");
    } else {
      $('.app-header').removeClass("is-fixed");
    }
  }).trigger('scroll');
  $('.app-header__menu').on('click', function (event) {
    event.preventDefault();
    $('.b-fixed').toggleClass('is-opened');
    $(this).toggleClass('is-opened');
  });
  $('.b-fixed__shadow, .b-fixed__close').on('click', function (event) {
    event.preventDefault();
    $('.b-fixed, .app-header__menu').removeClass('is-opened');
  });
  $(document).on('click', '.js-scroll', function (event) {
    event.preventDefault();
    $('.js-scroll, .b-fixed, .app-header__menu').removeClass('is-opened');
    $(this).addClass('is-opened');
    $('html, body').animate({
      'scrollTop': $($(this).attr('href')).offset().top - 130
    }, 700);
  });

  if ($('.app-header__list').length) {
    var listClone = $('.app-header__list').clone(true);
    listClone.removeClass('app-header__list').addClass('b-fixed__list-menu');
    $('.b-fixed__list').append(listClone);
  }

  $(".b-choose__phone").mask("+7(999) 999-99-99");

  if ($('#map_contact').length) {
    var init = function init() {
      myMap = new ymaps.Map("map_contact", {
        center: [55.7488088, 37.5372826],
        zoom: 16.3,
        controls: []
      });
      myPlacemark = new ymaps.Placemark([55.7488088, 37.5372826], {
        hintContent: 'NiceDay',
        balloonContent: ''
      }, {
        iconLayout: 'default#image',
        iconImageHref: 'img/mark.svg',
        iconImageSize: [42, 49],
        iconImageOffset: [-21, -25]
      });
      myMap.geoObjects.add(myPlacemark);
    };

    ymaps.ready(init);
    var myMap, myPlacemark;
  }

  if ($('.b-slider__items').length) {
    $('.b-slider__items').owlCarousel({
      items: 1,
      loop: 1,
      nav: 1,
      margin: 10,
      dots: 1,
      smartSpeed: 2000,
      autoplayTimeout: 7000,
      navText: ['<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14.6891 6.28792C14.2745 5.90403 13.6048 5.90403 13.1902 6.28792L8.31093 10.806C7.89636 11.1899 7.89636 11.8101 8.31093 12.194L13.1902 16.7121C13.6048 17.096 14.2745 17.096 14.6891 16.7121C15.1036 16.3282 15.1036 15.7081 14.6891 15.3242L10.5645 11.4951L14.6891 7.67584C15.1036 7.29195 15.093 6.66197 14.6891 6.28792Z"/></svg>', '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.31093 17.7121C9.72551 18.096 10.3952 18.096 10.8098 17.7121L15.6891 13.194C16.1036 12.8101 16.1036 12.1899 15.6891 11.806L10.8098 7.28792C10.3952 6.90403 9.72551 6.90403 9.31093 7.28792C8.89636 7.67181 8.89636 8.29195 9.31093 8.67584L13.4355 12.5049L9.31093 16.3242C8.89636 16.7081 8.90699 17.338 9.31093 17.7121Z"/></svg>'],
      responsive: {
        1025: {
          items: 2,
          margin: 30
        }
      }
    });
  }

  $('.b-video__preview').on('click', function (event) {
    event.preventDefault();
    $(this).remove();
  });
  $(".f-form__phone").mask("+7(999) 999-99-99");
  var owlMain = $('.owl-theme--main');
  var owlCtrl = $('.owl-theme--ctrl');
  var currentIdxInfo = $('#current-idx');

  function fixOwlCurrentIdx(event) {
    var current = event.item.index + 1 - event.relatedTarget._clones.length / 2;
    var itemsCount = event.item.count;

    if (current > itemsCount || current == 0) {
      current = itemsCount - current % itemsCount;
    }

    return current - 1;
  }

  owlMain.owlCarousel({
    items: 1,
    dots: false,
    nav: false,
    animateOut: 'fadeOut',
    mouseDrag: 0,
    touchDrag: 0
  });
  owlCtrl.owlCarousel({
    loop: true,
    items: 3,
    dots: true,
    dotsEach: true,
    navText: ['<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="20" r="20" fill="#1A1615" fill-opacity="0.2"/><circle cx="20" cy="20" r="16" stroke="#FE9269" stroke-width="2"/><path d="M21.7928 16.1919C21.5164 15.936 21.0699 15.936 20.7935 16.1919L17.5407 19.204C17.2643 19.46 17.2643 19.8734 17.5407 20.1293L20.7935 23.1414C21.0699 23.3973 21.5164 23.3973 21.7928 23.1414C22.0691 22.8855 22.0691 22.472 21.7928 22.2161L19.0431 19.6634L21.7928 17.1172C22.0691 16.8613 22.0621 16.4413 21.7928 16.1919Z" fill="#FE9269"/></svg> ', '<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="20" r="20" transform="rotate(-180 20 20)" fill="#1A1615" fill-opacity="0.2"/><circle cx="20" cy="20" r="16" transform="rotate(-180 20 20)" stroke="#FE9269" stroke-width="2"/><path d="M18.2074 23.8081C18.4838 24.064 18.9302 24.064 19.2066 23.8081L22.4595 20.796C22.7358 20.54 22.7358 20.1266 22.4595 19.8707L19.2066 16.8586C18.9302 16.6027 18.4838 16.6027 18.2074 16.8586C17.931 17.1145 17.931 17.528 18.2074 17.7839L20.9571 20.3366L18.2074 22.8828C17.931 23.1387 17.9381 23.5587 18.2074 23.8081Z" fill="#FE9269"/></svg> '],
    nav: true,
    margin: 16,
    autoplayTimeout: 1000,
    onInitialized: function onInitialized(event) {
      currentIdxInfo.html(fixOwlCurrentIdx(event));
      owlCtrl.find('.f-slider__item').on('click', function () {
        owlCtrl.trigger('to.owl.carousel', [$(this).data('index') - 1]);
      });
    },
    onChanged: function onChanged(event) {
      var currentIdx = fixOwlCurrentIdx(event);
      currentIdxInfo.html(currentIdx);
      owlMain.trigger('to.owl.carousel', [currentIdx]);
    }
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

  $(".remodal-form__phone").mask("+7(999) 999-99-99");
});