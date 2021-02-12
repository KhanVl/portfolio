if ($('#contactMap').length) {


	var placemarks = [
		{
			latitude: 55.770811, 
			longitude: 37.647405,
			hintContent: 'Садовая-Черногрязская улица, 3Ас1',
			balloonContent: 'Садовая-Черногрязская улица, 3Ас1'
		}
	]

	ymaps.ready(init);

	var geoObjects = [];

	function init() {

		var map = new ymaps.Map ("contactMap", {
		    center: [55.770811, 37.647405], 
		    zoom: 18,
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
				iconImageHref: 'img/map-icon.png',
				iconImageSIze: [25,32],
				iconImageOffset: [-12,-16]
			}
			);
		}




		var clusterer = new ymaps.Clusterer({

		});
		

		map.geoObjects.add(clusterer);
		clusterer.add(geoObjects);
	}
}