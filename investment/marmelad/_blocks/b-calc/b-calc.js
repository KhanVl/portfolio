
$('.s-calc__part [type="radio"]').on('change', function(event) {
  investCalc();
});

if ($('.range1').length) {
    
    var range1 = document.querySelector('.range1');
    noUiSlider.create(range1, {
        start:100000,
        step: 1000,
        tooltips: true,
        connect: 'lower',
        format: wNumb({
          decimals: 0,
          suffix: ' ₽'
        }),
        range: {
          min: 1000,
          max: 1000000,
        },

    });

    range1.noUiSlider.on('change', function(values, handle) {
      investCalc();
    });



}


if ($('.range2').length) {
    
    var range2 = document.querySelector('.range2');
    noUiSlider.create(range2, {
        start:12,
        step: 1,
        tooltips: true,
        connect: 'lower',
        format: wNumb({
          decimals: 0,
        }),
        range: {
          min: 1,
          max: 24,
        },

    });

    range2.noUiSlider.on('change', function(values, handle) {
      investCalc();
    });
 
}


if ($('.range3').length) {

    
    var range3 = document.querySelector('.range3');
    noUiSlider.create(range3, {
        start:10000,
        step: 1000,
        tooltips: true,
        connect: 'lower',
        format: wNumb({
          decimals: 0,
          suffix: ' ₽'
        }),
        range: {
          min: 500000,
          max: 1000000,
        },
        pips: {
          mode: 'values',
          values: [500000, 1000000],
          density: 100000,
            format: wNumb({
            decimals: 0,
            encoder: function( a ){
                // return a / 1000000;
                return a;
            },
            suffix: ' р'
            })
        }
    });

    range3.noUiSlider.on('change', function(values, handle) {
      borrowerCalc();
    });

}

if ($('.range4').length) {

    
    var range4 = document.querySelector('.range4');
    noUiSlider.create(range4, {
        start:12,
        step: 1,
        tooltips: true,
        connect: 'lower',
        format: wNumb({
          decimals: 0,
        }),
        range: {
          min: 3,
          max: 12,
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

    range4.noUiSlider.on('change', function(values, handle) {
      borrowerCalc();
    });

}

function borrowerCalc() {
  var borrowerSumm = parseInt($('.js-borrower-summ .noUi-tooltip').html().replace(' ₽',''));
  var borrowerTime = parseInt($('.js-borrower-time .noUi-tooltip').html());
  var borrowerMonthly, borrowerOverpayment;

  borrowerOverpayment = parseInt(borrowerSumm) * .15;
  borrowerOverpayment = borrowerOverpayment.toFixed();

  borrowerMonthly = (borrowerSumm + parseInt(borrowerOverpayment)) / borrowerTime;
  borrowerMonthly = borrowerMonthly.toFixed();
  console.log(borrowerMonthly);

  $('.b-overpayment').html(numberWithSpaces(borrowerOverpayment)+' ');
  $('.b-monthly').html(numberWithSpaces(borrowerMonthly)+' ');

}


function numberWithSpaces(x) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function investCalc () {
 
  var investSumm = parseInt($('.js-invest-summ .noUi-tooltip').html().replace(' ₽',''));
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

  $('.i-invest').html(numberWithSpaces(investProsent)+' ');
  $('.i-losses').html(numberWithSpaces(investLosses)+' ');
  $('.i-restrained').html(numberWithSpaces(investRestrained)+' ');


}