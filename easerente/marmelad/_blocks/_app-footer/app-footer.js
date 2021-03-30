$('.header__button').on('click', function(e) {
	e.preventDefault();
	$(this).parents('.header').remove();
});
