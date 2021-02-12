$('.b-say__slider').owlCarousel({
	items : 1, 
	margin : 90,
	nav : 1,
	dots : 1, 
	loop : 1,
	smartSpeed : 1000,
    responsive:{
        1024:{
            items:3,
            dots:false
        }
    },
    navText: [arrowLeft, arrowRight],
});