var inst1 = $('[data-remodal-id=modal1]').remodal();
var inst2 = $('[data-remodal-id=modal2]').remodal();

$('.remodal > .remodal-close').append('<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 23L23 1M23 23L1 1" stroke="#5a5a5a"/></svg>')

$('input[type=tel]').mask("+7 (999) 99 99 99");

$('.remodal form, .type-2').on('submit', function(event){
	event.preventDefault();
	$(this).closest('.form').addClass('success')
});

$('.done').on('click', function(event){
	event.preventDefault()
	var $this = $(this);
	inst1.close()
	setTimeout(function(){
		$this.closest('.form').removeClass('success')
	}, 100)
});


$('[data-remodal-id=modal2]').closest('.remodal-overlay').addClass('selection');

$('.b-selection__item').on('mouseover tap', function(){
	var $this = $(this);
		var index = $(this).data('item-index');

	  	$this.addClass("hover");
		$('.b-selection__item')
			.removeClass('hover')
			.filter('[data-item-index="'+index+'"]')
			.addClass('hover')
});