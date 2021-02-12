var sliderArrow = '<svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M27.4142 14.2928L13.7071 28L12.2929 26.5857L24.5858 14.2928L12.2929 1.99995L13.7071 0.585737L27.4142 14.2928Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M1.6727 13.3437L26 13.3438L26 15.3438L1.6727 15.3437L1.6727 13.3437Z"/></svg>  ';

if ($('.b-product__items--slider').length) {
	var	sliderPics = tns({
		container: '.b-product__items--slider',
		items: 1,
		mouseDrag: true,
		navPosition: 'bottom',
		controlsText: [sliderArrow, sliderArrow],
	    responsive: {
	      641: {
	        items: 2
	      },
	      1025: {
	        items: 3
	      },
	      1441: {
	        items: 4
	      }
	    }
	});
}

$('.b-product__composition-title').on('click', function(event) {
	event.preventDefault();
	$(this).toggleClass('is-opened');
	$(this).closest('.b-product__composition').find('.b-product__composition-block').slideToggle();
});