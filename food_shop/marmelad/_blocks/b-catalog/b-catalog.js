$('.b-catalog__btn-filter a').on('click', function(event) {
	event.preventDefault();
	$('.b-filter').toggleClass('is-opened');
	$(this).toggleClass('is-opened');
});

$('.b-filter__title').on('click', function(event) {
	event.preventDefault();
	$(this).closest('.b-filter__content').find('.b-filter__item').slideToggle();
});