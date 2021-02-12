
$(window).on('scroll', function (event) {
	
	if ($(window).scrollTop() > 120) {
		$('.app-header').addClass("is-fixed");
	} else {
		$('.app-header').removeClass("is-fixed");
	}

}).trigger('scroll');



$('.app-header__button').on('click', function(event) {
	event.preventDefault();
	$($(this).attr('href')).toggleClass('is-opened');
	$(this).toggleClass('is-opened');
});

if ($('.js-clone').length) {
	
	$('.js-clone').each(function(index, el) {
		$('.b-fixed__aside-in').prepend($(this).clone().attr('class', $(this).clone().attr('class').replace('app-header', 'b-fixed')));

	});
}

$('.b-fixed__menu li').each(function(index, el) {
	if ($(this).find('ul').length) {
		$(this).addClass('is-child');
		$(this).prepend('<div class="b-fixed__menu-button"></div>');
	}	
});

$('.b-fixed__menu-button').on('click', function(event) {
	event.preventDefault();
	$(this).closest('li').find('> ul').slideToggle();
	$(this).toggleClass('is-opened');
});


$('.b-fixed__shadow, .b-fixed__close').on('click', function(event) {
	event.preventDefault();
	$('.b-fixed, [href="#siteMenu"]').removeClass('is-opened');
});