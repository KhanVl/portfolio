$('._js-patrners-slider').each(function(){
	var slider = $(this);
	slider.owlCarousel({
		items: 6,
		loop: false,
		autoplay: true,
		margin: 30,
		autoplayTimeout: 4000,
		smartSpeed: 800,
		autoplayHoverPause: true,
		nav:true,
		dots: true,
		navText: ['',''],
		responsive : {
	    	0 : {  
		        items: 2,
		        smartSpeed: 300,
		    },
		    380 : {  
		        items: 3,
		        smartSpeed: 300,
		    },
		    460 : {  
		        items: 4,
		        smartSpeed: 300,
		    },
		    641 : {  
		        items: 5,
		        smartSpeed: 300,
		    },
		    761 : {  
		        items: 6
		    }
		}
	});	
});

$('._js-patrners-slider').on('resized.owl.carousel', function(){
	setTimeout(function(){
		$('._js-patrners-slider .owl-dot .svg-icon').remove()
		$('._js-patrners-slider .owl-dot').append('<span class="svg-icon svg-icon--elips" aria-hidden="true"><svg class="svg-icon__link"><use xlink:href="#elips"></use></svg></span>')
	}, 350)
});