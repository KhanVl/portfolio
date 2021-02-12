if ($('.b-stocks--slider .b-stocks__content-items').length) {
	var	sliderPics = tns({
		container: '.b-stocks--slider .b-stocks__content-items',
		items: 1,
		mouseDrag: true,
		navPosition: 'bottom',
		controlsText: [sliderArrow, sliderArrow],
	});
}