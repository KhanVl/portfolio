if ($('.b-gallery__items').length) {
  
  $('.b-gallery__items').slick({
    dots: true,
    infinite: true,
    prevArrow : $('.b-gallery__arrows .b-prev'),
    nextArrow : $('.b-gallery__arrows .b-next'),
    speed: 300,
    slidesToShow: 4,
    slidesToScroll: 2,
    responsive: [

      {
	      breakpoint: 1320,
	      settings: {
	        slidesToShow: 3,
	        slidesToScroll: 2,
	      }
	  },

	  {
	      breakpoint: 980,
	      settings: {
	        slidesToShow: 2,
	        slidesToScroll: 2,
	      }
	  },

	  {
	      breakpoint: 672,
	      settings: {
	        slidesToShow: 1,
	        slidesToScroll: 1,
	      }
	  },


    ]

  });


}