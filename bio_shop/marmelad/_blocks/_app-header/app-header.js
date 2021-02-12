 $(document).on('scroll', function () {
 	if ($(document).scrollTop() > 1) {
      $('.app-header__fixBlock').addClass('isScroll');
    } else if ($(document).scrollTop() == 0) {
      $('.app-header__fixBlock').removeClass('isScroll');
    }
 }).trigger('scroll');


  /**
     * Мобильное меню сайта
     */
    var asideMenuBtn      = $('.b-aside-menu-btn');
    var asideMenu         = $('.b-aside-menu');
    var asideHead         = $('.b-aside-menu__head');
    var asideMenuContent  = $('.b-aside-menu__content');
    var asideMenuScroller = $('.b-aside-menu__scroller-content');
    var asideMenuFoot     = $('.b-aside-menu__foot');
    
    
    function openAsideMenu() {
    	console.log('ASDASD');
        asideMenu.addClass('js-animate js-opening');
    }
    
    function closeAsideMenu() {
    
        asideMenu.removeClass('js-animate');
    
        setTimeout(function() {
            asideMenu.removeClass('js-opening');
        }, 150);
    }
    
    var pxScroller = document.querySelector('.b-aside-menu__scroller');
    
 

    asideMenuBtn.on('click', function(event) {
        event.preventDefault();
        openAsideMenu();
    });
    
    $('.b-aside-menu__close').on('click', function(event) {
        event.preventDefault();
        closeAsideMenu();
    });
    
    $('.b-aside-menu__overlay').on('click', function(event) {
        event.preventDefault();
        closeAsideMenu();
    });
    

    /**
     * Клонирование меню в мобильное
     */

   
    if ($.exists('.mainMenuUl')) {
    
        var newAsideNav = $('.mainMenuUl').clone(true);
    
        newAsideNav.removeClass('mainMenuUl contaner menu-default')
            .addClass('aside-nav-list aside-nav-list_mainMenuUl')
            .prependTo(asideMenuScroller);
    
    }
    
    $.each($('.aside-nav-list').find('li'), function(index, element) {
    
        if ($(element).find('ul').length) {
    
            var triggerIcon = ['<div class="svg-icon svg-icon--angle-down">',
                    '<svg class="svg-icon__link" fill="#000000" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">',
                        '<path d="M7 10l5 5 5-5z"/> <path d="M0 0h24v24H0z" fill="none"/>',
                    '</svg>',
                '</div>'].join('');
    
            var subMenuTrigger = $('<div class="sub-menu-trigger">' + triggerIcon + '</div>');
    
            $(element)
                .addClass('is-has-child')
                .append(subMenuTrigger);
        }
    });
    
    if ($.exists('.aside-nav-list')) {
    
        $('.aside-nav-list').simpleMenu({
            timing : 500,
            menu : {
                trigger : '.sub-menu-trigger'
            }
        });
    }
    