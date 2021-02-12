if ($('.b-certificates__items').length) {
	
  $('.b-certificates__items').owlCarousel({
	margin: 10,
	loop: true,
	items: 1,
	nav: true,
	dots: 0,
	navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></svg>' ,'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"/></svg>'] ,

	smartSpeed: 1000,

	responsive:{
        640:{
            items:2,
        },
        769:{
			margin: 20,
            items:3,
        }
    }


  })


}