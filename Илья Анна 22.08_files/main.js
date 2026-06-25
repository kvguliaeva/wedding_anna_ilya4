// Модальное окно
$('.open-modal').click(function() {
    $('.sm-questionnaire').addClass('sm-open')
    $('body').addClass('lock')
    $('html.animating [data-jsscroll]:not([data-jsscroll_nomob])').css('opacity','1')
})

$('.sm-quest-modal-close').click(function() {
    $('.sm-quest-modal').removeClass('sm-open')
    $('body').removeClass('lock')
})

const wishSliderParams = {
    slidesToShow: 1,
    infinite: true,
    adaptiveHeight: false,
    nextArrow: $('#wishes-navigation .sm-arrow-next'),
    prevArrow: $('#wishes-navigation .sm-arrow-prev'),
}

function onResize(){
    //
    // $('.sm-dress-code__slider1').slick({
    //     slidesToShow: 1,
    //     infinite: true,
    //     adaptiveHeight: true,
    //     nextArrow: $('.sm-dress-code__slider1').parents('.sm-dress-code__box-gallery__item').find('.sm-arrow-next'),
    //     prevArrow: $('.sm-dress-code__slider1').parents('.sm-dress-code__box-gallery__item').find('.sm-arrow-prev'),
    // });
    //
    // $('.sm-dress-code__slider2').slick({
    //     slidesToShow: 1,
    //     infinite: true,
    //     adaptiveHeight: true,
    //     nextArrow: $('.sm-dress-code__slider2').parents('.sm-dress-code__box-gallery__item').find('.sm-arrow-next'),
    //     prevArrow: $('.sm-dress-code__slider2').parents('.sm-dress-code__box-gallery__item').find('.sm-arrow-prev'),
    // });

    if($('body').width() < 500) {
        $('.dress__gallery').each(function () {

            const $slider = $(this);
            const $next = $(this).parent().find('.button-next');
            const $prev = $(this).parent().find('.button-prev');

            $slider.slick({
                slidesToShow: 2,
                infinite: false,
                adaptiveHeight: true,

                nextArrow: $next,
                prevArrow: $prev,
            });

        });
    }else{

        $('.dress__gallery').each(function () {
            if ($(this).hasClass('slick-initialized')) {
                $(this).slick('unslick');
            }
        });
    }

}




$(window).on('resize', function() {
    onResize();
});
function startAll() {
    startAllScripts();
    onResize();
}
const forms = document.querySelectorAll('.contact-form');
const thankYouMessage = document.getElementById('thankYouMessage');
const body = document.body;

// Обрабатываем каждую форму
forms.forEach(form => {

    form.addEventListener('submit', function(event) {
        event.preventDefault(); // предотвращаем отправку формы по умолчанию
        thankYouMessage.classList.add('sm-open'); // показываем сообщение
        body.classList.add('sm-hidde'); // добавляем класс sm-hidde к body
        form.reset(); // очищаем форму
    });
});
// Закрываем модальное сообщение
$(".sm-modal-close").on('click', function() {
    $(this).closest('.sm-modal.sm-open').removeClass('sm-open');
    $('body').removeClass('lock');
})

$(window).on('load', function() {
    setTimeout(function(){
        console.log('len: '+$('.sm-dress-code__colors .sm_colors div').length);
        $('.sm_colors div').each(function (color) {
            if($(this).css('background')==$('.sm-dress-code').css('background')){
                $(this).css('border','solid 1px #262222');
            }
        });

    },700);



    // sm-about__pager-text
});


function checkVisibilityEr(element, callback, offset = 0) {

    const rect = element.getBoundingClientRect();
    const isVisible = (     rect.top <= (window.innerHeight + offset) &&         rect.bottom >= (0 - offset))
    if (isVisible) callback();
}

var isThrottleder = false;
$(function(){
    setTimeout(function(){
        var checkIntro = setInterval(function(){
            if(!$(body).hasClass('opener-active')) {
                handleScroller()
                clearInterval(checkIntro);
            }
        }, 500)
    },2000);
})
window.addEventListener('scroll',  () => {if (!isThrottleder) {
    handleScroller();
    isThrottleder = true;
    setTimeout(() => { isThrottleder = false; }, 100);
}})
// window.addEventListener('load',  () => {if (!isThrottleder) {
//     handleScroller();
//     isThrottleder = true;
//     setTimeout(() => { isThrottleder = false; }, 100);
// }})
window.addEventListener('resize', () => { if (!isThrottleder) {
    handleScroller();
    isThrottleder = true;
    setTimeout(() => { isThrottleder = false; }, 100);
}})
function handleScroller() {
    if(!$(body).hasClass('opener-active')) {
        document.querySelectorAll('.item-animation').forEach(el => {
            checkVisibilityEr(el, () => {
                el.classList.add('item-active');
            });
        });
    }
}


function handleAnimationTemplateElements(){
    if (document.readyState !== 'complete') return;

    $('.sm-js-animation').each(function() {
        const maxWidth = 434;
        const minWidth = 190;

        const scrollTop = $(window).scrollTop();

        // Если пользователь в самом верху страницы
        if (scrollTop <= 100) {
            $('.sm-js-animation').each(function () {
                $(this).css('--decor-width', maxWidth + 'px');
            });
            return;
        }

        // Иначе — обычная логика
        $('.sm-js-animation').each(function () {
            var $el = $(this);

            var windowHeight = $(window).height();
            var elTop = $el.offset().top;
            var elHeight = $el.outerHeight();

            var animationOffset = 50;
            var start = elTop - windowHeight + animationOffset;
            var end = elTop + elHeight / 2 - windowHeight / 2;

            var progressRaw = (scrollTop - start) / (end - start);
            var scrollProgress = Math.min(Math.max(progressRaw, 0), 1);

            var newWidth = maxWidth - (maxWidth - minWidth) * scrollProgress;

            $el.css('--decor-width', newWidth + 'px');
        });
    });
}

$(window).on('load', function() {
    setTimeout(function(){
        console.log('len: '+$('.sm-dress-code__colors .sm_colors div').length);
        $('.sm_colors div').each(function (color) {
            if($(this).css('background-color')==$('.sm-dresscode').css('background-color')){
                $(this).css('border','solid 1px #B62D09');
            }
        });
    },1000);
});


// Простая реализация
function initScrollRotation() {
    const items = document.querySelectorAll('.item-rotate-scroll');
    let lastScrollY = window.scrollY;
    let currentRotation = 0;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        const scrollDelta = currentScrollY - lastScrollY;

        // Определяем направление и скорость вращения
        const rotationSpeed = 0.2; // Настройте под свои needs
        currentRotation += scrollDelta * rotationSpeed;

        // Применяем вращение ко всем элементам
        items.forEach(item => {
            item.style.transform = `rotate(${currentRotation}deg)`;
            item.style.transition = 'transform 0.1s ease-out';
        });

        lastScrollY = currentScrollY;
    });
}

jQuery(document).ready(function() {
    const $wishSlider = jQuery('.sm-wishes__content-slider');
    if ($wishSlider.length && !$wishSlider.hasClass('slick-initialized') && typeof jQuery.fn.slick === 'function') {
        $wishSlider.slick({
            slidesToShow: 1,
            infinite: true,
            adaptiveHeight: false,
            nextArrow: jQuery('#wishes-navigation .sm-arrow-next'),
            prevArrow: jQuery('#wishes-navigation .sm-arrow-prev')
        });
    }

    jQuery("a.scrollto").click(function () {
        let as = document.querySelectorAll('.scrollto');
        this.remove();
        elementClick = jQuery(this).attr("href")
        destination = jQuery(elementClick).offset().top;
        jQuery("html:not(:animated),body:not(:animated)").animate({scrollTop: destination}, 1100);
        return false;
    });
    initScrollRotation();
});

function initWishesSliderFallback() {
    const slider = document.querySelector('.sm-wishes__content-slider');
    const next = document.querySelector('#wishes-navigation .sm-arrow-next');
    const prev = document.querySelector('#wishes-navigation .sm-arrow-prev');

    if (!slider || !next || !prev || slider.dataset.wishesFallbackReady === '1') return;

    const defaultWishes = [
        {
            key: 'WISH_TEXT_ITEMS_0',
            text: 'Будем очень признательны, если Вы воздержитесь от криков «Горько».  Ведь поцелуй – это знак выражения чувств, и он не может быть по заказу.'
        },
        {
            key: 'WISH_TEXT_ITEMS_1',
            text: 'Лучшая поддержка для нас – ваши искренние пожелания и лучезарные улыбки, остальное можно поместить в конверт.'
        },
        {
            key: 'WISH_TEXT_ITEMS_2',
            text: 'Мы с теплотой относимся к детям любого возраста. Но для свадьбы выбрали формат 18+.'
        }
    ];

    defaultWishes.forEach(function(wish) {
        if (slider.querySelector('[data-sm-text="' + wish.key + '"]')) return;

        const item = document.createElement('div');
        item.className = 'sm-wishes__content-item';

        const slide = document.createElement('div');
        slide.className = 'sm-wishes__content-slide';
        slide.setAttribute('data-sm-text', wish.key);
        slide.textContent = wish.text;

        item.appendChild(slide);
        slider.appendChild(item);
    });

    const slides = Array.from(slider.querySelectorAll('.sm-wishes__content-item')).filter(function(item) {
        return !item.classList.contains('slick-cloned');
    });

    if (slides.length < 2) return;

    slider.dataset.wishesFallbackReady = '1';
    let current = 0;

    function render() {
        slides.forEach(function(item, index) {
            item.style.display = index === current ? 'block' : 'none';
            item.classList.toggle('slick-current', index === current);
            item.classList.toggle('slick-active', index === current);
        });
    }

    next.addEventListener('click', function(event) {
        event.preventDefault();
        current = (current + 1) % slides.length;
        render();
    });

    prev.addEventListener('click', function(event) {
        event.preventDefault();
        current = (current - 1 + slides.length) % slides.length;
        render();
    });

    render();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWishesSliderFallback);
} else {
    initWishesSliderFallback();
}
