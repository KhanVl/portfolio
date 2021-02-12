$('.b-first__button').on('click', function(event) {
	event.preventDefault();
	
	$('html, body').animate({'scrollTop':$('.b-first').outerHeight()}, 700);
});