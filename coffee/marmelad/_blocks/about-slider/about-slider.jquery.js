if($.exists($('.about-slider__block'))) {
  if($('.about-slider').hasClass('about-slider--big-item')) {


    var aboutSlider = $('.about-slider__block').addClass('owl-carousel').owlCarousel({
          items: 1,
          dots: false,
          smartSpeed: 1000,
          nav: true,
          navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>']
    });

  } else {
    var aboutSlider = $('.about-slider__block').addClass('owl-carousel').owlCarousel({
          items: 3,
          loop: false,
          margin: 40,
          dots: false,
          autoplayTimeout: 7000,
          autoplayHoverPause: true,
          smartSpeed: 1000,
          autoWidth: false,
          nav: true,
          navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>'],
          responsive : {
              0 : {
               items: 1,
               autoWidth: false
              },
              601: {
                items: 2,
                autoWidth: false
              },
              751: {
                items: 3,
                autoWidth: false
              },
              980 : {
                items: 3,
                autoWidth: false
              },
              981 : {
                items: 3,
                autoWidth: true
              }
          },
          onInitialized: function(){
            setTimeout(function(){
              aboutSlider.trigger('refresh.owl.carousel');
            }, 200)
          }
    });
  } 

}