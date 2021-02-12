$('.payback__months-spinner-link').on('click', function(event) {
	event.preventDefault();
	$(this).closest('.payback__months-spinner-block').find('.payback__months-spinner').addClass('active');
});