$('._js-tab-slder.is-active').owlCarousel({
	items: 1,
	loop: true,
	autoplay: false,
	margin: 100,
	autoplayTimeout: 5000,
	smartSpeed: 800,
	autoplayHoverPause: true,
	nav:true,
	dots: true,
	navText: ['',''],
  responsive : {
      0 : {  
        smartSpeed: 250,
      },
      1021 : {  
        smartSpeed: 800,
      }
  }
});	

$('.b-tabs__container').attr('style', $('._js-tab-slder.is-active').attr('style'));

function addImage() {
  $('.b-tabs__slider-wrapper').each(function(){
    var $this  = $(this),
        slider = $this.find('._js-tab-slder'),
        image  = $this.find('.bg');        
        image.clone().addClass('clon').prependTo(slider)
  });
}

addImage();

$('.owl-prev').append('<svg width="19" height="32" viewBox="0 0 19 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17 2L3 16L17 30" stroke="#fff" stroke-width="4"/></svg>');
$('.owl-next').append('<svg width="19" height="32" viewBox="0 0 19 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 2L16 16L2 30" stroke="#fff" stroke-width="4"/></svg>');

$('.owl-dot').append('<span class="svg-icon svg-icon--elips" aria-hidden="true"><svg class="svg-icon__link"><use xlink:href="#elips"></use></svg></span>')

$('.b-tabs__tab-title').each(function(){
  var $this = $(this);
  var index = $this.data('tab-index');
  $('.b-tabs__slider').filter('[data-tab-index="' + index + '"]').before($this.clone().addClass('mobile'))    
});

(function () {
    var $titles = $('.b-tabs__tab-title');
    var $bodys = $('.b-tabs__slider');

    if (!$titles.length) {
      return;
    }

    $titles.on('click', function (event) {
    	event.preventDefault();
    	var $this = $(this);
    	var indx = $this.data('tab-index');

    	if ($this.hasClass('is-active')) {
      	return;
    	}

    	$titles.removeClass('is-active');
    	$this.addClass('is-active');
      if ($(window).width() > 760) {
      	$bodys
        	.find('.owl-stage-outer').fadeOut(300, function(){
        		$bodys
        			.removeClass('is-active')
        			.filter('[data-tab-index="' + indx + '"]')
        			.addClass('is-active')
        			.show()
        			.find('.owl-stage-outer').fadeIn()

              $('._js-tab-slder').trigger('destroy.owl.carousel');
              $('._js-tab-slder .svg-icon--tabs-slider-tem-bg').remove()


              $('._js-tab-slder.is-active').owlCarousel({
                  items: 1,
                  loop: true,
                  autoplay: false,
                  margin: 100,
                  autoplayTimeout: 5000,
                  smartSpeed: 800,
                  autoplayHoverPause: true,
                  nav:true,
                  dots: true,
                  navText: ['',''],
                  responsive : {
                      0 : {  
                        smartSpeed: 250,
                      },
                      1021 : {  
                        smartSpeed: 800,
                      }
                  }
              }).trigger('refresh.owl.carousel'); 
              
              $('.b-tabs__container').attr('style', $('._js-tab-slder.is-active').attr('style'));

              // $('._js-tab-slder').prepend('<span class="svg-icon svg-icon--tabs-slider-tem-bg bg" aria-hidden="true"><svg class="svg-icon__link"><use xlink:href="#tabs-slider-tem-bg"></use></svg></span>');
              addImage();

              $('._js-tab-slder .owl-prev').append('<svg width="19" height="32" viewBox="0 0 19 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17 2L3 16L17 30" stroke="#fff" stroke-width="4"/></svg>');
              $('._js-tab-slder .owl-next').append('<svg width="19" height="32" viewBox="0 0 19 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 2L16 16L2 30" stroke="#fff" stroke-width="4"/></svg>');      
              $('._js-tab-slder .owl-dot').append('<span class="svg-icon svg-icon--elips" aria-hidden="true"><svg class="svg-icon__link"><use xlink:href="#elips"></use></svg></span>')
        	});
      } else {
        $bodys
          .slideUp()
          .filter('[data-tab-index="' + indx + '"]')
          .slideDown()
          .addClass('is-active')
          .show()

          $('._js-tab-slder').trigger('destroy.owl.carousel');
          $('._js-tab-slder .svg-icon--tabs-slider-tem-bg').remove()

          $('._js-tab-slder.is-active').owlCarousel({
              items: 1,
              loop: true,
              autoplay: false,
              margin: 100,
              autoplayTimeout: 5000,
              smartSpeed: 800,
              autoplayHoverPause: true,
              nav:true,
              dots: true,
              navText: ['',''],
              responsive : {
                  0 : {  
                    smartSpeed: 250,
                  },
                  1021 : {  
                    smartSpeed: 800,
                  }
              }
          }).trigger('refresh.owl.carousel'); 
          
          addImage();

          $('._js-tab-slder .owl-prev').append('<svg width="19" height="32" viewBox="0 0 19 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17 2L3 16L17 30" stroke="#fff" stroke-width="4"/></svg>');
          $('._js-tab-slder .owl-next').append('<svg width="19" height="32" viewBox="0 0 19 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 2L16 16L2 30" stroke="#fff" stroke-width="4"/></svg>');      
          $('._js-tab-slder .owl-dot').append('<span class="svg-icon svg-icon--elips" aria-hidden="true"><svg class="svg-icon__link"><use xlink:href="#elips"></use></svg></span>')

        setTimeout(function(){
          $('html, body').animate({scrollTop: $this.offset().top - 50})
        }, 350)
      }
 
    });
  $('._js-tab-slder').on('resized.owl.carousel', function(){
    setTimeout(function(){
      $('._js-tab-slder .owl-dot .svg-icon').remove()
      $('._js-tab-slder .owl-dot').append('<span class="svg-icon svg-icon--elips" aria-hidden="true"><svg class="svg-icon__link"><use xlink:href="#elips"></use></svg></span>')
    }, 350)
  });
})();