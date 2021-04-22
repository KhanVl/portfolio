/**
 * Simple menu
 * @version 1.0.0-beta.1
 */
;(function($) {

  $.fn.simpleMenu = function(options) {

    var settings = $.extend(true, {
        timing : 300,
        topMargin : 0,
        menu   : {
            list    : 'ul',
            item    : 'li',
            trigger : 'a'
        },
        classes : {
            opened : 'opened',
            active : 'active',
            used   : 'used'
        },
        attrs : {
            opened : {
                key    : 'opened',
                true   : 'true',
                false  : 'false'
            }
        }
    }, options);

    var $this = this;
    var $trigers = $this.find(settings.menu.list).parent(settings.menu.item).find('> ' + settings.menu.trigger);

    $trigers.on('click', function(event) {

        event.preventDefault();

        var $list = $(this).parent(settings.menu.item).find('> ' + settings.menu.list);

        $list.css({
            display:'block',
        });

        if ($list.parent(settings.menu.item).hasClass(settings.classes.opened)) {

            $list.stop().animate({
                marginTop : -($list.outerHeight(true)-settings.topMargin)
            }, settings.timing, function() {
                $list
                    .attr(settings.attrs.opened.key, settings.attrs.opened.false)
                    .addClass(settings.classes.used)
                    .parent(settings.menu.item).removeClass(settings.classes.opened);
            });

        } else {

            if (!$list.hasClass(settings.classes.used)) {
                $list
                    .css({
                        marginTop : -($list.outerHeight(true)-settings.topMargin)
                    })
                    .addClass(settings.classes.used);
            }

            $list
                .parent(settings.menu.item).addClass('opening')
                .end()
                .stop().animate({
                    marginTop : (0 + settings.topMargin)
                }, settings.timing, function() {
                    $list
                        .attr(settings.attrs.opened.key, settings.attrs.opened.true)
                        .parent(settings.menu.item).removeClass('opening')
                            .end()
                        .addClass(settings.classes.used)
                        .parent(settings.menu.item).addClass(settings.classes.opened);
                });
        }

    });

  };

})(jQuery);

/**
 * Мобильное меню сайта
 */
var asideMenuBtn      = $('.app-header__menu');
var asideMenu         = $('.b-aside-menu');
var asideHead         = $('.b-aside-menu__header');
var asideFoot         = $('.b-aside-menu__footer');
var asideMenuContent  = $('.b-aside-menu__content');
var asideMenuScroller = $('.b-aside-menu__scroller-content');

function openAsideMenu() {
    asideMenu.addClass('js-animate js-opening');
}

function closeAsideMenu() {

    asideMenu.removeClass('js-animate');

    setTimeout(function() {
        asideMenu.removeClass('js-opening');
    }, 150);
}

var pxScroller = document.querySelector('.b-aside-menu__scroller');

function pxAsideHead(event) {
    asideHead.css({
        transform : 'translateY(' + event.target.scrollTop / 1.8 + 'px)'
    });
}




asideMenuBtn.on('pointerup', function(event) {
    event.preventDefault();
    openAsideMenu();
});

$('.b-aside-menu__close').on('pointerup', function(event) {
    event.preventDefault();
    closeAsideMenu();
});

$('.b-aside-menu__overlay').on('pointerup', function(event) {
    event.preventDefault();
    closeAsideMenu();
});


/**
 * Клонирование меню в мобильное
 */



if ($.exists('.app-header__list-menu')) {

    var newAsideNav = $('.app-header__list-menu').clone(true);

    newAsideNav.removeAttr('class')
        .addClass('aside-nav-list')
        .prependTo(asideMenuScroller);

}




if ($.exists('.app-header__bottom-menu > ul')) {

    var newAsideNav2 = $('.app-header__bottom-menu > ul').clone(true);

    newAsideNav2.removeAttr('class')
        .addClass('aside-nav-list')
        .prependTo(asideMenuScroller);

}

if ($.exists('.app-header__button')) {

    var newAsideNav = $('.app-header__button').clone(true);

    newAsideNav.removeAttr('class').addClass('b-aside__link').prependTo(asideFoot);

}

if ($.exists('.app-header__bottom-button')) {

    var newAsideNav = $('.app-header__bottom-button').clone(true);

    newAsideNav.removeAttr('class').addClass('b-aside__button').prependTo(asideFoot);

}


if ($.exists('.app-header__logo')) {

    var newAsideNav = $('.app-header__logo').clone(true);

    newAsideNav.removeAttr('class').addClass('b-aside__logo').prependTo(asideHead);

}

$.each(asideMenuScroller.find('li'), function(index, element) {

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
