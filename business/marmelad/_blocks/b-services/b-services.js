var desctopMedia = true;
var mobileMedia = true;
var owlServices = $('.b-services__items');

if ($('.b-services__items').length) {

  $(window).on("resize", function(){

	 if (window.matchMedia("(max-width: 1024px)").matches && mobileMedia) {

		desctopMedia = true;
		mobileMedia = false;

		
		owlServices.addClass("owl-carousel").owlCarousel({

		  items: 1,
		  loop: true,
		  nav: 0,
		  margin: 15,
		  dots: 1,
		  autoHeight:true,
		  smartSpeed: 1000,

		})

	  } else if (window.matchMedia("(min-width: 1025px)").matches && desctopMedia) {

		desctopMedia = false;
		mobileMedia = true;
		owlServices.removeClass("owl-carousel").trigger('destroy.owl.carousel');

	  }   

  }).trigger("resize");

 
}