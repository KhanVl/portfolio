if ($('.owl-theme--main').length) {
  
  let owlMain = $('.owl-theme--main');
  let owlCtrl = $('.owl-theme--ctrl');


  function fixOwlCurrentIdx(event) {
  	let current = (event.item.index + 1) - event.relatedTarget._clones.length / 2;
  	let itemsCount = event.item.count;

  	if (current > itemsCount || current == 0) {
  		current = itemsCount - (current % itemsCount);
  	}

  	return current - 1;
    console.log(current);
  }

  owlMain
  	.owlCarousel({
    	items: 1,
      dots: 1,
      nav: false,
      loop: 1,
      mouseDrag: 0,
      animateOut: 'fadeOut',
      responsive : {
          1025:{
            dots: 0,
          },
      },
    });
    
   owlCtrl
  	.owlCarousel({
      loop: true,
    	items: 3,
      dots: 0,
      dotsEach: true,
      nav: 1,
      rtl:1,
      navText: ['Следующий слайд ' + nextArr2, 'Предыдущий слайд ' + prevArr2],
      margin: 10,
      autoplay: 0,
      autoplayTimeout: 1000,
      responsive : {
          1281:{
              margin:25,
          },
      },
      onInitialized: (event) => {
        
        owlCtrl.find('.item').on('click', function() {
        	owlCtrl.trigger('to.owl.carousel', [$(this).data('index') - 1]);
        });
      },
      onChanged: (event) => {
      	let currentIdx = fixOwlCurrentIdx(event);
        if (!isNaN(currentIdx)) {
          owlMain.trigger('to.owl.carousel', [currentIdx]);
        }
      },
    });

}
