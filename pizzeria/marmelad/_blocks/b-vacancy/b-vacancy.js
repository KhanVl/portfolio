$('.b-vacancy__item-title').on('click', function(event) {
	event.preventDefault();
	
	$(this).closest('.b-vacancy__item').toggleClass('is-active').find('.b-vacancy__item-content').slideToggle();

});