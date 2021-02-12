$('.p-amount__control').on('click tap', function () {
  var $this = $(this),
      input = $this.parent('.p-amount').find('input'),
      value = parseInt(input.val());
  if($this.hasClass('minus')) {
    if (value > 1) {
      input.val(value -= 1);
    }
    if (value == 1) {
      $this.addClass('disabled')    
    }
  } else {
    input.val(value += 1);
    $this.closest('.p-amount').find('.minus').removeClass('disabled')
  }

});

$('.p-amount input').keyup(function(e){
  if (this.value == "0" || this.value == "") {
    this.value = "1";
    $(this).closest('.p-amount').find('.minus').addClass('disabled')
  } else {
    this.value = this.value.replace(/[^0-9-\.]/g, '');
    $(this).closest('.p-amount').find('.minus').removeClass('disabled')
  }
});