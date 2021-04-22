if ($('.b-awards__items').length) {
  
  $('.b-awards__items').owlCarousel({

  	items: 1,
  	loop: 1,
  	nav: 1,
    margin: 10,
    dots: 1,
    smartSpeed: 2000,
    autoplay:1,
    autoplayTimeout:7000,
    navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></svg>' ,'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"/></svg>'] ,
    responsive:{
      481:{
        margin: 20,
        items:2,
      },
      769:{
        items:3,
        margin: 30,
      },
      1025:{
        items:4,
        margin: 35,
      }

    }

  })


}


