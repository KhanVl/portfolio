
var extendedRequest = $('[data-remodal-id=request]').remodal();

if ($('.b-links--tabs').length) {

	$('.b-links--tabs').responsiveTabs({
		animation: 'slide',
		startCollapsed: 'accordion',
		collapsible: 'accordion',
		activate: function(event, tab){
			$('.b-links-title').html($(tab.tab[0]).find('a .b-links__text').html());
		},
	});

}

$('.js-link').on('click', function(event) {

	event.preventDefault();
	var indexTab = $(this).closest('li').index();
	$('.b-links--tabs').responsiveTabs('activate', indexTab);
	setTimeout(function(){
		extendedRequest.open();	
	},500);

});
