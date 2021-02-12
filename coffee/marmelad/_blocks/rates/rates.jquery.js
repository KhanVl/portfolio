$('.rates__elem-toggle').on('click', function(event) {
	event.preventDefault();
	$(this).toggleClass('active').closest('.rates__elem').find('.rates__elem-accordion').stop().slideToggle();
});