var videoBlock = $('[data-remodal-id="video"]').remodal();

var stopVideo = function ( element ) {
	var iframe = element.querySelector( 'iframe');
	var video  = element.querySelector( 'video' );
	if ( iframe ) {
		var iframeSrc = iframe.src;
		iframe.src = iframeSrc;
	}
	if ( video ) {
		video.pause();
	}
};

$(document).on('click', '._js-video', function (event) {
    event.preventDefault();
    videoBlock.open();
});

$(document).on('closed', videoBlock, function(event) {
    stopVideo(document.querySelector('.video-block'));
});