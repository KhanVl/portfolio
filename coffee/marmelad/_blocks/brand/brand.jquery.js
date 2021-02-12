if($.exists($('.brand'))) {
	$('.brand__block').addClass('owl-carousel').owlCarousel({
	      items: 3,
	      dots: false,
	      margin: 40,
	      smartSpeed: 1000,
	      nav: true,
	      responsive: {
	      	0: {
	      		items: 1
	      	},
	      	481: {
	      		items: 2
	      	},
	      	751: {
	      		items: 3
	      	}
	      },
	      navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>']
	});
}