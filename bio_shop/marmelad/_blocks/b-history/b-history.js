if ($('.b-history__slider').length) {

	$('.b-history__item').each(function(index, el) {

		var item = '#'+ $(this).attr('id');
				
		var itemSlider = item + ' .b-history__slider';
		var	sliderHis = tns({
			container: itemSlider,
			items: 1,
			controls: false,
			navPosition: 'bottom',
			mouseDrag: true,
		});

		$('.b-history__list').append('<li><a href="'+item+'">'+$(item).find('.b-history__year').html()+'</a></li>');
	});
}

$(document).on('click', '.b-history__list a', function(event) {
	event.preventDefault();
	$('html, body').animate({'scrollTop':$($(this).attr('href')).offset().top - 120}, 700);
});