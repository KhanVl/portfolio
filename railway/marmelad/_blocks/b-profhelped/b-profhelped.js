$('.b-profhelped__title-menu').on('click', function(event) {
	event.preventDefault();
	$(this).toggleClass('is-opened');
	$('.b-profhelped__list').slideToggle();
});