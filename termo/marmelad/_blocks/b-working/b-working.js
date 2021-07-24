if ($('#map_contact').length || $('#contactMap').length) {

    // ymaps.ready(init);
    var myMap, myPlacemark, myMap2, myPlacemark2;

    function init() {
        // if ($('#map_contact').length) {

        //     myMap = new ymaps.Map("map_contact", {
        //         center: [55.725285, 37.760132],
        //         zoom: 13,
        //         controls:[]
        //     });

        //     myPlacemark = new ymaps.Placemark([55.725285, 37.760132], {
        //         hintContent: 'ТЕРМОТЕХНИКА',
        //         balloonContent: ''
        //     },
        //     {
        //         iconLayout: 'default#image',
        //         iconImageHref: 'img/balun.svg',
        //         iconImageSize: [42, 49],
        //         iconImageOffset: [-21, -25]
        //     });

        //     myMap.geoObjects.add(myPlacemark);

        // }

        if ($('#contactMap').length) {
            myMap2 = new ymaps.Map("contactMap", {
                center: [55.725285, 37.760132],
                zoom: 13,
                controls:[]
            });

            myPlacemark2 = new ymaps.Placemark([55.725285, 37.760132], {
                hintContent: 'ТЕРМОТЕХНИКА',
                balloonContent: ''
            },
            {
                iconLayout: 'default#image',
                iconImageHref: 'img/balun.svg',
                iconImageSize: [42, 49],
                iconImageOffset: [-21, -25]
            });

            myMap2.geoObjects.add(myPlacemark2);
        }


        var collection, placemark;

        var myMap = new ymaps.Map("map_contact", {
            center: [55.755814 , 37.617635],
            zoom: 11
        }, {
            searchControlProvider: "yandex#search"
        });
        //Расположим метку на карте(если это требуется)
        var object_service = [{
            name: "ТЕРМОТЕХНИКА",
            center: [55.725285 , 37.617635]
        }];
        collection = new ymaps.GeoObjectCollection(null, {
            preset: "islands#greenIcon"
        });
        myMap.geoObjects.add(collection);
        for (var i = 0, l = object_service.length; i < l; i++) {
            createPlacemark(object_service[i], collection);
        }

        function createPlacemark(item, collection) {
            placemark = new ymaps.Placemark(item.center, {
                balloonContent: item.name
            },
            {
                iconLayout: 'default#image',
                iconImageHref: 'img/balun.svg',
                iconImageSize: [42, 49],
                iconImageOffset: [-21, -25]
            });
            collection.add(placemark);
        }
        //Запросим у openstreetmap полигон, для от рисовки на карте
        var url = "http://nominatim.openstreetmap.org/search";
        $.getJSON(url, {
            q: "Москва, Россия",
            format: "json",
            polygon_geojson: 1
        }).then(function(data) {
            console.log(data);
            $.each(data, function(ix, place) {
                if ("relation" == place.osm_type && "place" == place.class) {
                    if (place.geojson.type == "MultiPolygon") { //Если openstreetmap прислал множество полигонов
                        place.geojson.coordinates.forEach(function(item, i) {
                            myMap.geoObjects.add(new ymaps.Polygon(item));
                        });
                    } else { //Если openstreetmap один полигон
                        var p = new ymaps.Polygon(place.geojson.coordinates);
                        myMap.geoObjects.add(p);
                    }
                }
            });
            //отцентруем полигоны и метки чтобы они все помещались на видимую часть карты
            myMap.setBounds(myMap.geoObjects.getBounds(), {
                checkZoomRange: true
            });
        }, function(err) {
            console.log(err);
        });
    }



    
   


    ymaps.ready(init);

}