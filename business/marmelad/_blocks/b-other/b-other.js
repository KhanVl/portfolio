
if ($('.b-other__items').length) {
  
  $('.b-other__items').owlCarousel({
    margin:10,
    loop:true,
    autoWidth:true,
    smartSpeed: 1000,
    items:1,
    mouseDrag : 0,
    nav: 1,
    navText: ['Предыдущий слайд ' + prevArr2, 'Следующий слайд ' + nextArr2],
    responsive : {
	    1025:{
	        margin:25,
	    },
	}
})


}