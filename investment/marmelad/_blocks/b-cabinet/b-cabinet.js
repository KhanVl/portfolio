  /*
  $('.c-form').on('submit', function (event) {
    event.preventDefault();
    var thisForm = $(this);
    var formName = $(this).attr('name');
    var form = document.forms.namedItem(formName);
    var data = new FormData(form);
    $.ajax({
      url: 'save.php',
      type: 'POST',
      data: 'data',
      dataType: 'json',
      success: function success(json) {
        thisForm.slideUp();
        thisForm.next().slideDown();
        var position = thisForm.offset().top;
        var height = thisForm.outerHeight();
        position = position - height;
        $('html, body').animate({
          'scrollTop': position
        }, 700);
      },
      error: function error(xhr, ajaxOptions, thrownError) {
        alert(thrownError + "\r\n" + xhr.statusText + "\r\n" + xhr.responseText);
      }
    });
  });
  */
  
  $('.c-form').on('submit', function (event) {
    event.preventDefault();
    var thisForm = $(this);
    var formName = $(this).attr('name');
    var form = document.forms.namedItem(formName);
    var formData = new FormData(form);
    $.ajax({
        url: 'save.php',
        type: 'POST',
        data: formData,
        processData: false,
        cache: false,
        contentType: false,
        dataType: 'json',
        success: function(data) {
            if (data.status == 'ok') {

                $.ajax({
                    url: 'code.php',
                    type: 'POST',
                    processData: false,
                    cache: false,
                    contentType: false,
                    global: false,
                    async: false,
                    dataType: 'json',
                    success: function(data) {
                        if (data.status == 'ok') {
                            thisForm.slideUp();
                            thisForm.next().slideDown();
                            var position = thisForm.offset().top;
                            var height = thisForm.outerHeight();
                            position = position - height;
                            $('html, body').animate({
                              'scrollTop': position
                            }, 700);
                        } else {
                            alert(data.msg);
                        }
                    },
                    error: function(xhr, ajaxOptions, thrownError) {
                        alert(thrownError + "\r\n" + xhr.statusText + "\r\n" + xhr.responseText);
                        return false;
                    }
                });

            } else {
                alert(data.msg);
            }
        },
        error: function(xhr, ajaxOptions, thrownError) {
            alert(thrownError + "\r\n" + xhr.statusText + "\r\n" + xhr.responseText);
        }
    });
  });
  
  $('.b-verification').on('submit', function (event) {
    event.preventDefault();
    var thisForm = $(this);
    
    var formName = $(this).attr('name'); console.log();
    var form = document.forms.namedItem(formName);
    var formData = new FormData(form);
    
    $.ajax({
        url: 'verify.php',
        type: 'POST',
        data: formData,
        processData: false,
        cache: false,
        contentType: false,
        dataType: 'json',
        success: function(data) {
            if (data.status == 'ok') {
                thisForm.slideUp();
                thisForm.next().slideDown();
            } else {
                alert(data.msg);
            }
        },
        error: function(xhr, ajaxOptions, thrownError) {
            alert(thrownError + "\r\n" + xhr.statusText + "\r\n" + xhr.responseText);
            return false;
        }
    });
  });