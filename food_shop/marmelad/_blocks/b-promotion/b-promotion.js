
if ($('.b-promotion__items:not(.b-promotion__items--page)').length) {
	

	var	sliderProm = tns({
		container: '.b-promotion__items',
		items: 1,
		gutter: 10,
		mouseDrag: true,
		controlsText: [sliderArrow, sliderArrow],
		responsive: {
			640: {
				items: 2,
			},
			1024: {
				gutter: 30,
				items: 3
			}
		}
	});


}