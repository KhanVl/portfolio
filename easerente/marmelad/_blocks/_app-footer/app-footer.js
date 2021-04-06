$('.cookie__button').on('click', function(e) {
	e.preventDefault();
	$(this).parents('.cookie').remove();
});
