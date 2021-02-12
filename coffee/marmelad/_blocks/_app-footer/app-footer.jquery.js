(function() {
    if(!$('#footermap').length) {
        return;
    }
    ymaps.ready(init);
    var myMap,
        myPlacemark;

    function init() {
        myMap = new ymaps.Map("footermap", {
            center: [55.749813, 37.537878],
            zoom: 17,
            controls:[]
        });

        myPlacemark = new ymaps.Placemark([55.749813, 37.537878], {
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
})();