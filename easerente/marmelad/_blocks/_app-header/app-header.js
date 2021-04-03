
$('.app-header__open').on('click', function(event) {
	event.preventDefault();
	$('.b-fixed').toggleClass('is-opened');
	$(this).toggleClass('is-opened');
});


$('.b-fixed__shadow, .b-fixed__close').on('click', function(event) {
	event.preventDefault();
	$('.b-fixed, .app-header__open').removeClass('is-opened');
});




$('.js-scroll').on('click', function(event) {
  event.preventDefault();
  $('.js-scroll, .b-fixed, .app-header__open').removeClass('is-opened');
  $(this).addClass('is-opened');
  $('html, body').animate({'scrollTop':$($(this).attr('href')).offset().top - 130}, 700);

});


$('.js-clone').each(function(e){
	$('.b-fixed__container').append($(this).clone(true));
});


