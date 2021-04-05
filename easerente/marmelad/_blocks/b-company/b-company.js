$('.b-company__add').on('click', function(e) {
	e.preventDefault();
	$(this).closest('.b-company__in-content').before($(this).closest('.b-company__item').prev('.b-company__item').clone(true));
});

