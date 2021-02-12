$('.c-interactive__slider').owlCarousel({
	items: 1,
	nav: 0,
	dots: 0,
	URLhashListener:true,
	startPosition: 'URLHash',
	animateOut: 'fadeOut',
	animateIn: 'fadeIn',
});

$('.c-interactive__list a:not(.js-region)').on('click', function(event) {
	
	$('.c-interactive__list .is-opened').removeClass('is-opened');
	$(this).closest('li').addClass('is-opened');
	$('.c-interactive__column').addClass('is-opened');
	$('.c-interactive__back').removeClass('is-hide');
	
});

$('.c-interactive__back').on('click', function(event) {
	$('.c-interactive__column').removeClass('is-opened');
	$('.c-interactive__list .is-opened').removeClass('is-opened');	
	$(this).addClass('is-hide');
});

$('.js-region').on('click', function(event) {
	event.preventDefault();
	$('.c-interactive__column').removeClass('is-opened');
	
});
