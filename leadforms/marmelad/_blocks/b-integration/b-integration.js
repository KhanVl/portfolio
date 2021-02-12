if ($('.b-integration__slider').length) {
	
	var sliderIntegration = tns({
		container: '.b-integration__slider',
		items: 2,
		loop: true,
		controls: false,
		nav: false,
		autoplay: true,
		autoplayTimeout: 5000,
		autoplayButtonOutput: false,
		speed: 1000,
	    responsive: {
	      480: {
	        items: 3
	      },
	      640: {
	        items: 4
	      },
	      768: {
	        items: 5
	      },
	      1024: {
	        items: 6
	      },
	      1280: {
	        items: 9
	      }
	    }
	});
	
}