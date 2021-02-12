$('.c-made__slider').owlCarousel({
	items: 1,
	dots : 0,
	nav: 1,
	smartSpeed: 1000,
	navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="24" viewBox="0 0 15 24" fill="none"><path d="M2 2L12 12L2 22" stroke="black" stroke-width="4"/></svg>'],
	URLhashListener:true,
	startPosition: 'URLHash',
	onChanged: function (el) {
		$('.c-made__list-item').removeClass('active');
		$('[href="#'+$('.c-made__item').eq(el.item.index).data('hash')+'"').addClass('active');
	}
})