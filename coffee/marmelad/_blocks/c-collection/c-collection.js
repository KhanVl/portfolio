if ($('.c-collection__slider').length) {
	$('.c-collection__slider').each(function(index, el) {
		var itemsLength = $(this).find('.c-collection__item').length;
		var startPosition = 3;
		if (itemsLength == 3) {
			startPosition = 2;
		}
		$(this).owlCarousel({
			dots: 0,
			nav : 1,
            items:1,
			startPosition: 1,
			navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>'],
		    responsive:{
		        580:{
		            items:2,
		        },
		        768:{
		            items:3,
		        },
		        1181:{
					center : 1,
					items : 6.4,
					startPosition: startPosition,
		        }
		    }
		});
	});
	$('.c-collection__part:not(.active)').hide();
}

$('.c-collection__list-item').on('click', function(event) {
	event.preventDefault();
	if (!$(this).hasClass('active')) {
		$('.c-collection__part').slideUp();
		$('.c-collection__list-item, .c-collection__part').removeClass('active');
		$(this).addClass('active');
		$($(this).attr('href')).slideDown();
	}
});