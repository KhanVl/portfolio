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

  var arrowRight = '<svg width="20" height="34" viewBox="0 0 20 34" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 2L17 17L2 32" stroke-width="4"/></svg> ';
  var arrowLeft = '<svg width="20" height="34" viewBox="0 0 20 34" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18 2L3 17L18 32" stroke-width="4"/></svg> ';
  $(document).on('scroll', function (event) {
    if ($(document).scrollTop() > 0) {
      $('.app-header').addClass('is-fixed');
    } else {
      $('.app-header').removeClass('is-fixed');
    }
  }).trigger('scroll');
  $('.app-header__button').on('click', function (event) {
    event.preventDefault();
    $('.app-header').toggleClass('is-opened');
  });

  if ($('.b-accordion__part--left').length) {
    $('.b-accordion__part--left').responsiveTabs({
      animation: 'slide',
      rotate: false,
      startCollapsed: 'accordion',
      collapsible: 'accordion',
      activateState: function activateState(event, tab) {}
    });
  }
  /*
    $('.c-form').on('submit', function (event) {
      event.preventDefault();
      var thisForm = $(this);
      var formName = $(this).attr('name');
      var form = document.forms.namedItem(formName);
      var data = new FormData(form);
      $.ajax({
        url: 'save.php',
        type: 'POST',
        data: 'data',
        dataType: 'json',
        success: function success(json) {
          thisForm.slideUp();
          thisForm.next().slideDown();
          var position = thisForm.offset().top;
          var height = thisForm.outerHeight();
          position = position - height;
          $('html, body').animate({
            'scrollTop': position
          }, 700);
        },
        error: function error(xhr, ajaxOptions, thrownError) {
          alert(thrownError + "\r\n" + xhr.statusText + "\r\n" + xhr.responseText);
        }
      });
    });
    */


  $('.c-form').on('submit', function (event) {
    event.preventDefault();
    var thisForm = $(this);
    var formName = $(this).attr('name');
    var form = document.forms.namedItem(formName);
    var formData = new FormData(form);
    $.ajax({
      url: 'save.php',
      type: 'POST',
      data: formData,
      processData: false,
      cache: false,
      contentType: false,
      dataType: 'json',
      success: function success(data) {
        if (data.status == 'ok') {
          $.ajax({
            url: 'code.php',
            type: 'POST',
            processData: false,
            cache: false,
            contentType: false,
            global: false,
            async: false,
            dataType: 'json',
            success: function success(data) {
              if (data.status == 'ok') {
                thisForm.slideUp();
                thisForm.next().slideDown();
                var position = thisForm.offset().top;
                var height = thisForm.outerHeight();
                position = position - height;
                $('html, body').animate({
                  'scrollTop': position
                }, 700);
              } else {
                alert(data.msg);
              }
            },
            error: function error(xhr, ajaxOptions, thrownError) {
              alert(thrownError + "\r\n" + xhr.statusText + "\r\n" + xhr.responseText);
              return false;
            }
          });
        } else {
          alert(data.msg);
        }
      },
      error: function error(xhr, ajaxOptions, thrownError) {
        alert(thrownError + "\r\n" + xhr.statusText + "\r\n" + xhr.responseText);
      }
    });
  });
  $('.b-verification').on('submit', function (event) {
    event.preventDefault();
    var thisForm = $(this);
    var formName = $(this).attr('name');
    console.log();
    var form = document.forms.namedItem(formName);
    var formData = new FormData(form);
    $.ajax({
      url: 'verify.php',
      type: 'POST',
      data: formData,
      processData: false,
      cache: false,
      contentType: false,
      dataType: 'json',
      success: function success(data) {
        if (data.status == 'ok') {
          thisForm.slideUp();
          thisForm.next().slideDown();
        } else {
          alert(data.msg);
        }
      },
      error: function error(xhr, ajaxOptions, thrownError) {
        alert(thrownError + "\r\n" + xhr.statusText + "\r\n" + xhr.responseText);
        return false;
      }
    });
  });
  $('.s-calc__part [type="radio"]').on('change', function (event) {
    investCalc();
  });

  if ($('.range1').length) {
    var range1 = document.querySelector('.range1');
    noUiSlider.create(range1, {
      start: 100000,
      step: 1000,
      tooltips: true,
      connect: 'lower',
      format: wNumb({
        decimals: 0,
        suffix: ' ₽'
      }),
      range: {
        min: 1000,
        max: 1000000
      }
    });
    range1.noUiSlider.on('change', function (values, handle) {
      investCalc();
    });
  }

  if ($('.range2').length) {
    var range2 = document.querySelector('.range2');
    noUiSlider.create(range2, {
      start: 12,
      step: 1,
      tooltips: true,
      connect: 'lower',
      format: wNumb({
        decimals: 0
      }),
      range: {
        min: 1,
        max: 24
      }
    });
    range2.noUiSlider.on('change', function (values, handle) {
      investCalc();
    });
  }

  if ($('.range3').length) {
    var range3 = document.querySelector('.range3');
    noUiSlider.create(range3, {
      start: 10000,
      step: 1000,
      tooltips: true,
      connect: 'lower',
      format: wNumb({
        decimals: 0,
        suffix: ' ₽'
      }),
      range: {
        min: 500000,
        max: 1000000
      },
      pips: {
        mode: 'values',
        values: [500000, 1000000],
        density: 100000,
        format: wNumb({
          decimals: 0,
          encoder: function encoder(a) {
            // return a / 1000000;
            return a;
          },
          suffix: ' р'
        })
      }
    });
    range3.noUiSlider.on('change', function (values, handle) {
      borrowerCalc();
    });
  }

  if ($('.range4').length) {
    var range4 = document.querySelector('.range4');
    noUiSlider.create(range4, {
      start: 12,
      step: 1,
      tooltips: true,
      connect: 'lower',
      format: wNumb({
        decimals: 0
      }),
      range: {
        min: 3,
        max: 12
      },
      pips: {
        mode: 'values',
        values: [3, 6, 9, 12],
        density: 48,
        format: wNumb({
          decimals: 0,
          suffix: ' мес'
        })
      }
    });
    range4.noUiSlider.on('change', function (values, handle) {
      borrowerCalc();
    });
  }

  function borrowerCalc() {
    var borrowerSumm = parseInt($('.js-borrower-summ .noUi-tooltip').html().replace(' ₽', ''));
    var borrowerTime = parseInt($('.js-borrower-time .noUi-tooltip').html());
    var borrowerMonthly, borrowerOverpayment;
    borrowerOverpayment = parseInt(borrowerSumm) * .15;
    borrowerOverpayment = borrowerOverpayment.toFixed();
    borrowerMonthly = (borrowerSumm + parseInt(borrowerOverpayment)) / borrowerTime;
    borrowerMonthly = borrowerMonthly.toFixed();
    console.log(borrowerMonthly);
    $('.b-overpayment').html(numberWithSpaces(borrowerOverpayment) + ' ');
    $('.b-monthly').html(numberWithSpaces(borrowerMonthly) + ' ');
  }

  function numberWithSpaces(x) {
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }

  function investCalc() {
    var investSumm = parseInt($('.js-invest-summ .noUi-tooltip').html().replace(' ₽', ''));
    var investTime = parseInt($('.js-invest-time .noUi-tooltip').html());
    var investProsent, investLosses, investRestrained, invetstStrategy;

    if ($('#balance:checked').val() == 'on') {
      invetstStrategy = .19;
    } else {
      invetstStrategy = .17;
    }

    investProsent = investSumm * invetstStrategy / 12 * investTime;
    investProsent = investProsent.toFixed();
    investLosses = investSumm * .03;
    investLosses = investLosses.toFixed();
    investRestrained = investProsent * .13;
    investRestrained = investRestrained.toFixed();
    $('.i-invest').html(numberWithSpaces(investProsent) + ' ');
    $('.i-losses').html(numberWithSpaces(investLosses) + ' ');
    $('.i-restrained').html(numberWithSpaces(investRestrained) + ' ');
  }

  if ($('#map_contact').length) {
    var init = function init() {
      myMap = new ymaps.Map("map_contact", {
        center: [55.7474937, 37.5390501],
        zoom: 16.3,
        controls: []
      });
      myPlacemark = new ymaps.Placemark([55.7474937, 37.5390501], {
        hintContent: 'Москва',
        balloonContent: ''
      });
      myMap.geoObjects.add(myPlacemark);
    };

    ymaps.ready(init);
    var myMap, myPlacemark;
  }

  if ($('.b-grap__item').length) {
    var datasets = new Array();
    var datasets = [];
    $('.b-grap__item').each(function (index, el) {
      var item = $(this);
      var dataItem = {
        data: item.data('summ').split(','),
        label: item.data('label'),
        lineTension: 0,
        borderColor: item.data('color'),
        fill: false
      };
      datasets.push(dataItem);
    });
    Chart.defaults.global.defaultFontColor = '#999999';
    new Chart(document.getElementById("line-chart"), {
      type: 'line',
      data: {
        labels: ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
        datasets: datasets
      },
      options: {
        responsive: true,
        legend: {
          display: false,
          labels: {
            display: false
          }
        },
        scales: {
          xAxes: [{
            gridLines: {
              color: 'rgba(255,255,255,0)',
              lineWidth: 1
            }
          }],
          yAxes: [{
            gridLines: {
              color: '#EFEFEF',
              lineWidth: 1,
              zeroLineColor: '#EFEFEF'
            },
            ticks: {
              userCallback: function userCallback(tick) {
                if (tick >= 1000000) {
                  tick = tick / 1000000;
                  return tick.toString() + ' млн';
                } else {
                  return tick.toString();
                }
              }
            }
          }]
        },
        elements: {
          point: {
            radius: 0
          }
        }
      }
    });
  }

  if ($('.b-graph__datasets').length) {
    var datasets = new Array();
    var datasets = [];
    $('.b-graph__datasets').each(function (index, el) {
      var item = $(this);
      var dataItem = {
        data: item.data('summ').split(','),
        label: item.data('label'),
        lineTension: 0,
        borderColor: item.data('color'),
        fill: false
      };
      datasets.push(dataItem);
    });
    console.log(datasets);
    Chart.defaults.global.defaultFontColor = '#999999';
    new Chart(document.getElementById("graph"), {
      type: 'line',
      data: {
        labels: ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
        datasets: datasets
      },
      options: {
        responsive: true,
        legend: {
          display: false,
          labels: {
            display: false
          }
        },
        scales: {
          xAxes: [{
            gridLines: {
              color: 'rgba(255,255,255,0)',
              lineWidth: 1
            }
          }],
          yAxes: [{
            gridLines: {
              color: '#EFEFEF',
              lineWidth: 1,
              zeroLineColor: '#EFEFEF'
            },
            ticks: {
              userCallback: function userCallback(tick) {
                if (tick >= 1000000) {
                  tick = tick / 1000000;
                  return tick.toString() + ' млн';
                } else {
                  tick = numberWithSpaces(tick);
                  return tick.toString();
                }
              }
            }
          }]
        },
        elements: {
          point: {
            radius: 0
          }
        }
      }
    });
  }

  var extendedRequest = $('[data-remodal-id=request]').remodal();

  if ($('.b-links--tabs').length) {
    $('.b-links--tabs').responsiveTabs({
      animation: 'slide',
      startCollapsed: 'accordion',
      collapsible: 'accordion',
      activate: function activate(event, tab) {
        $('.b-links-title').html($(tab.tab[0]).find('a .b-links__text').html());
      }
    });
  }

  $('.js-link').on('click', function (event) {
    event.preventDefault();
    var indexTab = $(this).closest('li').index();
    $('.b-links--tabs').responsiveTabs('activate', indexTab);
    setTimeout(function () {
      extendedRequest.open();
    }, 500);
  });
  $('.b-offer__items.owl-carousel').owlCarousel({
    items: 1,
    nav: 1,
    dots: 1,
    loop: 1,
    smartSpeed: 1000,
    responsive: {
      769: {
        items: 2
      },
      1024: {
        items: 3,
        dots: false
      }
    },
    navText: [arrowLeft, arrowRight]
  });
  var extendedFrame = $('[data-remodal-id=frame]').remodal();
  $('.b-offer__frame').on('click', function (event) {
    event.preventDefault();
    var frameContent = $(this).closest('.b-offer__item').find('.o-modal').clone();
    var elem = $(this).closest('.b-offer__item').clone();
    $('[data-remodal-id=frame]').find('.o-modal').remove();
    $('[data-remodal-id=frame]').append(frameContent);
    extendedFrame.open();
    modalOffer(elem);
  });

  function modalOffer(elem) {
    $('[data-remodal-id=frame]').find('.o-modal__tabs').prepend('<ul class="o-modal__tabs-list"></ul>');
    $('[data-remodal-id=frame]').find('.o-modal__tab').each(function (index, el) {
      $(this).attr('id', index);
      $('[data-remodal-id=frame]').find('.o-modal__tabs-list').append('<li><a href="#' + index + '">' + $(this).find('.o-modal__tab-title').html() + '</a></li>');
    });
    $('.o-modal__tabs').responsiveTabs({
      animation: 'slide',
      rotate: false,
      startCollapsed: 'accordion',
      collapsible: 'accordion'
    });
    $('[data-remodal-id=frame]').find('.b-offer__items').prepend(elem);
  }

  if ($('.i-graph__sum').length) {
    var doughnutSumm = new Array();
    var doughnutSumm = [];
    var doughnutColor = new Array();
    var doughnutColor = [];
    $('.i-graph__sum').each(function (index, el) {
      doughnutSumm.push(Number($(this).html().replace(' ', '')));
      doughnutColor.push($(this).data('color'));
    });
    new Chart(document.getElementById("chartjs-4"), {
      "type": "doughnut",
      "data": {
        "datasets": [{
          "data": doughnutSumm,
          "backgroundColor": doughnutColor
        }]
      }
    });
  }

  if ($('.b-reviews__content').length) {
    $('.b-reviews__content').owlCarousel({
      items: 1,
      nav: 1,
      dots: false,
      smartSpeed: 1000,
      navText: [arrowLeft, arrowRight]
    });
  }

  if ($('.b-reviews__slider').length) {
    $('.b-reviews__slider').each(function (index, el) {
      $(this).owlCarousel({
        items: 1,
        loop: 1,
        dots: 1,
        nav: 1,
        smartSpeed: 1000,
        touchDrag: 0,
        navText: [arrowLeft, arrowRight]
      });
    });
  }

  $('.b-say__slider').owlCarousel({
    items: 1,
    margin: 90,
    nav: 1,
    dots: 1,
    loop: 1,
    smartSpeed: 1000,
    responsive: {
      1024: {
        items: 3,
        dots: false
      }
    },
    navText: [arrowLeft, arrowRight]
  });
  $('.b-slider__inner').owlCarousel({
    items: 1,
    loop: 1,
    smartSpeed: 1000,
    nav: 1,
    dots: 1,
    navText: [arrowLeft, arrowRight]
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

  $('.js-callback').on('submit', function (event) {
    event.preventDefault();
    $(this).hide();
    $(this).next('.b-access').show();
    setTimeout(function () {
      $('.js-callback').show();
      $('.js-callback input').val('');
      $('.b-access').hide();
    }, 2000);
  });

  if ($('.b-tabs').length) {
    $('.b-tabs').each(function (index, el) {
      $(this).responsiveTabs({
        animation: 'slide',
        rotate: false,
        startCollapsed: 'accordion',
        collapsible: 'accordion'
      });
    });
  }

  if ($('.b-calc__tabs').length) {
    $(document).on('click', '.b-calc__tabs .r-tabs-anchor', function (event) {
      var item = $(this);
      setTimeout(function () {
        var position = item.offset().top;
        var height = item.outerHeight();
        position = position - height;
        $('html, body').animate({
          'scrollTop': position
        }, 700);
      }, 700);
    });
    $('.b-calc__tabs').each(function (index, el) {
      $(this).responsiveTabs({
        rotate: false,
        startCollapsed: false,
        collapsible: false
      });
    });
  }
});