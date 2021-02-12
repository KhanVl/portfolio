if($.exists($('.reviews-slider__block'))) {
     $('.reviews-slider__block').addClass('owl-carousel').owlCarousel({
          items: 3,
          loop: true,
          margin: 40,
          dots: false,
          autoplay: false,
          autoplayTimeout: 7000,
          autoplayHoverPause: true,
          smartSpeed: 1000,
          nav: true,
          navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>'],
          responsive : {
              0 : {
               items: 1
              },
              641 : {
               items: 2
              },
              768 : {
               items: 2
              },
              1367 : {
               items: 3
              }
          }
     });

}