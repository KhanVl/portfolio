$('.b-sorting__item-title').on('click', function(event) {
	event.preventDefault();
	$(this).closest('.b-sorting__item').toggleClass('is-opened');
});


$('.b-sorting__item-drop a').on('click', function(event) {
	event.preventDefault();
	$(this).closest('.b-sorting__item-drop').find('a').removeClass('active');
	$(this).addClass('active');
});