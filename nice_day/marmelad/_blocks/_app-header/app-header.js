
$(window).on('scroll', function (event) {
	
	if ($(window).scrollTop() > 0) {
		$('.app-header').addClass("is-fixed");
	} else {
		$('.app-header').removeClass("is-fixed");
	}

}).trigger('scroll');



$('.app-header__menu').on('click', function(event) {
	event.preventDefault();
	$('.b-fixed').toggleClass('is-opened');
	$(this).toggleClass('is-opened');
});


$('.b-fixed__shadow, .b-fixed__close').on('click', function(event) {
	event.preventDefault();
	$('.b-fixed, .app-header__menu').removeClass('is-opened');
});




$(document).on('click','.js-scroll', function(event) {
  event.preventDefault();
  $('.js-scroll, .b-fixed, .app-header__menu').removeClass('is-opened');
  $(this).addClass('is-opened');
  $('html, body').animate({'scrollTop':$($(this).attr('href')).offset().top - 130}, 700);

});

if ($('.app-header__list').length) {
	var listClone = $('.app-header__list').clone(true);	
	listClone.removeClass('app-header__list').addClass('b-fixed__list-menu');
	$('.b-fixed__list').append(listClone);
}