$(document).on('click', '.b-production__link', function(event) {
	event.preventDefault();
	var thisBlock = $(this).closest('.b-production');
	thisBlock.find('.b-production__link').removeClass('is-opened');
	$(this).addClass('is-opened');
	thisBlock.find('.b-production__block').slideUp();
	thisBlock.find($(this).attr('href')).slideDown();
});

if ($('.b-production').length) {
	


	var media768max = true;
	var media768min = true;
	$(window).on('resize', function(event) {
		
		if (window.matchMedia("(max-width: 768px)").matches && media768max) {
			media768max = false;
			media768min = true;

			var itemsHeader = $('.b-production__header-item--green');
			$('.b-production').after('<div class="b-production is-mobile"><div class="b-production__header"></div><div class="b-production__content"></div></div>');
			$('.b-production.is-mobile .b-production__header').html(itemsHeader);
				
			$('.b-production__header-item--green .b-production__link').each(function(index, el) {
				$('.b-production.is-mobile .b-production__content').append($($(this).attr('href')));
			});
			$('.b-production__link').removeClass('is-opened');
			$('.b-production__block').slideUp();

			$('.b-production__header-item--green .b-production__link').first().trigger('click');
			$('.b-production__header-item--orange .b-production__link').first().trigger('click');

		} else if (window.matchMedia("(min-width: 769px)").matches && media768min) {
			media768max = true;
			media768min = false;


			var itemsHeader = $('.b-production__header-item--green');
			$('.b-production:not(.is-mobile) .b-production__header').append(itemsHeader);
			$('.b-production:not(.is-mobile) .b-production__content').append($('.b-production.is-mobile .b-production__content').html());

			$('.b-production__link').removeClass('is-opened');
			$('.b-production__block').slideUp();

			$('.b-production__header .b-production__link').first().trigger('click');
			$('.b-production.is-mobile').remove();


		}

	}).trigger('resize');

}