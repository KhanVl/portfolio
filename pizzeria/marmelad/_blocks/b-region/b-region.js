$('.b-region__button').on('click', function(event) {
	event.preventDefault();
	var type = $(this).data('type');
	$('[data-type]').removeClass('is-active');
	$('[data-type="'+type+'"]').addClass('is-active');

});

var placemarks = [
	{
		latitude: 59.915267,
		longitude: 30.312877,
		hintContent: '2-я Красноармейская улица',
		balloonContent: '2-я Красноармейская улица'
	},
	{
		latitude: 60.033185, 
		longitude: 30.428598,
		hintContent: 'Проспект Просвещения, 99',
		balloonContent: 'Проспект Просвещения, 99'
	},
	{
		latitude: 60.006012,
		longitude: 30.264206,
		hintContent: 'Проспект Испытателей, 30 ',
		balloonContent: 'Проспект Испытателей, 30 '
	},
	{
		latitude: 59.847037, 
		longitude: 30.446618,
		hintContent: 'проспект Девятого Января, 9к1',
		balloonContent: 'проспект Девятого Января, 9к1'
	}
]

if ($("#mapRegion").length) {



	ymaps.ready(init);

	var geoObjects = [];

	function init() {

		var map = new ymaps.Map ("mapRegion", {
		    center: [59.918077, 30.304899], 
		    zoom: 10,
		    controls: ['zoomControl'],
		    behaviors: ['drag']
		});

		for (var i = 0; i < placemarks.length; i++) {
			geoObjects[i] = new ymaps.Placemark([placemarks[i].latitude,placemarks[i].longitude], 
			{
				hintContent: placemarks[i].hintContent,
				balloonContent: placemarks[i].balloonContent,
			},
			{
				iconLayout: 'default#image',
				iconImageHref: 'img/map-icon.svg',
				iconImageSIze: [32,46],
				iconImageOffset: [-16,-46]
			});
		}

		var region = ymaps.geoQuery(ymaps.regions.load("RU", {
		    lang: "ru",
		    quality:3
		})).search('properties.hintContent = "Санкт-Петербург"').setOptions({
		    fillOpacity: '0.4',
		    fillColor: '#1ab7d8',
		    strokeColor: '#fa4d09'
		});


		var clusterer = new ymaps.Clusterer({

		});
		

		region.addToMap(map);
		map.geoObjects.add(clusterer);
		clusterer.add(geoObjects);
	}
}