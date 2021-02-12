function documentAddClassOverflowHidden() {
	if (/iPod|iPad|iPhone/i.test(navigator.userAgent)) {
		$('body').addClass('overflow-hidden');
	} else {
		$('body').removeClass('overflow-hidden');
		$(document.documentElement).addClass('overflow-hidden');
	}
}

function documentRemoveClassOverflowHidden() {
	$('body').removeClass('overflow-hidden');
	$(document.documentElement).removeClass('overflow-hidden');
}

var headerResizeFlag = 1,
	tabletWidth = parseFloat(getComputedStyle(document.body).getPropertyValue('--display-tablet'));

$('.app-header__menu ul.first').clone().appendTo('.mobile-panel__menu')
$('.app-header__menu ul.second > li > ul > li > ul > li > ul > li').clone().appendTo('.mobile-panel__menu').wrapAll('<ul class="second">')
$('.app-header__phone').clone().appendTo('.mobile-panel__content')
$('.mobile-panel__menu li').each(function(){
	if($(this).children('ul').length) {
		$(this).addClass('has-child').find('>a').append('<span class="tgl"></span>')
	}
});

$('a .tgl').on('click', function(event){
	event.preventDefault()
	$(this).closest('li').toggleClass('opened')
});


$('.app-header__menu li').on({
	mouseover: function() {
    	$(this).addClass( "active" );
  	}, mouseleave: function() {
    	$(this).removeClass( "active" );
  	}
});

$('.app-header__row-container').css({
	'max-height': $(window).height() - $('.app-header__container').height()
});

$('.app-header__menu .close').on('click', function(){
	$(this).closest('.app-header__menu').find('.active').removeClass('active')
});

$('.app-header__row-icon').on('click tap', function(event){
	if($(window).width() > 1020){
		event.preventDefault();
	} else {
		if(!$(this).closest('.app-header__row').hasClass('active')) {
			$('.app-header__row').removeClass('active')
			$(this).closest('.app-header__row').addClass('active')
		} else {
			$(this).closest('.app-header__row').removeClass('active')		
		}
		if($(this).closest('.app-header__row').hasClass('search-container')) {
			$('.search').find('input').focus()	
		}
	}
});

$('.app-header__row-container .link').on('click', function(event){
	event.preventDefault();
	$('.app-header__row-container-item').removeClass('hide')
	$(this).closest('.app-header__row-container-item').addClass('hide')
});

$('.sity .close').on('click', function(){
	$(this).closest('.app-header__row').removeClass('active')
	$(this).closest('.app-header__row').find('.app-header__row-container').removeClass('hide')
	$('.app-header__row-container.sity-container').addClass('hide')
});

$('.sity .change').on('click', function(){
	$(this).closest('.app-header__row-container').addClass('hide')
	$('.app-header__row-container.sity-container').removeClass('hide')
});

$('.app-header__burger').on('click tap', function(){
	$('.mobile-panel').addClass('opened')
	$('.app__overlay').addClass('opened')
	documentAddClassOverflowHidden();
});

$('.form__title').on('click', function(){
	$(this).parent().toggleClass('opened')
});

$(document).on('click tap', function(event){
  if ($(event.target).closest('.app-header__burger, .mobile-panel__content, .app-header__row, .feedback').length) return;
  $('.app-header__row').removeClass('active') 	    	
  $('.mobile-panel').removeClass('opened')
  $('.app__overlay').removeClass('opened')
	documentRemoveClassOverflowHidden();
});
