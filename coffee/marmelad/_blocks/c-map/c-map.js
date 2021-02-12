if ($('#map_contact').length) {
    ymaps.ready(init);
    var myMap,
        myPlacemark;

    function init() {
        myMap = new ymaps.Map("map_contact", {
            center: [55.7488088, 37.5372826],
            zoom: 16.3,
            controls:[]
        });

        myPlacemark = new ymaps.Placemark([55.7488088, 37.5372826], {
            hintContent: 'Москва',
            balloonContent: ''
        },
        {
            iconLayout: 'default#image',
            iconImageHref: 'img/balun.png',
            iconImageSize: [42, 59],
            iconImageOffset: [-10, -70]
        });

        myMap.geoObjects.add(myPlacemark);
    }
}