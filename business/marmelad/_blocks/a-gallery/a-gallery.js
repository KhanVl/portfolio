var videoGallery = $('[data-remodal-id=videoGallery]').remodal();

$('.a-gallery__item--video').on('click', function(event) {
    event.preventDefault();
    $('[data-remodal-id=videoGallery] .remodal-content').html('<iframe width="100%" height="640" src="'+$(this).attr('href')+'" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>');
    videoGallery.open();
});