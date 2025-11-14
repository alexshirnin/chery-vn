$(document).ready(function () {
    // if($('body').hasClass('item')){
    //     anchorsClick();
    // } else {
    agreementCheck();
    menuTop();
    menuModel();
    anchorsClick();
    menuHeight();
    modelSlider();
    equipmentSlider();
    equipment();
    autoModalTitle();
    cooksRemove();
    // _v2
    modalCustom();
    phoneMask();
    updateModels();
    // }

    $('#wrapMap').length ? mapHolder() : false;


    $(window).on('resize', function () {
        menuHeight();
        equipmentSlider();
    }).trigger('resize');

})// ready

$(window).on('load', function () {
    if ($(window).width() > 1366) {
        if ($(window).scrollTop() >= 200) {
            $('.menu-top').addClass('menu-shrink');
        } else {
            $('.menu-top').removeClass('menu-shrink');
        }
    }

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.src = entry.target.dataset.src
                observer.unobserve(entry.target)
            }
        })
    }, {threshold: 0.5})
    document.querySelectorAll('img[data-src]').forEach(img => observer.observe(img));

    $('.section-top--about').addClass('active')
}).trigger('load');

function menuTop() {
    let menu = $('.menu-top--nav');
    let menuLink = $('.menu-top--nav-item');
    let menuBtn = $('.js-mob-btn');
    let btnOpen = $('.js-mob-btn .menu-open');
    let btnClose = $('.js-mob-btn .menu-close');
    btnOpen.addClass('active');

    function menuShow() {
        btnOpen.removeClass('active');
        menu.addClass('active');
        btnClose.addClass('active');
        $('body').addClass('menu-show');
    }

    function menuHide() {
        btnOpen.addClass('active');
        menu.removeClass('active');
        btnClose.removeClass('active');
        $('body').removeClass('menu-show');
    }

    menuBtn.click(function () {
        if (btnOpen.hasClass('active')) {
            menuShow();
        } else {
            menuHide();
        }
    });

    menuLink.click(function () {
        menuHide();
    });

    $(document).mouseup(function (e) {
        var div = $(".menu-top--nav-overlay");
        if (div.is(e.target) && div.has(e.target).length === 0) {
            menuHide();
        }
    });
}

function menuModel() {
    // const menuModelList = document.querySelectorAll(".js-menu-model-list");
    // menuModelList.classList.add("hide");
    const handleClick = event => {
        const target = event.target.nextElementSibling;
        target.classList.toggle("hide");
    }

    document.querySelectorAll(".js-menu-model").forEach(item => {
        item.addEventListener("click", handleClick);
    })
}

function menuHeight() {
    if ($(window).width() > 1366) {
        $(window).scroll(function () {
            if ($(window).scrollTop() >= 200) {
                $('.menu-top').addClass('menu-shrink');
            } else {
                $('.menu-top').removeClass('menu-shrink');
            }
        });
    }
}

function mapHolder() {
// создаём элемент <div>, который будем перемещать вместе с указателем мыши пользователя
    let mapTitle = document.createElement('div');
    mapTitle.className = 'mapTitle';
// вписываем нужный нам текст внутрь элемента
    mapTitle.textContent = 'Для активации карты нажмите на неё';
// добавляем элемент с подсказкой последним элементов внутрь нашего <div> с id wrapMap
    wrapMap.appendChild(mapTitle);
// по клику на карту
    wrapMap.onclick = function () {
        // убираем атрибут "style", в котором прописано свойство "pointer-events"
        this.children[0].removeAttribute('style');
        // удаляем элемент с интерактивной подсказкой
        mapTitle.parentElement.removeChild(mapTitle);
    }
// по движению мыши в области карты
    wrapMap.onmousemove = function (event) {
        // показываем подсказку
        mapTitle.style.display = 'block';
        // двигаем подсказку по области карты вместе с мышкой пользователя
        if (event.offsetY > 10) mapTitle.style.top = event.offsetY + 20 + 'px';
        if (event.offsetX > 10) mapTitle.style.left = event.offsetX + 20 + 'px';
    }
// при уходе указателя мыши с области карты
    wrapMap.onmouseleave = function () {
        // прячем подсказку
        mapTitle.style.display = 'none';
    }
}

function agreementCheck() {
    const forms = $('[data-form^="form"]');

    forms.each(function () {
        const form = $(this);
        const button = form.find('button[type="submit"]');
        const checkboxGroup = form.find('.js-agreement input[type="checkbox"]');
        const phone = form.find('input[type="tel"]');
        const agreements = form.find('.js-agreement');

        button.prop('disabled', true);
        form.find('.js-btn-submit').addClass('js-disabled');

        form.on('click', '.js-btn-submit.js-disabled', function () {
            if (phone.val().length < 18) {
                phone.addClass('error');
            } else {
                phone.removeClass('error');
                agreements.removeClass('trembling');
                setTimeout(() => agreements.addClass('trembling'), 100);
            }
        });

        function updateButtonState() {
            const allChecked = checkboxGroup.length && checkboxGroup.filter(':checked').length === checkboxGroup.length;
            const isPhoneValid = phone.val().length >= 18;

            button.prop('disabled', !(isPhoneValid && allChecked));
            form.find('.js-btn-submit').toggleClass('js-disabled', !(isPhoneValid && allChecked));
        }

        checkboxGroup.on('change', function () {
            const isPhoneValid = phone.val().length >= 18;
            const isChecked = $(this).is(':checked');

            $(this).parents('.js-agreement').toggleClass('no-trembling', isChecked);
            updateButtonState();
        });

        phone.on('keyup', function () {
            const isPhoneValid = phone.val().length >= 18;

            phone.toggleClass('error', !isPhoneValid);
            updateButtonState();
        });
    });
}

function anchorsClick() {
    $('.menu-top--nav-link[href^="#"], .menu-top--nav-item[href^="#"], .models-menu--item[href^="#"]').on("click", function (event) {
        event.preventDefault();
        let winW = $(window).width();
        let id = $(this).attr('href');
        let top = $(id).offset().top;

        if (winW > 1366) {
            $('body,html').animate({scrollTop: top - 120}, 500);
        } else if (winW > 601 && winW < 1365) {
            $('body,html').animate({scrollTop: top - 120}, 500);
        } else if (winW < 600) {
            $('body,html').animate({scrollTop: top - 100}, 500);
        }
    });
    $('.menu-top--nav-link[href^="/#"]').on("click", function (event) {
        // event.preventDefault();
        let winW = $(window).width();
        let id = $(this).attr('href').replace(/^\//, '');
        let top = $(id).offset().top;
        if (winW > 1366) {
            $('body,html').animate({scrollTop: top - 100}, 500);
            if (id === '#cars_items' || id === '#eqiupment-cars' || id === '#test-drive' || id === '#credit' || id === '#trade-in-block' || id === '#contacts') {
                $('body,html').animate({scrollTop: top - 100}, 500);
            }
        } else if (winW > 601 && winW < 1365) {
            $('body,html').animate({scrollTop: top - 80}, 500);
            if (id === '#cars_items' || id === '#eqiupment-cars' || id === '#test-drive' || id === '#credit' || id === '#trade-in-block' || id === '#contacts') {
                $('body,html').animate({scrollTop: top - 20}, 500);
            }
        } else if (winW < 600) {
            $('body,html').animate({scrollTop: top - 100}, 500);
            if (id === '#cars_items' || id === '#eqiupment-cars' || id === '#test-drive' || id === '#credit' || id === '#trade-in-block' || id === '#contacts') {
                $('body,html').animate({scrollTop: top - 40}, 500);
            }
        }
    });
}

function modelSlider() {
    $('.models-images').each(function () {
        const slider = $(this);
        const dotsContainer = slider.find('.js-models-dots');

        slider.find('.models-slider--image').each(function () {
            const modelColor = $(this).attr('data-color');
            const dot = $('<div class="models-slider--dot"><span class="models-slider--dot-bg"></span></div>');
            dot.find('.models-slider--dot-bg').attr('data-color', modelColor);
            dotsContainer.append(dot);
        });

        const dots = dotsContainer.find('.models-slider--dot');
        const images = slider.find('.models-slider--image');

        images.first().addClass('active');
        dots.first().addClass('active');

        dots.click(function () {
            const dotColor = $(this).find('.models-slider--dot-bg').attr('data-color');
            dots.removeClass('active');
            images.removeClass('active');
            $(this).addClass('active');
            images.filter(`[data-color="${dotColor}"]`).addClass('active');
        });
    });
}

function equipmentSlider() {
    if ($(window).width() > 1199) {
        $('.equipment-slider').trigger('destroy.owl.carousel');
    } else {
        $('.equipment-slider').owlCarousel({
            loop: true,
            margin: 0,
            stagePadding: 50,
            nav: false,
            dots: true,
            autoplay: false,
            responsive: {
                0: {
                    items: 1,
                    stagePadding: 0,
                    margin: 5,
                },
                370: {
                    items: 1,

                },
                650: {
                    items: 2,
                }
            }
        });
    }
}

function equipment() {
    const selectModel = document.querySelector('.select-model');
    const selectEquip = document.querySelector('.select-equip');
    const selectEngine = document.querySelector('.select-engine');
    const equipmentItems = document.querySelectorAll('#items .equipment--item');

    const model = getSelectedOptionValue(selectModel);
    const equip = getSelectedOptionValue(selectEquip);
    const equipOption = document.querySelectorAll('.select-equip option');
    const engineOption = document.querySelectorAll('.select-engine option');

    if (model === 'all') {
        equipOption.forEach(function (option) {
            if (option.getAttribute("data-equip") != 'all') {
                option.style.display = 'none';
            }
        });
    }
    if (equip === 'all') {
        engineOption.forEach(function (option) {
            if (option.getAttribute("data-engine") != 'all') {
                option.style.display = 'none';
            }
        });
    }

    function filterEquipmentItems(model, equip, engine, items) {
        items.forEach(item => {
            const itemModel = item.dataset.model;
            const itemEquip = item.dataset.equip;
            const itemEngine = item.dataset.engine;

            if (
                (model === 'all' || model === itemModel) &&
                (equip === 'all' || equip === itemEquip) &&
                (engine === 'all' || engine === itemEngine)
            ) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
            if (document.querySelectorAll(".filter-section").length > 0) {

                const modelName = selectModel.selectedOptions[0].value;
                const equipName = selectEquip.selectedOptions[0].value;
                Array.from(selectEquip.options).forEach(option => {
                    if (option.getAttribute("data-model") === modelName || (option.getAttribute("data-equip") === "all")) {
                        option.style.display = "";
                    } else {
                        option.style.display = "none";
                    }
                });
                Array.from(selectEngine.options).forEach(option => {
                    if (option.getAttribute("data-equip") === equipName || (option.getAttribute("data-engine") === "all")) {
                        option.style.display = "";
                    } else {
                        option.style.display = "none";
                    }
                });
            }
        });
    }

    function getSelectedOptionValue(selectElement) {
        return selectElement.options[selectElement.selectedIndex].dataset.sort || 'all';
    }

    function handleFiltering() {
        const model = getSelectedOptionValue(selectModel);
        const equip = getSelectedOptionValue(selectEquip);
        const engine = getSelectedOptionValue(selectEngine);

        filterEquipmentItems(model, equip, engine, equipmentItems);
    }

    selectModel.addEventListener('change', handleFiltering);
    selectEquip.addEventListener('change', handleFiltering);
    selectEngine.addEventListener('change', handleFiltering);

    const clickElements = document.querySelectorAll('.click');
    const selectElement = document.querySelector('.select-model');

    clickElements.forEach((clickElement) => {
        clickElement.addEventListener('click', () => {


            if (clickElement.getAttribute("data-sort") === "tiggo_8_pro_e") {
                selectElement.value = "tiggo_4_pro"
            } else {
                selectElement.value = clickElement.getAttribute("data-sort");
            }
            handleFiltering();

        });
    });
}

function autoModalTitle() {
    $('.page-btn').not('[type="submit"]').click(function () {
        let modalTitle = $(this).text();
        $('#callModal .modal-title').html('').append(modalTitle)
    });
}

function cooksRemove() {
    const cooks = $('body').find('#messages_cookies');
    $('body').append(cooks);
    $('body main #messages_cookies').remove();
}

function modalCustom() {
    $(".modal-btn").click(function () {
        const modalId = $(this).data("modal-id");
        const modal = $("#" + modalId);
        modal.addClass("modal-open");
        $('body').addClass('overflow').css('margin-right', getScrollbarWidth());
    });

    $(".close").click(function () {
        const modal = $(this).parents('.modal.modal-open');
        modal.removeClass("modal-open");
        $('body').removeClass('overflow').css('margin-right', 0);
        $('.js-agreement input[type="checkbox"]').each(function () {
            $(this).prop('checked', false);
        });
        $('.js-btn-submit').each(function () {
            $(this).addClass('js-disabled');
            $(this).find('button[type="submit"]').prop('disabled', true);
        });
    });

    $(window).click(function (e) {
        $(".modal").each(function () {
            if ($(this)[0] === e.target) {
                $(this).removeClass("modal-open");
                $('body').removeClass('overflow').css('margin-right', 0);
                $('.js-agreement input[type="checkbox"]').each(function () {
                    $(this).prop('checked', false);
                });
                $('.js-btn-submit').each(function () {
                    $(this).addClass('js-disabled');
                    $(this).find('button[type="submit"]').prop('disabled', true);
                });
            }
        });
    });
}

// вычисление ширины полосы прокрутки
function getScrollbarWidth() {
    let div = $('<div>').css({
        position: 'absolute',
        top: '-9999px',
        width: '50px',
        height: '50px',
        overflow: 'scroll'
    }).appendTo('body');

    let scrollbarWidth = div[0].offsetWidth - div[0].clientWidth;

    div.remove();

    return scrollbarWidth;
}

// /вычисление ширины полосы прокрутки

function phoneMask() {
    $('input[type="tel"]').on('input', function () {
        const phone = $(this).val().replace(/\D/g, '').substring(0, 11);
        const countryCode = phone.substring(0, 1);
        const areaCode = phone.substring(1, 4);
        const areaPhone1 = phone.substring(4, 7);
        const areaPhone2 = phone.substring(7, 9);
        const areaPhone3 = phone.substring(9, 11);

        let formattedPhone = '';

        if (countryCode === '9') {
            formattedPhone = '+7 (9';
        } else if (countryCode >= '0' && countryCode <= '8') {
            formattedPhone = '+7';
        } else {
            formattedPhone = '+' + countryCode;
        }

        if (phone.length > 1) {
            formattedPhone += ` (${areaCode}`;
        }

        if (phone.length > 4) {
            formattedPhone += `) ${areaPhone1}`;
        }

        if (phone.length > 7) {
            formattedPhone += `-${areaPhone2}`;
        }

        if (phone.length > 9) {
            formattedPhone += `-${areaPhone3}`;
        }

        $(this).val(formattedPhone);
    });
}

function updateModels() {

    if ($(".trade-in").length > 0) {
        $("select#model-select option").hide()
        let brandName = $("select#brand-select")[0].selectedOptions[0].value;

        $('select#model-select option[data-brand=' + brandName + ']').show();

        $("select#model-select")[0].selectedIndex = 0;
    }

}


