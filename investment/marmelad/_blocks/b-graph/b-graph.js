  if ($('.b-graph__datasets').length) {
    
    var datasets = new Array();
    var datasets = [];

    $('.b-graph__datasets').each(function(index, el) {
      var item = $(this);
      var dataItem = {data: item.data('summ').split(','),label: item.data('label'),lineTension: 0,borderColor: item.data('color'),fill: false,};
      datasets.push(dataItem);
      
    });

    console.log(datasets);

          
    Chart.defaults.global.defaultFontColor = '#999999';

    new Chart(document.getElementById("graph"), {
      type: 'line',
      data: {
        
        labels: ['', '', '', '', '', '', '', '', '', '', '', '','', '', '', '', '', '', '', '', '', '', '', ''],
        datasets: datasets,
      },
      options: {
        responsive: true,
        legend: {
          display: false,
          labels:{
            display: false
          }
        },
        scales: {
          xAxes: [{
            gridLines: {
              color: 'rgba(255,255,255,0)',
              lineWidth: 1,
            }
          }],
          yAxes: [{
            gridLines: {
              color: '#EFEFEF',
              lineWidth: 1,
              zeroLineColor: '#EFEFEF'
            },
            ticks: {
              userCallback: function(tick) {
                if (tick >= 1000000) {
                  
                  tick = tick / 1000000;
                  return tick.toString() + ' млн'
                  
                } else {
                  tick = numberWithSpaces(tick)
                  return tick.toString();

                }
              }
            },
          }]
        },
          elements: { 
            point: { 
              radius: 0,
            } 
          } 
        
      }
    });
  }