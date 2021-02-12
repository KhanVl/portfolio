
if ($('.b-recomendet__items').length) {
	

	var	sliderProm = tns({
		container: '.b-recomendet__items',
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
				items: 4
			}
		}
	});


}

