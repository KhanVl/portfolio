if ($('#aboutMap').length) {
    ymaps.ready(init);
    var myMap,
        myPlacemark;

    function init() {
        myMap = new ymaps.Map("aboutMap", {
            center: [55.966966, 37.414891],
            zoom: 16.3,
            controls:[]
        });

        myPlacemark = new ymaps.Placemark([55.966966, 37.414891], {
            hintContent: 'ДЦ Шереметьевский',
            balloonContent: ''
        },
        {
            // iconLayout: 'default#image',
            // iconImageHref: 'img/balun.png',
            iconImageSize: [42, 59],
            iconImageOffset: [-10, -70]
        });

        myMap.geoObjects.add(myPlacemark);
    }
}