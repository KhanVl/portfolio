$('.js-form').on('submit', function(event) {
	// event.preventDefault();
	$(this).closest('.remodal').find('.js-request').slideDown();
	$(this).slideUp();
});



// куить в один клиек
var buyOneClick = $('[data-remodal-id=buyOneClick]').remodal();

$('[href="#buyOneClick"]').on('click', function(event) {
    event.preventDefault();
    $('[data-remodal-id=buyOneClick]').find('.js-form').slideDown();
    $('[data-remodal-id=buyOneClick]').find('.js-request').slideUp();
    buyOneClick.open();
});


// заказать звонок
var signPersonal = $('[data-remodal-id=signPersonal]').remodal();

$('[href="#signPersonal"]').on('click', function(event) {
    event.preventDefault();
    $('[data-remodal-id=signPersonal]').find('.js-form').slideDown();
    $('[data-remodal-id=signPersonal]').find('.js-request').slideUp();
    signPersonal.open();
});


// авторизация
var userCabinet = $('[data-remodal-id=userCabinet]').remodal();

$('[href="#userCabinet"]').on('click', function(event) {
    event.preventDefault();
    $('[data-remodal-id=userCabinet]').find('.js-form').slideDown();
    $('[data-remodal-id=userCabinet]').find('.js-request').slideUp();
    userCabinet.open();
});
