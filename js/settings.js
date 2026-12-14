$(document).ready(function () {
    "use strict";
    try {
        /* ==========================================================================
         #Text Rotator
         ========================================================================== */
        $('#rotate').rotaterator({fadeSpeed: 800, pauseSpeed: 800});

        /* ==========================================================================
         #Orientation change event
         ========================================================================== */
        $(window).on('orientationchange', function (event) {
            window.location.href = window.location.href;
        });

        $(document).on('keydown', function (event) {
            var target = event.target;
            if (!target || /input|textarea|select/i.test(target.tagName) || target.isContentEditable) {
                return;
            }

            var viewportStep = Math.max(window.innerHeight * 0.85, 320);

            switch (event.key) {
            case 'PageDown':
                window.scrollBy(0, viewportStep);
                event.preventDefault();
                break;
            case 'PageUp':
                window.scrollBy(0, -viewportStep);
                event.preventDefault();
                break;
            case 'End':
                window.scrollTo(0, document.documentElement.scrollHeight);
                event.preventDefault();
                break;
            case 'Home':
                window.scrollTo(0, 0);
                event.preventDefault();
                break;
            }
        });

    } catch (ex) {
    }
});

/* ==========================================================================
 #Mobile Menu
 ========================================================================== */

var $menu = $('#menu1'),
    $menulink = $('.menu-link'),
    $chapterLinks = $('#menu1 a span[id^="link_"]');

function applyHeroLayout() {
    var $hero = $('.hero-v2');
    var $heroContent = $('.hero-v2__content');
    var $heroMedia = $('.hero-v2__media');
    var isCompact = window.matchMedia('(max-width: 769px)').matches;

    if (!$hero.length) {
        return;
    }

    if (isCompact) {
        $hero.css({
            display: 'flex',
            flexDirection: 'column-reverse',
            gap: '18px',
            alignItems: 'stretch',
            padding: '30px 20px 44px'
        });
        $heroContent.css({
            width: '100%',
            maxWidth: 'none'
        });
        $heroMedia.css({
            width: '100%',
            maxWidth: 'none',
            alignSelf: 'stretch'
        });
        return;
    }

    $hero.css({
        display: '',
        flexDirection: '',
        gap: '',
        alignItems: '',
        padding: ''
    });
    $heroContent.css({
        width: '',
        maxWidth: ''
    });
    $heroMedia.css({
        width: '',
        maxWidth: '',
        alignSelf: ''
    });
}

function setActiveLink(chapter) {
    var activeChapter = chapter || 'introduction';

    $chapterLinks.removeClass('active');
    $('#link_' + activeChapter).addClass('active');
}

function getVisibleChapter() {
    var isVertical = ( $(document).height() - $(window).height() > 0 ),
        activeChapter = 'introduction';

    if (isVertical) {
        var triggerPoint = $(window).scrollTop() + ($(window).height() * 0.35);

        $('article.content[id^="chapter"]').not('.noscroll').each(function () {
            var $article = $(this);

            if ($article.offset().top <= triggerPoint) {
                var chapter = this.id.replace('chapter', '');
                if ($('#link_' + chapter).length) {
                    activeChapter = chapter;
                }
            }
        });
    } else {
        var $scroller = $('div.content-scroller'),
            triggerLeft = $scroller.scrollLeft() + ($(window).width() * 0.35);

        $('article.content[id^="chapter"]').not('.noscroll').each(function () {
            var $article = $(this);

            if ($article.position().left <= triggerLeft) {
                var chapter = this.id.replace('chapter', '');
                if ($('#link_' + chapter).length) {
                    activeChapter = chapter;
                }
            }
        });
    }

    return activeChapter;
}

function syncActiveLink() {
    setActiveLink(getVisibleChapter());
}

$menulink.click(function () {
    $menulink.toggleClass('active');
    $menu.toggleClass('active');
    return false;
});

$('nav#menu1 a').click(function () {
    $('#menu1').removeClass('active');

    var href = $(this).attr('href');
    if (href && href.indexOf('#chapter') !== -1) {
        setActiveLink(href.substring(8));
    }
});

$(window).on('scroll resize', syncActiveLink);
$('div.content-scroller').on('scroll', syncActiveLink);
$(window).on('resize', applyHeroLayout);

setInterval(syncActiveLink, 250);

applyHeroLayout();
syncActiveLink();



/* ==========================================================================
 #iPad,iPhone,iPod Keyboard issue with position fixed
 ========================================================================== */
var iPad = navigator.userAgent.toLowerCase().indexOf("ipad");
var iPhone = navigator.userAgent.toLowerCase().indexOf("iphone");
var iPod = navigator.userAgent.toLowerCase().indexOf("ipod");
if (iPad > -1 || iPhone > -1 || iPod > -1)
{
    window.onscroll = function () {
        $('.totop-link').css('position', 'absolute');
        $('.totop-link').css('top', (window.pageYOffset + window.innerHeight - 39) + 'px');
    };
}



