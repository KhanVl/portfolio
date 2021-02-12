if ($('.b-topMenu').length) {
	var title = '';
	if ($('.b-topMenu a').hasClass('active')) {
		title = $('.b-topMenu a.active').html();
	} else {
		title = $('.b-topMenu a:first-child').html();
	}
	$('.b-topMenu').prepend('<div class="b-topMenu__button"><span class="b-topMenu__button-icon"></span>'+title+'<span class="b-topMenu__button-icon2"></span></div>');
}

$(document).on('click', '.b-topMenu__button', function(event) {
	event.preventDefault();
	$('.b-topMenu').toggleClass('is-opened');
});