$(".b-form__phone").mask("+7(999) 999-99-99");



  if ($('#map_contact').length) {
    var init = function init() {
      myMap = new ymaps.Map("map_contact", {
        center: [55.7488088, 37.5372826],
        zoom: 16.3,
        controls: []
      });
      myPlacemark = new ymaps.Placemark([55.7488088, 37.5372826], {
        hintContent: 'Москва',
        balloonContent: ''
      });
      myMap.geoObjects.add(myPlacemark);
    };

    ymaps.ready(init);
    var myMap, myPlacemark;
  }

