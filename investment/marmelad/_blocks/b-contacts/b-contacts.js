  if ($('#map_contact').length) {
    var init = function init() {
      myMap = new ymaps.Map("map_contact", {
        center: [55.7474937, 37.5390501],
        zoom: 16.3,
        controls: []
      });
      myPlacemark = new ymaps.Placemark([55.7474937, 37.5390501], {
        hintContent: 'Москва',
        balloonContent: ''
      });
      myMap.geoObjects.add(myPlacemark);
    };

    ymaps.ready(init);
    var myMap, myPlacemark;
  }