var beforeShowDay = function(events, date) {
	var res = {
		enabled: false
	};
	var eventsByDate = getEventsByDate(date, events);
	if (eventsByDate.length) {
		res.enabled = true;
		res.classes = 'event inner';
		res.tooltip = event.title;
	}
	return res;
};


var getEventsByDate = function(date, events) {
	var eventData = [];

	$.each(events, function(key, event) {
		var from = new Date(event.at);
		from.setHours(0, 0, 0, 0);
		if (from.getTime() === date.getTime()) {
			eventData.push(event);
		}
	});
	return eventData;
};

var onChangeDate = function(e, events, dp) {

	var eventData = getEventsByDate(e.date, events);
	var items = '';


	if (eventData.length) {
		var dateHuman = eventData[0].dateHuman;
		$.each(eventData, function(k, v) {

			var itemImage = '';

			if (v.image){
				itemImage = '<div style="background-image: url('+v.image+');" class="b-event__image"><img src="'+v.image+'" alt=""></div>';
			}
			items += '<div class="b-event__item">'+ itemImage +'<div class="b-event__date"><div class="b-event__num">'+dateHuman.split(' ')[0]+'</div><div class="b-event__month">'+dateHuman.split(' ')[1]+'</div><div class="b-event__year">'+e.date.getFullYear()+'</div></div><div class="b-event__info"><div class="b-event__title">'+v.title+'</div><div class="b-event__text">'+v.content+'</div><a href="'+v.url+'" class="b-event__link">Подробнее</a></div></div>';
		});
	}

	$('.b-event__items').html(items);

};


if ($('.b-event').length) {

	var eventUrl = $('.b-event').data('url');
	
	var loadData = function() {
		$.getJSON(eventUrl, function(events) {

			var dp = $('.dk-calendar');
			dp.find('.dk-calendar__holder').datepicker({
				todayBtn: false,
				language: 'ru',
				todayHighlight: false,
				beforeShowDay: function(date) {
					return beforeShowDay(events, date);
				}
			});
			dp.on('changeDate', function(e) {
				onChangeDate(e, events, dp);
			});
			dp.removeClass('dk-calendar_loading');
		});
	};

	loadData();

}