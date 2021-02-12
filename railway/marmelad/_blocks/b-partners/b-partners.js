if ($('.b-partners__items').length) {
  
  $('.b-partners__items').slick({
    dots: true,
    infinite: true,
    prevArrow : $('.b-partners__arrows .b-prev'),
    nextArrow : $('.b-partners__arrows .b-next'),
    autoplay: true,
    speed: 300,
    slidesToShow: 5,
    slidesToScroll: 2,
    responsive: [

      {
	      breakpoint: 880,
	      settings: {
	        slidesToShow: 4,
	        slidesToScroll: 2,
	      }
	  },


	  {
	      breakpoint: 700,
	      settings: {
	        slidesToShow: 3,
	        slidesToScroll: 2,
	      }
	  },

	  {
	      breakpoint: 550,
	      settings: {
	        slidesToShow: 2,
	        slidesToScroll: 2,
	      }
	  },

	  {
	      breakpoint: 480,
	      settings: {
	        slidesToShow: 1,
	        slidesToScroll: 1,
	      }
	  },




    ]


  });


}