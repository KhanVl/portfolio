$('.b-tabs__content ').responsiveTabs({
    startCollapsed: 'accordion',
    animation: 'slide'
});

$('.b-tabs__content ').each(function(index, el) {
	if ($(this).find('.b-tabs__list').length == 1) {
		$(this).responsiveTabs({
		    startCollapsed: 'accordion',
		    animation: 'slide'
		});
	}
});