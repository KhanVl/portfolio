 var whiteArrowSlider = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18.03 51.08"><defs><style>.cls-1{fill:none;stroke:#fff;stroke-miterlimit:10;stroke-width:2px;}</style></defs><title>Р РµСЃСѓСЂСЃ 11</title><g id="РЎР»РѕР№_2" data-name="РЎР»РѕР№ 2"><g id="РЎР»РѕР№_1-2" data-name="РЎР»РѕР№ 1"><polyline class="cls-1" points="17.19 50.54 1.19 25.54 17.19 0.54"/></g></g></svg>'
if ($('.topSlider__slider').length) {
 var mainSlider = tns({
      container: '.topSlider__slider',
      items: 1,
      speed: 600,
      touch: false,
      mouseDrag: true,
      loop: true,
      nav: true,
      autoHeight: true,
      controlsText: [whiteArrowSlider, whiteArrowSlider],
    });
};
