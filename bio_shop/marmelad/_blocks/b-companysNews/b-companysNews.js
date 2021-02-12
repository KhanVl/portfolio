if ($('.b-companysNews--slider .b-companysNews__items').length) {
	var mainSlider1 = tns({
		container: '.b-companysNews--slider .b-companysNews__items',
		items: 1,
		speed: 600,
		mouseDrag: true,
		loop: true,
		nav: false,
		controls: true,
		autoHeight: true,
		controlsContainer: ".b-companysNews--slider .b-companysNews__controls",
	    responsive: {
	      769: {
	        gutter: 50,
	        items: 2
	      },
	      1025: {
	        gutter: 36,
			controls: false,
	        items: 3
	      }
	    }
    });
};


if ($('.b-companysNews--slider2 .b-companysNews__items').length) {
	var mainSlider2 = tns({
		container: '.b-companysNews--slider2 .b-companysNews__items',
		items: 1,
		speed: 600,
		mouseDrag: true,
		loop: true,
		nav: false,
		controls: true,
		autoHeight: true,
		controlsContainer: ".b-companysNews--slider2 .b-companysNews__controls",
	    responsive: {
	      769: {
	        gutter: 50,
	        items: 2
	      },
	      1025: {
	        gutter: 36,
			controls: false,
	        items: 3
	      }
	    }
    });
};
