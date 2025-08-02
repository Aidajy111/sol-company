document.addEventListener('DOMContentLoaded', function () {
	const fixedHeader = document.querySelector('.header-fixed')
	const triggerPoint = window.innerHeight / 2

	window.addEventListener('scroll', function () {
		if (window.scrollY > triggerPoint) {
			fixedHeader.classList.add('visible')
		} else {
			fixedHeader.classList.remove('visible')
		}
	})
})

$('.products-slider').slick({
	slidesToShow: 1,
	arrows: true,
	dots: false,
	infinite: true,
	prevArrow: '<button class="slick-prev custom-arrow"></button>',
	nextArrow: '<button class="slick-next custom-arrow"></button>',
})

$('.slider-for').slick({
	slidesToShow: 1,
	slidesToScroll: 1,
	arrows: false, // убираем стандартные
	fade: true,
	asNavFor: '.slider-nav',
	infinite: true,
})

$('.slider-nav').slick({
	slidesToShow: 3,
	slidesToScroll: 1,
	asNavFor: '.slider-for',
	dots: false,
	centerMode: false,
	focusOnSelect: true,
	arrows: false,
	infinite: true,
})

// Кастомные стрелки
$('.product-card__slid .slider-btn.prev').on('click', function () {
	$('.slider-for').slick('slickPrev')
})
$('.product-card__slid .slider-btn.next').on('click', function () {
	$('.slider-for').slick('slickNext')
})

// Открытие product-popup
document.querySelectorAll('.btn-product').forEach(btn => {
	btn.addEventListener('click', function () {
		const popup = document.querySelector('.product-popup')
		openPopup(popup)
	})
})

// Открытие call-popup (если есть кнопка)
document.querySelectorAll('.btn-call').forEach(btn => {
	btn.addEventListener('click', function () {
		const popup = document.querySelector('.call-popup')
		openPopup(popup)
	})
})

function openPopup(popup) {
	popup.classList.add('active')
}

// Закрытие попапов
document.querySelectorAll('.popup-overlay .close-btn').forEach(btn => {
	btn.addEventListener('click', function () {
		const overlay = btn.closest('.popup-overlay')
		closePopup(overlay)
	})
})

// Закрытие по клику вне тела
document.querySelectorAll('.popup-overlay').forEach(overlay => {
	overlay.addEventListener('click', function (e) {
		if (!e.target.closest('.popup-body')) {
			closePopup(overlay)
		}
	})
})

function closePopup(popup) {
	// Удаляем только класс .active через delay после окончания анимации
	popup.classList.remove('active')
}

// Инициализация - скрываем меню и оверлей при загрузке
$('.modile-menu-body').css({
	right: '-80%',
	transition: 'right 0.3s ease-out',
})
$('.modile-menu-overlay').css({
	opacity: '0',
	visibility: 'hidden',
	transition: 'opacity 0.3s ease, visibility 0.3s ease',
})

// Открытие меню по клику на .btn-menu
$('.btn-menu').on('click', function () {
	$('.modile-menu-body').css('right', '0')
	$('.modile-menu-overlay').css({
		opacity: '1',
		visibility: 'visible',
	})
})

// Закрытие меню по клику на .close-btn
$('.close-btn').on('click', function () {
	$('.modile-menu-body').css('right', '-80%')
	$('.modile-menu-overlay').css({
		opacity: '0',
		visibility: 'hidden',
	})
})

// Закрытие меню по клику на оверлей
$('.modile-menu-overlay').on('click', function () {
	$('.modile-menu-body').css('right', '-80%')
	$('.modile-menu-overlay').css({
		opacity: '0',
		visibility: 'hidden',
	})
})

// Предотвращаем закрытие при клике внутри меню
$('.modile-menu-body').on('click', function (e) {
	e.stopPropagation()
})
$(document).ready(function () {
	var scene = document.getElementById('scene')
	if (scene) {
		var parallaxInstance = new Parallax(scene)
	} else {
		console.log("Элемент с ID 'scene' не найден.")
	}
})

function onEntry(entry) {
	entry.forEach(change => {
		if (change.isIntersecting) {
			change.target.classList.add('element-show')
		}
	})
}

let options = {
	threshold: [0.5],
}
let observer = new IntersectionObserver(onEntry, options)
let elements = document.querySelectorAll('.element-animation')

for (let elm of elements) {
	observer.observe(elm)
}
