$(document).on('click', '.b-tabs__link:not(.is-link)', function(event) {
	event.preventDefault();
	$(this).closest('.b-tabs__item').find('.b-tabs__content').stop().slideToggle();
	$(this).toggleClass('is-opened');
});