let owlMain = $('.owl-theme--main');
let owlCtrl = $('.owl-theme--ctrl');

let currentIdxInfo = $('#current-idx');

function fixOwlCurrentIdx(event) {
  let current = (event.item.index + 1) - event.relatedTarget._clones.length / 2;
  let itemsCount = event.item.count;

  if (current > itemsCount || current == 0) {
    current = itemsCount - (current % itemsCount);
  }

  return current - 1;
}

owlMain
  .owlCarousel({
    items: 1,
    dots: false,
    nav: false,
    animateOut: 'fadeOut',
    mouseDrag: 0,
    touchDrag: 0,
  });
  
 owlCtrl
  .owlCarousel({
    loop: true,
    items: 3,
    dots: true,
    dotsEach: true,
    navText: ['<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="20" r="20" fill="#1A1615" fill-opacity="0.2"/><circle cx="20" cy="20" r="16" stroke="#FE9269" stroke-width="2"/><path d="M21.7928 16.1919C21.5164 15.936 21.0699 15.936 20.7935 16.1919L17.5407 19.204C17.2643 19.46 17.2643 19.8734 17.5407 20.1293L20.7935 23.1414C21.0699 23.3973 21.5164 23.3973 21.7928 23.1414C22.0691 22.8855 22.0691 22.472 21.7928 22.2161L19.0431 19.6634L21.7928 17.1172C22.0691 16.8613 22.0621 16.4413 21.7928 16.1919Z" fill="#FE9269"/></svg> ' , '<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="20" r="20" transform="rotate(-180 20 20)" fill="#1A1615" fill-opacity="0.2"/><circle cx="20" cy="20" r="16" transform="rotate(-180 20 20)" stroke="#FE9269" stroke-width="2"/><path d="M18.2074 23.8081C18.4838 24.064 18.9302 24.064 19.2066 23.8081L22.4595 20.796C22.7358 20.54 22.7358 20.1266 22.4595 19.8707L19.2066 16.8586C18.9302 16.6027 18.4838 16.6027 18.2074 16.8586C17.931 17.1145 17.931 17.528 18.2074 17.7839L20.9571 20.3366L18.2074 22.8828C17.931 23.1387 17.9381 23.5587 18.2074 23.8081Z" fill="#FE9269"/></svg> '] ,
    nav: true,
    margin: 16,
    autoplayTimeout: 1000,
    onInitialized: (event) => {
      currentIdxInfo.html(fixOwlCurrentIdx(event));
      
      owlCtrl.find('.f-slider__item').on('click', function() {
        owlCtrl.trigger('to.owl.carousel', [$(this).data('index') - 1]);
      });
    },
    onChanged: (event) => {
      let currentIdx = fixOwlCurrentIdx(event);
      
      currentIdxInfo.html(currentIdx);
      
      owlMain.trigger('to.owl.carousel', [currentIdx]);
    },
  });




