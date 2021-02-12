$('.order__item-title, .button.change').on('click', function(event){	
	event.preventDefault();
	var $this = $(this);
	if($this.closest('.order__item').hasClass('opened')) {
		$this.closest('.order__item').find('.order__item-content').slideUp(500, function(){
			$this.closest('.order__item').removeClass('opened')
		});
	} else {
		$this.closest('.order__item').find('.order__item-content').slideDown(500, function(){
			$this.closest('.order__item').addClass('opened')
		});		
	}
	$this.toggleClass('opened')
});

$('.delivery__item').on('click', function(){
	$('.delivery__item').removeClass('checked')
	$('.delivery__item input[type="radio"]').removeAttr('checked')
	$(this).addClass('checked').find('input').attr('checked', 'checked')
});

$('.payment__item').on('click', function(){
	$('.payment__item').removeClass('checked')
	$('.payment__item input[type="radio"]').removeAttr('checked')
	$(this).addClass('checked').find('input').attr('checked', 'checked')
});

var totalFixFlag = 1;

function orderPriceContainerFixed() {
	if ($('.order').length) {
		$(document).on('load resize scroll', function(){
			var docScroll = $(document).scrollTop();

			if($(window).width() > 1020) {
				if(docScroll >= $('.order__container.total').offset().top - 120  && totalFixFlag == 1) {
					$('.order').addClass('fixed-total')
					$('.order__total-in').css({
						'top': $('.app-header__content').height() + 10
					})
					totalFixFlag = 2
				} else if (docScroll < $('.order__container.total').offset().top - 120  && totalFixFlag == 2) {
					$('.order').removeClass('fixed-total')
					$('.order__total-in').removeAttr('style')
					totalFixFlag = 1
				}

				if ((($('.order').offset().top + $('.order').innerHeight() - $('.order__total-in').innerHeight() - 110) - docScroll) <= 0) {
					$('.order__total-in').addClass('absolute').css({'top': 'auto'})
				} else {

					$('.order__total-in').removeClass('absolute').css({
						'top': $('.app-header__content').height() + 10
					})
				}
			}
		});
		if ($(window).width() < 1020) {
			$('.order').removeClass('fixed-total')
			$('.order__total-in').removeAttr('style')
		}
	}
}