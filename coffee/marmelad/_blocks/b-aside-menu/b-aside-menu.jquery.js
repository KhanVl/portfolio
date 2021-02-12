;(function() {

    $.preventScrolling = function(selector, options) {

        // запрещаем прокрутку страницы при прокрутке элемента
        var defaults = {

            classes : {
                scrolled : 'is-scrolled',
                onTop    : 'is-onTop',
                onBottom : 'is-onBottom',
            },
            onTop    : function() {},
            onBottom : function() {}
        };

        var options = $.extend({}, defaults, options);

        var scroller = $(selector);

        scroller.on('scroll', function() {

            if (scroller.scrollTop() == 0) {
                scroller
                    .addClass(options.classes.onTop)
                    .removeClass(options.classes.onBottom);
            }

            if (scroller.scrollTop() == (scroller[0].scrollHeight - scroller.height())) {
                scroller
                    .removeClass(options.classes.onTop)
                    .addClass(options.classes.onBottom);
            }
        });

        if (scroller[0].scrollHeight > scroller.height()) {
            scroller.addClass('with-scroll');
        } else {
            scroller.removeClass('with-scroll');
        }

        $(window).on('resize', function() {

            if (scroller[0].scrollHeight > scroller.height()) {
                scroller.addClass('with-scroll');
            } else {
                scroller.removeClass('with-scroll');
            }
        });

        scroller.off('mousewheel DOMMouseScroll').on('mousewheel DOMMouseScroll', function(e) {

            var scrollTo = null;

            if (e.type == 'mousewheel') {
                scrollTo = (e.originalEvent.wheelDelta * -1);
            } else if (e.type == 'DOMMouseScroll') {
                scrollTo = 40 * e.originalEvent.detail;
            }

            if (scrollTo && scroller[0].scrollHeight > scroller.height()) {
                e.stopPropagation();
                e.preventDefault();
                $(this).scrollTop(scrollTo + $(this).scrollTop());
            }
        });
    };

})();

/**
 * Мобильное меню сайта
 */
var asideMenuBtn      = $('.app-header__menu-button');
var asideMenu         = $('.b-aside-menu');
var asideHead         = $('.b-aside-menu__head');
var asideMenuContent  = $('.b-aside-menu__content');
var asideMenuScroller = $('.b-aside-menu__scroller-content');
var asideMenuFoot     = $('.b-aside-menu__foot');


function openAsideMenu() {
    asideMenuBtn.addClass('js-opening');
    asideMenu.css('padding-right', getScrollbarWidth() + 'px').addClass('js-animate js-opening');
    $('body').addClass('menu-fixed').css('padding-right', getScrollbarWidth() + 'px');
    $('.app-header').css('padding-right', getScrollbarWidth() + 'px');
}

function closeAsideMenu() {

    asideMenu.removeClass('js-opening');
    asideMenuBtn.removeClass('js-opening');
    $('body').removeClass('menu-fixed').css('padding-right', 0);
    $('.app-header').css('padding-right', 0);
    asideMenu.css('padding-right', 0).removeClass('js-animate');

}


asideMenuBtn.on('pointerup', function(event) {
    event.preventDefault();
    if($(this).hasClass('js-opening')) {
        closeAsideMenu();
    } else {
        openAsideMenu();
    }
});

/**
 * запрещаем прокрутку страницы при прокрутке бокового-мобильного
 */
$.preventScrolling($('.b-aside-menu__scroller'));


/**
 * Клонирование верхнего-левого меню в боковое-мобильное
 */
if ($.exists('.app-header__menu')) {

    var newTopNav = $('.app-header__menu').clone();

    newTopNav
        .removeClass('app-header__menu')
        .addClass('aside-nav-list aside-nav-list__app-header-menu')
        .appendTo(asideMenuScroller);


}