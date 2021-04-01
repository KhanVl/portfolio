$('.is-child > a').on('click', function(event) {
	event.preventDefault();
	var elemWrap = $(this).closest('.is-child');
	elemWrap.toggleClass('is-opened');
	elemWrap.find('> ul').slideToggle();
});

$('.js-menu').on('click', function(e){
	e.preventDefault();
	$('.b-dropdown__menu').toggleClass("is-opened");
});