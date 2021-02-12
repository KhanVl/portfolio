


if ($(".b-text").length) {
	
	if ($('.b-text__content').outerHeight() > 200) {
		$('.b-text__block').height(216).after('<div class="b-text__more"><a href="#" class="b-text__more-link"><div class="svg-icon svg-icon--arrow-d" aria-hidden="true"><svg class="svg-icon__link"><use xlink:href="#arrow-d"></use></svg></div></a></div>');
	}

	$(document).on('click', '.b-text__more-link', function(event) {
		event.preventDefault();

		var heightContent = $('.b-text__content').outerHeight();
		var thisWrap = $(this).closest('.b-text__more');

		if (thisWrap.hasClass('is-opened')) {
			thisWrap.removeClass('is-opened');
			$('.b-text__block').animate({height: 200}, 700);
		} else {
			thisWrap.addClass('is-opened');
			$('.b-text__block').animate({height: heightContent}, 700);
		}

	});

}