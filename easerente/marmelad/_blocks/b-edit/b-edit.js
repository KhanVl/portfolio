$('.b-edit__add').on('click', function(e) {
	e.preventDefault();
	$(this).closest('.b-edit__item').before($(this).closest('.b-edit__item').prev('.b-edit__item').clone(true));
});

