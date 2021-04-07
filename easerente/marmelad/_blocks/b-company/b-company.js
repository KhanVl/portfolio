$(document).on('click', '.b-company__add', function(e) {
	e.preventDefault();
	if ($(this).hasClass('js-delete')) {
		$(this).closest('.b-company__item').remove();
	} else {
		var cloneElem = $(this).closest('.b-company__item').clone(true).addClass('is-add');
		cloneElem.find("input, textarea").val('').end().find('.not-clone').remove().end().find('.b-company__add').addClass('js-delete');
		$(this).closest('.b-company__item').after(cloneElem);
	}

});

