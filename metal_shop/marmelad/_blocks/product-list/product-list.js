$('.remove-product').on('click', function(event){
	event.preventDefault();
	$(this).closest('.product-list__item').removeClass('added')
});

$('.product-list__item-button').on('click', function(event){
	event.preventDefault();
	$(this).closest('.product-list__item').addClass('added')
});


(function () {
    var $pTitles = $('[data-index]');
    var $pBodys = $('[data-container-index]');

    if (!$pTitles.length) {
      return;
    }    
    $pTitles.on('click', function (event) {
    	event.preventDefault();
    	var $this = $(this);
    	var indx = $this.data('index');

    	if ($this.hasClass('is-active')) {
      	return;
    	}

    	$pTitles.removeClass('is-active');
    	$this.addClass('is-active');

        $pBodys
          .removeClass('is-active')
          .hide()
          .filter('[data-container-index="' + indx + '"]')
          .fadeIn()          
          .addClass('is-active')

    });	

})();