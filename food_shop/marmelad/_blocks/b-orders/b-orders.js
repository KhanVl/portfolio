$('.b-orders__header').on('click', function(event) {
	event.preventDefault();
	$(this).closest('.b-orders').find('.b-orders__content').slideToggle();
	$(this).toggleClass('is-opened');
});

$('.b-orders__trigger').on('click', function(event) {
	event.preventDefault();
	$(this).closest('.b-orders').find('.b-orders__items').slideToggle();
	$(this).toggleClass('is-opened');
});