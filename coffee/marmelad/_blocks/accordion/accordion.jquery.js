$('.accordion__item-topline').on('click', function(event) {
	event.preventDefault();
	$(this).find('.accordion__item-trigger').toggleClass('active').closest('.accordion__item').find('.accordion__item-bottom').stop().slideToggle();
});