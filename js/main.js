$(function () {
	// ТАБЫ
	
	$('.product-tabs__title-item').on('click', function (e) {
		e.preventDefault();
		$('.product-tabs__title-item').removeClass('product-tabs__title-item--active');
		$(this).addClass('product-tabs__title-item--active');
		$('.product-tabs__description,.product-tabs__specifications,.product-tabs__reviews')
			.removeClass('product-tabs__description--active product-tabs__specifications--active product-tabs__reviews--active');
		$($(this).attr('href')).addClass('product-tabs__description--active product-tabs__specifications--active product-tabs__reviews--active');
	})


	$('.select-style,.product-item__num').styler();


	$('.filter-price__input').ionRangeSlider({
		type: "double",
		onStart: function (data) {
			$('.filter-price__from').text(data.from);
			$('.filter-price__to').text(data.to);
		},
		onChange: function (data) {
			$('.filter-price__from').text(data.from);
			$('.filter-price__to').text(data.to);
		},
	})

	// СЛАЙДЕР
	
	$('.top-slider__inner').slick({
		dots: true,
		draggable: false,
		infinite: false,
		prevArrow: '<button type="button" class="slick-control-prev"><svg width="34" height="40" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="18.5" fill="white" fill-opacity="0.01" stroke="#C2C2C2" stroke-width="3"/><path d="M21.1968 29.0492L13.4508 21.3033C12.8497 20.699 12.8497 19.7231 13.4508 19.1189L21.1968 11.3729C21.7761 10.8757 22.6328 10.8757 23.2122 11.3729C23.8614 11.9291 23.9372 12.9082 23.3811 13.5573L16.7351 20.2033L23.3811 26.8648C23.9822 27.469 23.9822 28.445 23.3811 29.0492C22.7769 29.6503 21.8009 29.6503 21.1968 29.0492Z" fill="#C2C2C2"/></button>',
		nextArrow: '<button type="button" class="slick-control-next"><svg width="34" height="40" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="18.5" fill="white" fill-opacity="0.01" stroke="#C2C2C2" stroke-width="3"/><path d="M18.6352 11.4508L26.3811 19.1967C26.9822 19.801 26.9822 20.7769 26.3811 21.3811L18.6352 29.1271C18.0558 29.6243 17.1991 29.6243 16.6197 29.1271C15.9706 28.5709 15.8947 27.5918 16.4509 26.9427L23.0968 20.2967L16.4508 13.6352C15.8497 13.031 15.8497 12.055 16.4508 11.4508C17.055 10.8497 18.031 10.8497 18.6352 11.4508Z" fill="#C2C2C2"/></button>',
	});

	$('.product-slider').slick({
		draggable: false,
		infinite: false,
		prevArrow: '<button type="button" class="slick-prev"><img src="images/slider/arrow-left.svg" alt="arrow-left"></button>',
		nextArrow: '<button type="button" class="slick-next"><img src="images/slider/arrow-right.svg" alt="arrow-right"></button>'
	});

	$('.suggestions-slider').slick({
		draggable: false,
		infinite: false,
		prevArrow: '<button type="button" class="slick-prev-suggestions"><svg width="34" height="40" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="18.5" fill="white" fill-opacity="0.01" stroke="#C2C2C2" stroke-width="3"/><path d="M21.1968 29.0492L13.4508 21.3033C12.8497 20.699 12.8497 19.7231 13.4508 19.1189L21.1968 11.3729C21.7761 10.8757 22.6328 10.8757 23.2122 11.3729C23.8614 11.9291 23.9372 12.9082 23.3811 13.5573L16.7351 20.2033L23.3811 26.8648C23.9822 27.469 23.9822 28.445 23.3811 29.0492C22.7769 29.6503 21.8009 29.6503 21.1968 29.0492Z" fill="#C2C2C2"/></button>',
		nextArrow: '<button type="button" class="slick-next-suggestions"><svg width="34" height="40" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="18.5" fill="white" fill-opacity="0.01" stroke="#C2C2C2" stroke-width="3"/><path d="M18.6352 11.4508L26.3811 19.1967C26.9822 19.801 26.9822 20.7769 26.3811 21.3811L18.6352 29.1271C18.0558 29.6243 17.1991 29.6243 16.6197 29.1271C15.9706 28.5709 15.8947 27.5918 16.4509 26.9427L23.0968 20.2967L16.4508 13.6352C15.8497 13.031 15.8497 12.055 16.4508 11.4508C17.055 10.8497 18.031 10.8497 18.6352 11.4508Z" fill="#C2C2C2"/></button>'
	});

	$('.suggestions-slider-mobile').slick({
		dots: true,
		arrows: false,
		infinite: true,
	});

	$('.restaurant-slider__inner').slick({
		dots: true,
		arrows: false,
		infinite: true,
		speed: 500,
		fade: true,
		cssEase: 'linear'
	});

	$('.actions-slider__items').slick({
		dots: true,
		arrows: false,
		infinite: true,
		speed: 500,
		fade: true,
		cssEase: 'linear'
	});

	$('.categories-slide').slick({
		arrows: false,
		infinite: false,
	});

	$('.product-tabs-slide').slick({
		arrows: false,
		infinite: false,
		adaptiveHeight: true,
		speed: 1000,
		touchThreshold: 9,
		variableWidth: true,
		responsive: [
			{
				breakpoint: 374,
				settings: {
					infinite: true,
					variableWidth: false,
				}
			}
		]
	});



	// ЗВЕЗДЫ

	$(".star").rateYo({
		starWidth: "16px",
		normalFill: "#C1C1C14D",
		ratedFill: "#FFB800",
		readOnly: true,
		starSvg: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><g clip- path="url(#clip0_3197_866)"><path d="M-0.237422 6.16432C-0.18246 5.9946 -0.0362377 5.87091 0.139802 5.84529L5.08522 5.12451L7.29693 0.629933C7.37564 0.469933 7.53812 0.368652 7.716 0.368652C7.89391 0.368652 8.05637 0.469933 8.1351 0.629933L10.3469 5.12451L15.2922 5.84529C15.4682 5.87091 15.6145 5.9946 15.6695 6.16429C15.7245 6.334 15.6786 6.52028 15.5512 6.64481L11.9728 10.1434L12.8175 15.0834C12.8475 15.2593 12.7755 15.437 12.6315 15.5419C12.5501 15.6012 12.4537 15.6314 12.3568 15.6314C12.2824 15.6314 12.2077 15.6136 12.1394 15.5776L7.71603 13.2451L3.29288 15.5775C3.13538 15.6606 2.9446 15.6467 2.80068 15.5419C2.65677 15.437 2.58464 15.2593 2.61471 15.0834L3.4596 10.1434L-0.119179 6.64478C-0.246551 6.52028 -0.292446 6.334 -0.237422 6.16432Z" fill="" fill-opacity=""/></g><defs><clipPath id="clip0_3197_866"><rect width="16" height="16" fill="white" transform="matrix(-1 0 0 1 16 0)"/></clipPath></defs></svg>'
	});

	// ВЫПАДАЮЩЕЕ МЕНЮ

	$('.menu__btn-mobile,.menu__btn-close,.menu__btn-burger').on('click', function () {
		$('.menu__list').toggleClass('menu__list--open')
	});

	$('.catalog-menu__btn-mobile,.catalog-filters-mobile__btn').on('click', function () {
		$('.catalog-filters-mobile').toggleClass('catalog-filters-mobile--open')
	});

});










































































































































