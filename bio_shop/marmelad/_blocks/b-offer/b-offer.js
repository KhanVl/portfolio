if ($('.b-offer').length) {
	$('.b-offer:not(.b-offer--catalog)').each(function(index, el) {
		$(this).find('.b-offer__slider, .b-offer__controls').addClass('js-slider'+index);
		if ($(this).hasClass('b-offer--one')) {
			console.log('test');
			var offerSlider = tns({
				container: '.b-offer__slider.js-slider'+index,
				items: 1,
				speed: 600,
				mouseDrag: true,
				loop: true,
				nav: false,
				controls: true,
				autoHeight: true,
				controlsContainer: ".b-offer__controls.js-slider"+index
		    });
		} else {
			console.log('test2');

			var offerSlider = tns({
				container: '.b-offer__slider.js-slider'+index,
				items: 1,
				speed: 600,
				mouseDrag: true,
				loop: true,
				nav: false,
				controls: true,
				autoHeight: true,
				controlsContainer: ".b-offer__controls.js-slider"+index,
			    responsive: {
			      560: {
			        items: 2,
			      },
			      769: {
			        items: 3
			      },
			      1181: {
			        items: 4
			      }
			    }
		    });

		}
	});
};


if ($('.b-offer__header').length) {


	var media1024max = true;
	var media1024min = true;
	$(window).on('resize', function(event) {
		
		if (window.matchMedia("(max-width: 1024px)").matches && media1024max) {
			media768max = false;
			media768min = true;

			var offerHeader = $('.b-offer__header');
			$('.b-offer--catalog').prepend(offerHeader);

		} else if (window.matchMedia("(min-width: 1025px)").matches && media1024min) {
			media768max = true;
			media768min = false;

			var offerHeader = $('.b-offer__header');
			$('.b-offer__content').prepend(offerHeader);



		}

	}).trigger('resize');

}

$('.b-offer__search-button').on('click', function(event) {
	event.preventDefault();
	$('.b-offer__search-button, .b-offer__search').toggleClass('is-opened');
});