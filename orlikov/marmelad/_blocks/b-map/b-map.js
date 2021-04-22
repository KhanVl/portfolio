// Группы объектов

var groups = [

        {
            name: "<span>Ателье Орликов</span>",
            style: "islands#blueStretchyIcon",
            items: [
            {
                center: [55.771058,37.648667],
                name: "<span>Орликов переулок, д.6</span>",
                address: "Орликов переулок, д.6",
                time: "с 9-00 до 23-00",
                phone: "+7 (495) 021-11-12",
                phonen: "+74950211112",
		        		detail: "/contacts/orlikov/",
            },
            {
                center: [55.801821,37.524255],
                name: "<span>Ленинградский проспект, д.59</span>",
                address: "Ленинградский проспект, д.59",
                time: "с 10-00 до 22-00",
                phone: "+7 (495) 648-4545",
                phonen: "+74956484545",
				detail: "/contacts/leningradsky/",
            },
            {
               center: [55.773167,37.590139],
               name: "<span>ул. 1-ая Тверская-Ямская, д. 13</span>",
               address: "1-ая Тверская-Ямская, д. 13",
               time: "с 10-00 до 22-00",
               phone: "+7 (495) 021-11-12",
               phonen: "+74950211112",
			   detail: "/contacts/tverskaya/",
           },

           {
               center: [55.728879,37.623929],
               name: "<span>ул. Большая Серпуховская, д. 6/5</span>",
               address: "ул. Большая Серпуховская, д. 6/5",
               time: "с 10-00 до 22-00",
               phone: "+7 (495) 021-11-12",
               phonen: "+74950211112",
			   detail: "/contacts/serpukhovka/",
           },

           {
               center: [55.724777,37.605996],
               name: "<span>Ленинский проспект, д.7</span>",
               address: "Ленинский проспект, д.7",
               time: "с 10-00 до 22-00",
               phone: "+7 (495) 021-11-12",
               phonen: "+74950211112",
			   detail: "/contacts/leninsky7/",
           },

           {
               center: [55.788667,37.679278],
               name: "<span>Русаковская ул., д.31</span>",
               address: "Русаковская ул. д.31",
               time: "с 10-00 до 22-00",
               phone: "+7 (495) 021-11-12",
               phonen: "+74950211112",
			   detail: "/contacts/sokolniki/",
           },

            {
               center: [55.740972,37.538889],
               name: "<span>Кутузовский пр-т, д.35</span>",
               address: "Кутузовский пр-т, д.35",
               time: "с 10-00 до 22-00",
               phone: "+7 (495) 021-11-12",
               phonen: "+74950211112",
			   detail: "/contacts/kutuzovsky/",
           }
    ]},

];





ymaps.ready(init);

function init() {
    // Создание экземпляра карты.
    var myMap = new ymaps.Map('map', {
            center: [55.770704, 37.648421],
            zoom: 11
        }, {
            searchControlProvider: 'yandex#search'
        }),

            HintLayout = ymaps.templateLayoutFactory.createClass( '<div class="contacts__marker"><div class="contacts__marker_item"><div class="contacts__marker_icon"></div><p class="contacts__marker_text">{{ properties.address }}</p></div><div class="contacts__marker_item"><div class="contacts__marker_icon"></div><p class="contacts__marker_text">{{ properties.time }}</p></div><a href="tel:{{ properties.phonen }}" class="contacts__marker_item"> <div class="contacts__marker_icon"></div><p class="contacts__marker_text">{{ properties.phone }}</p></a></div>', {
                // Определяем метод getShape, который
                // будет возвращать размеры макета хинта.
                // Это необходимо для того, чтобы хинт автоматически
                // сдвигал позицию при выходе за пределы карты.
                getShape: function () {
                    var el = this.getElement(),
                        result = null;
                    if (el) {
                        var firstChild = el.firstChild;
                        result = new ymaps.shape.Rectangle(
                            new ymaps.geometry.pixel.Rectangle([
                                [0, 0],
                                [firstChild.offsetWidth, firstChild.offsetHeight]
                            ])
                        );
                    }
                    return result;
                }
            }
        );

        var balloonLayout = ymaps.templateLayoutFactory.createClass(
                '<div class="b-marker">'
                +'<div class="b-marker__item">'
                +'<div class="svg-icon svg-icon--location" aria-hidden="true"><svg class="svg-icon__link"><use xlink:href="#location"></use></svg></div>'
                +'{{ properties.address }}'
                +'</div>'
                +'<div class="b-marker__item">'
                +'<div class="svg-icon svg-icon--clock" aria-hidden="true"><svg class="svg-icon__link"><use xlink:href="#clock"></use></svg></div>'
                +'{{ properties.time }}'
                +'</div>'
                +'<div class="b-marker__item">'
                +'<div class="svg-icon svg-icon--phone" aria-hidden="true"><svg class="svg-icon__link"><use xlink:href="#phone"></use></svg></div>'
                +'<a href="tel:{{ properties.phonen }}">{{ properties.phone }}</a>'
                +'</div>'
                +'<a href="{{ properties.detail }}" class="btn">'
                +'Как добраться'
                +'</a>'
                +'</div>'
            , {

                build: function () {
                    this.constructor.superclass.build.call(this);
                    this._$element = $('.contacts__marker', this.getParentElement());
                    this._$element.find('.close')
                    .on('click', $.proxy(this.onCloseClick, this));
                },
                onCloseClick: function (e) {
                    e.preventDefault();
                    this.events.fire('userclose');
                },
                getShape: function () {
                    var el = this.getElement(),
                        result = null;
                    if (el) {
                        var firstChild = el.firstChild;
                        result = new ymaps.shape.Rectangle(
                            new ymaps.geometry.pixel.Rectangle([
                                [0, 0],
                                [firstChild.offsetWidth, firstChild.offsetHeight]
                            ])
                        );
                    }
                    return result;
                }
            }
        ),
        // Контейнер для меню.
        menu = $('<ul/>');
    groups[0].items[5].name = groups[0].items[5].name + '(с 10:00 до 22:00)';
    groups[0].items[3].name = groups[0].items[3].name + '(с 10:00 до 22:00)';
    groups[0].items[2].name = groups[0].items[2].name + '(с 10:00 до 22:00)';
    groups[0].items[4].name = groups[0].items[4].name + '(с 10:00 до 22:00)';
    groups[0].items[6].name = groups[0].items[6].name + '(с 10:00 до 22:00)';
    groups[0].items[1].name = groups[0].items[1].name + '(с 10:00 до 22:00)';
    groups[0].items[0].name = groups[0].items[0].name + '(с 9:00 до 23:00)';

    //groups[0].items[7].name = groups[0].items[7].name + ' (с 10:00 до 22:00)';

    for (var i = 0, l = groups.length; i < l; i++) {
        createMenuGroup(groups[i]);
    }
    function createMenuGroup (group) {
        // Пункт меню.
        var menuItem = $('<li></li>'),
        // Коллекция для геообъектов группы.
            collection = new ymaps.GeoObjectCollection(null, { preset: group.style }),
        // Контейнер для подменю.
            submenu = $('<ul/>');

        // Добавляем коллекцию на карту.
        myMap.geoObjects.add(collection);

        // Добавляем подменю.
        menuItem
            .append(submenu)
            // Добавляем пункт в меню.
            .appendTo(menu);
        for (var j = 0, m = group.items.length; j < m; j++) {
            createSubMenu(group.items[j], collection, submenu);
        }
    }

    if (window.matchMedia("(max-width: 992px)").matches) {
                    myMap.setCenter([55.770704, 37.648421])
                };

                if (window.matchMedia("(max-width: 768px)").matches) {
                    myMap.setCenter([55.770704, 37.648421])
                };

                if (window.matchMedia("(max-width: 620px)").matches) {
                    myMap.setCenter([55.76, 37.62])
                };


    function createSubMenu (item, collection, submenu) {

        // Пункт подменю.
        var submenuItem = $('<li><a href="#"><div class="svg-icon svg-icon--location" aria-hidden="true"><svg class="svg-icon__link"><use xlink:href="#location"></use></svg></div>' + item.name + '</a></li>'),
        // Создаем метку.
        placemark = new ymaps.Placemark(item.center, { balloonContent: item.name,
        address: item.address,
        time: item.time,
        phone: item.phone,
        phonen: item.phonen,
        detail: item.detail,}, {
        balloonLayout: balloonLayout,
        balloonPanelMaxMapArea: 0,
        // hintLayout: HintLayout,
        hideIconOnBalloonOpen: false,
       iconLayout: 'default#imageWithContent',
       iconImageHref: 'img/marker.png',
       iconImageSize: [60, 60],
       iconImageOffset: [-30, -30]
    });

        // Добавляем метку в коллекцию.
        collection.add(placemark);
        // Добавляем пункт в подменю.
        submenuItem
            .appendTo(submenu)
            // При клике по пункту подменю открываем/закрываем баллун у метки.
            .find('a')
            .bind('click', function () {
                if (!placemark.hint.isOpen()) {
                    placemark.balloon.open();
                } else {
                    placemark.balloon.close();
                }
                return false;
            });
    }
    if ($('.b-map__location').length) {
      // Добавляем меню в тэг BODY.
      menu.appendTo($('.b-map__location'));
      // Выставляем масштаб карты чтобы были видны все группы.
      myMap.setBounds(myMap.geoObjects.getBounds());
      if (window.matchMedia("(max-width: 992px)").matches) {
       myMap.behaviors.disable(['drag']);
      };
      
    }
}
