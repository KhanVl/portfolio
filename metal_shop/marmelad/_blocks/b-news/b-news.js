$('._js-news-slider').each(function(){
	var slider = $(this);
	slider.owlCarousel({
		items: 3,
		loop: false,
		autoplay: false,
		margin: 30,
		autoplayTimeout: 6000,
		smartSpeed: 800,
		autoplayHoverPause: true,
		nav:true,
		dots: true,
		navText: ['',''],
		responsive : {
		    0 : {  
		        items: 1,
		        smartSpeed: 300,
		    },
		    580 : {  
		        items: 2
		    },
		    1021 : {  
		        items: 3
		    }
		}
	});	
});

$(document).on('click', '.video .b-news__item-image', function (event) {
	event.preventDefault();
	$(this).closest('.b-news__item').addClass('play').find('iframe').attr('src', $(this).attr('href')+'?autoplay=1&rel=0');
});

$('._js-news-slider').on('resized.owl.carousel', function(){
	setTimeout(function(){
	  	$('._js-news-slider .owl-dot .svg-icon').remove()
	  	$('._js-news-slider .owl-dot').append('<span class="svg-icon svg-icon--elips" aria-hidden="true"><svg class="svg-icon__link"><use xlink:href="#elips"></use></svg></span>')
	}, 350)
});