/* ^^^
 * Глобальные-вспомогательные функции
 * ========================================================================== */


/* ^^^
 * JQUERY Actions
 * ========================================================================== */
$(function() {

	'use strict';

	/**
	* определение существования элемента на странице
	*/
	$.exists = (selector) => $(selector).length > 0;

	$(window).on('scroll', function(event) {

		if ($('.b-result').length) {
			
			if ($(window).scrollTop() >= $('.b-result').offset().top - 200) {
				$('.tns-slide-active .b-result__block-percent').addClass('is-active');
				
			} else if ($(window).scrollTop() <= $('.b-result').offset().top - 400) {
				$('.b-result__block-percent').removeClass('is-active');

			}

		}
		

		if ($(window).scrollTop() > 0) {
			$('.app-header').addClass("is-fixed");
		} else {
			$('.app-header').removeClass("is-fixed");
		}

		if ($('.b-conversion').length) {
			
		    // animation 
		    if ($(window).scrollTop() >= $('.b-conversion').offset().top - 100) {
		      $('.b-conversion').addClass('is-visible');
		      
		    }

		}

	    if ($('.b-map').length) {
	    	
		    // animation 
		    if ($(window).scrollTop() >= $('.b-map').offset().top - 100) {
		      $('.b-map').addClass('is-visible');
		      
		    }    
				
	    }
	    
	}).trigger('scroll');

  
  $('.m-button, .m-close').on('click', function(event) {
  	event.preventDefault();
  	$('.app-header').toggleClass('is-opened');
  	
  });

	$(document).mouseup(function (e){ 
		var appHeader = $(".app-header"); 
		if (!appHeader.is(e.target) 
		    && appHeader.has(e.target).length === 0) { 
			appHeader.removeClass('is-opened'); 
		}
	});


	//=require ../_blocks/**/*.js
});
