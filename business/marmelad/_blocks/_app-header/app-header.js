
$(window).on('scroll', function (event) {
	
	if ($(window).scrollTop() > 0) {
		$('.app-header').addClass("is-fixed");
	} else {
		$('.app-header').removeClass("is-fixed");
	}

}).trigger('scroll');



$('.app-header__open').on('click', function(event) {
	event.preventDefault();
	$('.b-fixed').toggleClass('is-opened');
	$(this).toggleClass('is-opened');
});


$('.b-fixed__shadow, .b-fixed__close').on('click', function(event) {
	event.preventDefault();
	$('.b-fixed, .app-header__open').removeClass('is-opened');
});


