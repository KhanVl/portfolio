$('.b-work__button').on('click', function(event) {
	event.preventDefault();
	$('.b-work__button').removeClass('is-active');
	$('.b-work__tab').slideUp(1000);
	$('.b-work__tab[data-type="'+$(this).data('type')+'"]').slideDown(1000);

	$('.b-work__tab').removeClass('is-active');
		
	$('.b-work__button[data-type="'+$(this).data('type')+'"]').addClass('is-active');
});