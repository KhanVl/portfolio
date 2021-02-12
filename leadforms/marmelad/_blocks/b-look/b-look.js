$('.b-look__button').on('click', function(event) {
	event.preventDefault();

	var scrollPos = 0;

	if ($(this).hasClass('b-look__button--next')) {
		if ($('.b-look__item.is-visible').index() != $('.b-look__item').length - 1) {
			$('.b-look__item.is-visible').removeClass('is-visible').next('.b-look__item').addClass('is-visible');
		}
	} else {
		if ($('.b-look__item.is-visible').index() != 0) {
			$('.b-look__item.is-visible').removeClass('is-visible').prev('.b-look__item').addClass('is-visible');
		}
	}

	scrollPos = $('.b-look__item.is-visible').offset().top - 100;

	$('html, body').animate({'scrollTop':scrollPos}, 700);


});