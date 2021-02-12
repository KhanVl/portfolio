var callbackForm = $('[data-remodal-id="callback"]').remodal();

$(document).on('click', '._js-callback', function (event) {
    event.preventDefault();
    callbackForm.open();
    $('input[type=checkbox],input[type=file]').trigger('refresh');
});

$(document).on('opening', '.remodal', function () {
  $('.app-header').css('padding-right', getScrollbarWidth() + 'px');
});

$(document).on('closed', '.remodal', function (e) {
	$('.app-header').css('padding-right', 0);
});


// Ненужный код, при сборке удалить

$('.callback-form__form-block').on('submit', function(event) {
	$(this).closest('.callback-form').find('.callback-form__form').hide();
	$(this).closest('.callback-form').find('.callback-form__submit-form-content').show();
});

// Ненужный код, при сборке удалить