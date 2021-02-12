if ($('.i-graph__sum').length) {

	var doughnutSumm = new Array();
	var doughnutSumm = [];
	var doughnutColor = new Array();
	var doughnutColor = [];


	$('.i-graph__sum').each(function(index, el) {
		doughnutSumm.push(Number($(this).html().replace(' ','')));
		doughnutColor.push($(this).data('color'));
	});

	new Chart(document.getElementById("chartjs-4"),{
		"type":"doughnut",
		"data":{

			"datasets":[
				{
					"data": doughnutSumm,
					"backgroundColor":doughnutColor
				}
			]
		}
	});

}	
	

