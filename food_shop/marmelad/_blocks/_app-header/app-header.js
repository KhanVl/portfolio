$('.b-search input').on('keyup', function(event) {
	
	if ($(this).val().length > 4) {
		$('.b-search__block').addClass('active');
	} else {
		$('.b-search__block').removeClass('active');
	}
	
});