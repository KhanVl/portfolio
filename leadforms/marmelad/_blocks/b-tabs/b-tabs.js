$('.b-tabs__list-wrap').on('click', function(event) {
	event.preventDefault();
	$(this).closest('.b-tabs__list').toggleClass('is-opened');
});

$(document).mouseup(function (e){ // событие клика по веб-документу
	
	if (!$(".b-tabs__list").is(e.target) // если клик был не по нашему блоку
	    && $(".b-tabs__list").has(e.target).length === 0) { // и не по его дочерним элементам
		$(".b-tabs__list").removeClass('is-opened'); // скрываем его
	}
});

$(document).on('click', '.b-tabs:not(.b-tabs--list) .b-tabs__list-item:not(.is-active)', function(event) {
	event.preventDefault();
	
	$(".b-tabs__list").removeClass('is-opened');
	$(this).closest('.b-tabs').find('.b-tabs__item').slideUp();
	$(this).closest('.b-tabs').find('.b-tabs__item[data-type="'+$(this).data('type')+'"]').slideDown();
	$(this).closest('.b-tabs').find('[data-type]').removeClass('is-active');
	$('.b-tabs__list-item[data-type="'+$(this).data('type')+'"], .b-tabs__list-title[data-type="'+$(this).data('type')+'"]').addClass('is-active');

});


if ($('.b-tabs:not(.b-tabs--list) .b-tabs__block').length) {

	$('.b-tabs__block').each(function(index, el) {
		if ($(this).find('.b-product').length > 3) {
			$(this).find('.b-product').each(function(index, el) {
				if ($(this).index() > 2) {
					$(this).addClass('is-hide');
				}
			});
			$(this).append('<div class="b-tabs__block-more"><a href="#">Больше примеров<div class="svg-icon svg-icon--menu" aria-hidden="true"><svg class="svg-icon__link"><use xlink:href="#menu"></use></svg></div></a></div>');
		}
	});

	$(document).on('click', '.b-tabs__block-more a', function(event) {
		event.preventDefault();

		var hideElem = $(this).closest('.b-tabs__block').find('.b-product.is-hide'); 
		
		hideElem.first().removeClass('is-hide').next('.is-hide').removeClass('is-hide').next('.is-hide').removeClass('is-hide');

		if (!$(this).closest('.b-tabs__block').find('.b-product.is-hide').length) {
			$(this).closest('.b-tabs__block-more').remove();
		}

	});
}

