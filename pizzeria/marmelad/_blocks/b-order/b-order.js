$('.c-cart__bonus-trigger').on('click', function(event) {
	event.preventDefault();
	$('.c-cart__bonus-in').slideToggle();
});

$('.b-order__item-wrap--receiving .b-radio input').on('change', function(event) {
	
	$('.b-order__content').slideUp();
	$($(this).data('id')).slideDown();
	
});