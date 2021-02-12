

if ($('.b-result__slider').length) {
	var sliderArrowL = '<svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 9L1 5L5 1" stroke="#9FAFBD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>  ';	
	var sliderArrowR = '<svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L5 5L1 9" stroke="#9FAFBD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg> ';

	var	sliderResult = tns({
		container: '.b-result__slider',
		items: 1,
		loop: true,
		mouseDrag: false,
		controlsText: [sliderArrowL, sliderArrowR],
		nav: false,
		speed: 1000,
	});

	sliderResult.events.on('indexChanged',  function (info, eventName) {
		$('.b-result__block-percent').removeClass('is-active');

		$('.b-result__item').eq(info.index).find('.b-result__block-percent').addClass('is-active');
	});

}



