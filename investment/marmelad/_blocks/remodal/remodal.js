$('.js-callback').on('submit', function(event) {
	event.preventDefault();
	$(this).hide();
	$(this).next('.b-access').show();

	setTimeout(function(){
		$('.js-callback').show();
		$('.js-callback input').val('');
		$('.b-access').hide();
	}, 2000);
});