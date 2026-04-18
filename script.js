window.addEventListener(`DOMContentLoaded`, () => {

  if (window.innerWidth > 1919) {
    (function () {
    let percentageOffset = 25;
    for (let i = 0; i < document.querySelectorAll(`.block-of-product-images>img`).length - 5; i++) {
      document.querySelectorAll(`.block-of-product-images>img`)[i].style.left = `-${percentageOffset}%`;
      percentageOffset += percentageOffset;
    }
  })();

  (function () {
    let percentageOffset = 125;
    for (let i = 5; i < document.querySelectorAll(`.block-of-product-images>img`).length; i++) {
      document.querySelectorAll(`.block-of-product-images>img`)[i].style.left = `${percentageOffset}%`;
      percentageOffset -= 25;
    }
  })();
  }

  window.addEventListener(`scroll`, () => {

  if (window.scrollY >= 5300 && window.innerWidth > 1919) {
    let transitionDelay = 0;
    (function () {
      for (let i = 0; i < document.querySelectorAll(`.block-of-product-images>img`).length - 5; i++) {

        document.querySelectorAll(`.block-of-product-images>img`)[i].style.left = 0;
        document.querySelectorAll(`.block-of-product-images>img`)[i].style.transitionDelay = `${transitionDelay}s`
        transitionDelay += 1;
      }
    })();

    (function () {
      for (let i = 5; i < document.querySelectorAll(`.block-of-product-images>img`).length; i++) {
        document.querySelectorAll(`.block-of-product-images>img`)[i].style.left = 0;
        document.querySelectorAll(`.block-of-product-images>img`)[i].style.transitionDelay = `${transitionDelay}s`
        transitionDelay += 1;
      }
    })();
  }

  if (window.scrollY >= 6100) {
    let transitionDelay = 0;
    const numberOfCompanyServices = document.querySelectorAll(`.company-services-item`);
    for (let i = 0; i < numberOfCompanyServices.length; i++) {
      transitionDelay += 0.5;
      numberOfCompanyServices[i].style.opacity = 1;
      numberOfCompanyServices[i].style.transitionDelay = `${transitionDelay}s`
      }
    }

    if (window.scrollY >= 6600) {
      for (let i = 0; i < document.querySelectorAll(`.company-partners-item`).length; i++) {
        document.querySelectorAll(`.company-partners-item`)[i].style.top = 0;
      }
    }

    if (window.scrollY >= 7000) {
      document.querySelector(`.city-image:first-child`).style.left = 0;
      document.querySelector(`.city-image:last-child`).style.left = 0;
    }
  });



  function bringingMovingPhotographsToLife() {
    const arrowRightFirst = document.getElementById(`picture-first-arrow-right`);
    const arrowLeftFirst = document.getElementById(`picture-first-arrow-left`);
    const secondImageSliderFirstBlock = document.getElementById(`second-image-slider-first-block`);

    const arrowRightSecond = document.getElementById(`picture-second-arrow-right`);
    const arrowLeftSecond = document.getElementById(`picture-second-arrow-left`);
    const secondImageSliderSecondBlock = document.getElementById(`second-image-slide-second-block`);


    arrowRightFirst.addEventListener(`mouseover`, () => {
      secondImageSliderFirstBlock.style.width = `100%`;
    })

    arrowLeftFirst.addEventListener(`mouseover`, () => {
      secondImageSliderFirstBlock.style.width = `0%`;
    })


    arrowRightSecond.addEventListener(`mouseover`, () => {
      secondImageSliderSecondBlock.style.width = `100%`;
    })

    arrowLeftSecond.addEventListener(`mouseover`, () => {
      secondImageSliderSecondBlock.style.width = `0%`;
    })
  }



  function sliderAnimation() {
    const containerSlider = document.getElementsByClassName('slider-container-photo');
    const forwardButton = document.querySelector('.reviews-arrow-right');
    const backButton = document.querySelector('.reviews-arrow-left');
    const blockComment = document.querySelectorAll('.recall-block');
    const widthBLock = document.querySelector('.recall-block').getBoundingClientRect().width;
    let pixelShift = 0;

    forwardButton.addEventListener('click', () => {
      pixelShift += widthBLock;
      if (pixelShift > (widthBLock * (blockComment.length - 1))) {
        pixelShift = 0;
      }
      containerSlider[0].style.left = `-${pixelShift}px`;
      console.log(widthBLock)
    })

    backButton.addEventListener('click', () => {
      pixelShift -= widthBLock;
      if (pixelShift < 0) {
        pixelShift = widthBLock * (blockComment.length - 1);
      }
      containerSlider[0].style.left = `-${pixelShift}px`;
    })
  }


  sliderAnimation();
  bringingMovingPhotographsToLife();

})

