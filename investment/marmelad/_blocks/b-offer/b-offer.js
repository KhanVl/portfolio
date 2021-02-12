$('.b-offer__items.owl-carousel').owlCarousel({
	items : 1, 
	nav : 1,
	dots : 1, 
	loop : 1,
	smartSpeed : 1000,
    responsive:{
    	769:{
            items:2,
        },
        1024:{
            items:3,
            dots:false
        }
    },
    navText: [arrowLeft, arrowRight],
});

var extendedFrame = $('[data-remodal-id=frame]').remodal();

$('.b-offer__frame').on('click', function(event) {

    event.preventDefault();
    
    var frameContent = $(this).closest('.b-offer__item').find('.o-modal').clone();
    var elem = $(this).closest('.b-offer__item').clone();

    $('[data-remodal-id=frame]').find('.o-modal').remove();
    $('[data-remodal-id=frame]').append(frameContent);
    extendedFrame.open();
    modalOffer(elem);

});


function modalOffer(elem) {


    $('[data-remodal-id=frame]').find('.o-modal__tabs').prepend('<ul class="o-modal__tabs-list"></ul>');

    $('[data-remodal-id=frame]').find('.o-modal__tab').each(function(index, el) {
        $(this).attr('id', index);
        $('[data-remodal-id=frame]').find('.o-modal__tabs-list').append('<li><a href="#'+index+'">'+$(this).find('.o-modal__tab-title').html()+'</a></li>')
    });

    $('.o-modal__tabs').responsiveTabs({
        animation: 'slide',
        rotate: false,
        startCollapsed: 'accordion',
        collapsible: 'accordion',
    });
    
    $('[data-remodal-id=frame]').find('.b-offer__items').prepend(elem);

}
    