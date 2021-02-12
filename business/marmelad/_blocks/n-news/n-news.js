$('.n-news__button').on('click', function(event) {
	event.preventDefault();
	var newsClone = $(this).closest('.n-news').clone(true);
	$(this).closest('.n-news').after(newsClone);
	$(this).remove();
});