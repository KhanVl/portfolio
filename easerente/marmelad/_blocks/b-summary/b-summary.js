$(".b-summary__phone").mask("+7(999) 999-99-99");



$('.b-summary__add').on('click', function(e) {
	e.preventDefault();

	var cloneElem = $(this).closest('.b-summary__block').clone(true);
	cloneElem.find("input, textarea").val('').end().find('.not-clone').remove();
	$(this).closest('.b-summary__block').addClass('is-add');
	$(this).closest('.b-summary__block').after(cloneElem);
	$(this).closest('.b-summary__item').remove();
});



$('.js-today').on('click', function(event){
	event.preventDefault();
	var today = new Date();

	today = today.getFullYear()+ "-" + (((today.getMonth() + 1) < 10 ? '0' : '') + (today.getMonth() + 1)) + "-" + ((today.getDate() < 10 ? '0' : '') + today.getDate());

	$(this).prev('.js-last-date').val(today);
});
