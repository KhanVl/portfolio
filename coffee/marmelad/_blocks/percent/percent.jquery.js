if($.exists($('#percentchart'))) {

	var chartData  = [];
	var chartColor = [];
	var chartTitle = [];

	$('.percent__block-item--right').find('.percent__block-elem').each(function(index, el) {
		var percent = Number($(el).data('percent'));
		var color   = $(el).data('color');
		var title   = $(el).data('title');

		$(el).find('.percent__block-elem-circle').css('background-color', color);
		chartData.push(percent);
		chartColor.push(color);
		chartTitle.push(title);
	});


	$($('.percent__block-item--left').find('.percent__block-elem').get().reverse()).each(function(index, el) {
		var percent = Number($(el).data('percent'));
		var color   = $(el).data('color');
		var title   = $(el).data('title');

		$(el).find('.percent__block-elem-circle').css('background-color', color);
		chartData.push(percent);
		chartColor.push(color);
		chartTitle.push(title);

	});

	var ctx = document.getElementById('percentchart').getContext('2d');

	var myChart = new Chart(ctx, {
	    type: 'doughnut',
	    data: {
	        datasets: [{
	            data: chartData,
	            backgroundColor: chartColor,
	            borderWidth: 0
	        }]
	    },
	    options: {
	    	tooltips: false,
	    	cutoutPercentage: 78
	    }
	});
}