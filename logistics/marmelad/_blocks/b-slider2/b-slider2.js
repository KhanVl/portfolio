
if ($('.b-slider2__inner').length) {
  $('.b-slider2__inner').owlCarousel({
    items: 1, 
    nav: 1, 
    dots: 0,
    loop: 1,
    smartSpeed: 1000,
    navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></svg>' ,'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"/></svg>'] ,
    margin: 10,
    responsive:{
      481:{
        items: 2,   
      },
      641:{
        items: 3,   
      },
      1281:{
        items: 3,   
        margin: 27,
      }
    }
  });
}
  
  // $('.b-slider2__items').owlCarousel({
  // margin: 10,
  // loop: true,
  // items: 3,
  // nav: true,
  // navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></svg>' ,'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"/></svg>'] ,



  // // responsive:{
  // //       640:{
  // //           items:2,
  // //       },
  // //       769:{
  // //     margin: 20,
  // //           items:3,
  // //       }
  // //   }


  // })

