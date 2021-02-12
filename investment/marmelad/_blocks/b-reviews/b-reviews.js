
if ($('.b-reviews__content').length) {
	$('.b-reviews__content').owlCarousel({
		items: 1,
		nav : 1,
		dots: false,
		smartSpeed : 1000,
		navText: [arrowLeft, arrowRight],
	});
}

if ($('.b-reviews__slider').length) {
	$('.b-reviews__slider').each(function(index, el) {
		$(this).owlCarousel({
			items: 1,
			loop: 1,
			dots: 1,
			nav : 1,
			smartSpeed : 1000,
			touchDrag : 0,
			navText: [arrowLeft, arrowRight],
		})
	});
}