if ($('.b-slider__items').length) {
  
  $('.b-slider__items').slick({
    dots: false,
    infinite: true,
    prevArrow : $('.b-slider__arrows .b-prev'),
    nextArrow : $('.b-slider__arrows .b-next'),
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,


  });


}