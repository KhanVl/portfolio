$('.b-video__more').on('click', function(event) {
	event.preventDefault();
	$(this).hide();
	$('.b-video__item.is-hide').removeClass('is-hide');
});


var extendedVideo = $('[data-remodal-id=extendedVideo]').remodal();

$('.is-video').on('click', function(event) {
	
	event.preventDefault();
	$('[data-remodal-id=extendedVideo] .remodal-content').html('<iframe width="700" height="380" src="'+$(this).data('video')+'" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>');
    event.preventDefault();
    extendedVideo.open();
});