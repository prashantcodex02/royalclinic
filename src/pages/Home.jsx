
import React from 'react';

const Home = () => {
  return (
    <>
      <div>
  <section id="hero1" className="hero">
    <div className="w-100 hero-wrap position-relative d-flex align-items-center justify-content-center">
      <img src="/site-content/uploads/2023/05/Image-Home.png" className="d-md-none d-block hero-img-iframe" />
      <img src="/site-content/uploads/2023/05/Image-Home.png" className="d-md-block d-none hero-img hero-img-iframe" />
      <iframe src="https://player.vimeo.com/video/836545470?controls=0&background=1&muted=1&autoplay=1&loop=1" frameBorder={0} allow="autoplay; fullscreen" allowFullScreen className="hero-img hero-img-iframe" />
      <div className="container text-center">
        <h1 className="title-big color-secondary position-relative text-animation" data-delay={1}>Our passion, your beauty</h1>
        <div className="d-flex justify-content-center align-items-center pt-50 hero-links text-animation" data-delay="1.3">
          <a className="text link link-white hero-link " href="zabiegi/index.html" target title="Treatments">Treatments</a>
          <a className="text link link-white hero-link " href="sklep/index.html" target title="Shop">Shop</a>
          <a className="text link link-white hero-link hero-link-last" href="#contactform5" target title="Consultation">Consultation</a>
        </div>
      </div>
    </div>
  </section>                    <section id="hero_links2" className="hero_links heroLinks">
    <div className="px-main w-100 d-none d-md-flex flex-column justify-content-center align-items-center">
      <div className="heroLinks-item heroLinks-item-1 text-animation-side text-animation-side-left" data-delay="0.2">
        <a href="zabiegi/index1034.html?type=modelowanie" target="_blank" title="Body Contouring" className="heroLinks-link">Body Contouring</a>
        <div className="heroLinks-image heroLinks-image-1">
          <picture className>
            <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/07/modelowanie-royal-clinic-1.webp" type="image/webp" />
            <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/07/modelowanie-royal-clinic-1.jpg" type="image/jpeg" />
            <img className="img-fluid d-block " src="/site-content/uploads/2023/07/modelowanie-royal-clinic-1.png" alt loading="lazy" />
          </picture>
        </div>
      </div>
      <div className="heroLinks-item heroLinks-item-2 text-animation-side text-animation-side-right" data-delay="0.4">
        <a href="zabiegi/index9c46.html?type=laseroterapia" target="_blank" title="Laser Therapy" className="heroLinks-link">Laser Therapy</a>
        <div className="heroLinks-image heroLinks-image-2">
          <picture className>
            <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/07/ipixel-home.webp" type="image/webp" />
            <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/07/ipixel-home.jpg" type="image/jpeg" />
            <img className="img-fluid d-block " src="/site-content/uploads/2023/07/ipixel-home.png" alt loading="lazy" />
          </picture>
        </div>
      </div>
      <div className="heroLinks-item heroLinks-item-3 text-animation-side text-animation-side-left" data-delay="0.6">
        <a href="zabiegi/index9c46.html?type=laseroterapia" target="_blank" title="Skincare" className="heroLinks-link">Skincare</a>
        <div className="heroLinks-image heroLinks-image-3">
          <picture className>
            <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/06/pielegnacja-home.webp" type="image/webp" />
            <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/06/pielegnacja-home.jpg" type="image/jpeg" />
            <img className="img-fluid d-block " src="/site-content/uploads/2023/06/pielegnacja-home.png" alt loading="lazy" />
          </picture>
        </div>
      </div>
    </div>
    <div className="ps-main d-block d-md-none">
      <div className="swiper heroLinks-carousel">
        <div className="swiper-wrapper">
          <div className="swiper-slide">
            <div className="heroLinks-carousel-item">
              <a href="zabiegi/index1034.html?type=modelowanie" target="_blank" title="Modelowanie" className="heroLinks-carousel-item-link">
                <div className="heroLinks-carousel-item-image">
                  <picture className>
                    <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/07/modelowanie-royal-clinic-1.webp" type="image/webp" />
                    <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/07/modelowanie-royal-clinic-1.jpg" type="image/jpeg" />
                    <img className="img-fluid d-block " src="/site-content/uploads/2023/07/modelowanie-royal-clinic-1.png" alt />
                  </picture>
                </div>
                <span className="d-block title-6 pt-3 w-100 text-center font--light">Body Contouring</span>
              </a>
            </div>
          </div>
          <div className="swiper-slide">
            <div className="heroLinks-carousel-item">
              <a href="zabiegi/index9c46.html?type=laseroterapia" target="_blank" title="Laser Therapy" className="heroLinks-carousel-item-link">
                <div className="heroLinks-carousel-item-image">
                  <picture className>
                    <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/07/ipixel-home.webp" type="image/webp" />
                    <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/07/ipixel-home.jpg" type="image/jpeg" />
                    <img className="img-fluid d-block " src="/site-content/uploads/2023/07/ipixel-home.png" alt />
                  </picture>
                </div>
                <span className="d-block title-6 pt-3 w-100 text-center font--light">Laser Therapy</span>
              </a>
            </div>
          </div>
          <div className="swiper-slide">
            <div className="heroLinks-carousel-item">
              <a href="zabiegi/index9c46.html?type=laseroterapia" target="_blank" title="Skincare" className="heroLinks-carousel-item-link">
                <div className="heroLinks-carousel-item-image">
                  <picture className>
                    <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/06/pielegnacja-home.webp" type="image/webp" />
                    <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/06/pielegnacja-home.jpg" type="image/jpeg" />
                    <img className="img-fluid d-block " src="/site-content/uploads/2023/06/pielegnacja-home.png" alt />
                  </picture>
                </div>
                <span className="d-block title-6 pt-3 w-100 text-center font--light">Skincare</span>
              </a>
            </div>
          </div>
          <div className="swiper-slide">
            <div className="heroLinks-carousel-item">
              <a href="zabiegi/index1034.html?type=modelowanie" target="_blank" title="Modelowanie" className="heroLinks-carousel-item-link">
                <div className="heroLinks-carousel-item-image">
                  <picture className>
                    <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/07/modelowanie-royal-clinic-1.webp" type="image/webp" />
                    <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/07/modelowanie-royal-clinic-1.jpg" type="image/jpeg" />
                    <img className="img-fluid d-block " src="/site-content/uploads/2023/07/modelowanie-royal-clinic-1.png" alt />
                  </picture>
                </div>
                <span className="d-block title-6 pt-3 w-100 text-center font--light">Body Contouring</span>
              </a>
            </div>
          </div>
          <div className="swiper-slide">
            <div className="heroLinks-carousel-item">
              <a href="zabiegi/index9c46.html?type=laseroterapia" target="_blank" title="Laser Therapy" className="heroLinks-carousel-item-link">
                <div className="heroLinks-carousel-item-image">
                  <picture className>
                    <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/07/ipixel-home.webp" type="image/webp" />
                    <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/07/ipixel-home.jpg" type="image/jpeg" />
                    <img className="img-fluid d-block " src="/site-content/uploads/2023/07/ipixel-home.png" alt />
                  </picture>
                </div>
                <span className="d-block title-6 pt-3 w-100 text-center font--light">Laser Therapy</span>
              </a>
            </div>
          </div>
          <div className="swiper-slide">
            <div className="heroLinks-carousel-item">
              <a href="zabiegi/index9c46.html?type=laseroterapia" target="_blank" title="Skincare" className="heroLinks-carousel-item-link">
                <div className="heroLinks-carousel-item-image">
                  <picture className>
                    <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/06/pielegnacja-home.webp" type="image/webp" />
                    <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/06/pielegnacja-home.jpg" type="image/jpeg" />
                    <img className="img-fluid d-block " src="/site-content/uploads/2023/06/pielegnacja-home.png" alt />
                  </picture>
                </div>
                <span className="d-block title-6 pt-3 w-100 text-center font--light">Skincare</span>
              </a>
            </div>
          </div>
          <div className="swiper-slide">
            <div className="heroLinks-carousel-item">
              <a href="zabiegi/index1034.html?type=modelowanie" target="_blank" title="Modelowanie" className="heroLinks-carousel-item-link">
                <div className="heroLinks-carousel-item-image">
                  <picture className>
                    <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/07/modelowanie-royal-clinic-1.webp" type="image/webp" />
                    <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/07/modelowanie-royal-clinic-1.jpg" type="image/jpeg" />
                    <img className="img-fluid d-block " src="/site-content/uploads/2023/07/modelowanie-royal-clinic-1.png" alt />
                  </picture>
                </div>
                <span className="d-block title-6 pt-3 w-100 text-center font--light">Body Contouring</span>
              </a>
            </div>
          </div>
          <div className="swiper-slide">
            <div className="heroLinks-carousel-item">
              <a href="zabiegi/index9c46.html?type=laseroterapia" target="_blank" title="Laser Therapy" className="heroLinks-carousel-item-link">
                <div className="heroLinks-carousel-item-image">
                  <picture className>
                    <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/07/ipixel-home.webp" type="image/webp" />
                    <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/07/ipixel-home.jpg" type="image/jpeg" />
                    <img className="img-fluid d-block " src="/site-content/uploads/2023/07/ipixel-home.png" alt />
                  </picture>
                </div>
                <span className="d-block title-6 pt-3 w-100 text-center font--light">Laser Therapy</span>
              </a>
            </div>
          </div>
          <div className="swiper-slide">
            <div className="heroLinks-carousel-item">
              <a href="zabiegi/index9c46.html?type=laseroterapia" target="_blank" title="Skincare" className="heroLinks-carousel-item-link">
                <div className="heroLinks-carousel-item-image">
                  <picture className>
                    <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/06/pielegnacja-home.webp" type="image/webp" />
                    <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/06/pielegnacja-home.jpg" type="image/jpeg" />
                    <img className="img-fluid d-block " src="/site-content/uploads/2023/06/pielegnacja-home.png" alt />
                  </picture>
                </div>
                <span className="d-block title-6 pt-3 w-100 text-center font--light">Skincare</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>                    <section id="shop3" className="shop">
    <div className="d-flex w-100 justify-content-between px-main">
      <h4 className="title text-animation">Shop</h4>
      <div className="text-animation">
        <a href="sklep/index.html" className="button button-radius d-none d-md-flex" target title="Go to shop">Go to shop</a>
      </div>
    </div>
    <div className="w-100 px-main pe-mobile-0">
      <div className="col-12 pt-64 text-animation">
        <div className="swiper carousel-products">
          <div className="swiper-wrapper">
            <div className="swiper-slide">
              <a href="produkt/blemish-control-bar-pca-skin/index.html" className="product-tile">
                <div className="product-tile-top position-relative radius-main">
                  <picture className>
                    <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/06/PCA-BLEMISH-CONTROL-BAR-web.webp" type="image/webp" />
                    <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/06/PCA-BLEMISH-CONTROL-BAR-web.jpg" type="image/jpeg" />
                    <img className="img-fluid d-block w-100 radius-main" src="/site-content/uploads/2023/06/PCA-BLEMISH-CONTROL-BAR-web.png" alt loading="lazy" />
                  </picture>
                  <div className="button button-white product-tile-button button-radius">View product</div>
                  <div className="label product-tile-label radius-main">
                    New
                  </div>
                </div>
                <div className="d-flex product-bottom pt-20 pt-mobile-12">
                  <span className="product-bottom-title text-1">PCA SKIN Blemish Control Bar</span>
                  <span className="text-1 d-flex flex-column"><span className="woocommerce-Price-amount amount"><bdi>340.00&nbsp;<span className="woocommerce-Price-currencySymbol">PLN</span></bdi></span></span>
                </div>
              </a>						</div>
            <div className="swiper-slide">
              <a href="produkt/pca-skin-facial-wash/index.html" className="product-tile">
                <div className="product-tile-top position-relative radius-main">
                  <picture className>
                    <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/06/PCA-FACIAL-WASH-web.webp" type="image/webp" />
                    <source srcSet="https://royalclinic.pl/wp-content/uploads/2023/06/PCA-FACIAL-WASH-web.jpg" type="image/jpeg" />
                    <img className="img-fluid d-block w-100 radius-main" src="/site-content/uploads/2023/06/PCA-FACIAL-WASH-web.png" alt loading="lazy" />
                  </picture>
                  <div className="button button-white product-tile-button button-radius">View product</div>
                  <div className="label product-tile-label radius-main">
                    New
                  </div>
                </div>
                <div className="d-flex product-bottom pt-20 pt-mobile-12">
                  <span className="product-bottom-title text-1">PCA SKIN Facial Wash</span>
                  <span className="text-1 d-flex flex-column"><span className="woocommerce-Price-amount amount"><bdi>240.00&nbsp;<span className="woocommerce-Price-currencySymbol">PLN</span></bdi></span></span>
                </div>
              </a>						</div>
          </div>
        </div>
      </div>
    </div>
    <div className="w-100 px-main d-block d-md-none pt-20 text-animation">
      <a href="sklep/index.html" className="button button-radius w-100" target title="Go to shop">Go to shop</a>
    </div>
  </section>
  <section id="backgroundImage4" className="backgroundImage pt-120">
    <div className="px-main w-100">
      <div className="w-100 backgroundImage-wrap position-relative d-flex align-items-center justify-content-center text-animation">
        <img src="/site-content/uploads/2023/05/BackgroundImg.png" className="d-md-none d-block backgroundImage-img" />
        <img src="/site-content/uploads/2023/05/BackgroundImg.png" className="d-md-block d-none backgroundImage-img backgroundImage-img-mobile" />
        <div className="container text-center">
          <h1 className="title-big color-secondary position-relative text-animation">Meet our qualified team</h1>
          <div className="d-flex justify-content-center align-items-center pt-40 text-animation">
            <a href="o-nas/index.html" className="button button-radius button-white button-big mx-2" target title="About Us">About Us</a>
            <a href="blog/index.html" className="button button-radius button-white-border button-big mx-2" target title="Knowledge">Knowledge</a>
          </div>
        </div>
      </div>
    </div>
  </section>                    <section id="contactform5" className="z-index-12 position-relative contactform change-background pt-120 pb-120" data-color="#E2D8D0">
    <div className="px-main">
      <div className="container text-center">
        <h4 className="title-5  text-animation">Discover the beauty within you</h4>
      </div>
      <div className="container-min text-center">
        <div className="text pt-40 px-lg-4 text-animation">Everyone is beautiful in their own way. At Royal Clinic Medical Spa, we will help you believe in yourself. Our qualified experts will select a package of treatments tailored exactly to you. Schedule a consultation - at Royal Clinic Medical Spa everyone is welcome.</div>
      </div>
      <div className="container-min pt-64">
        <form id="sendContactForm" className="contact-form js-send-form form">
          <div className="row text-animation">
            <div className="col-lg-6">
              <input className="input-text" name="firstname" type="text" required placeholder="First Name" />
            </div>
            <div className="col-lg-6 pt-3 pt-lg-0">
              <input className="input-text" name="lasttname" type="text" required placeholder="Last Name" />
            </div>
          </div>
          <div className="row pt-3 pt-lg-4 text-animation">
            <div className="col-lg-6">
              <input className="input-text" name="phone" type="text" required placeholder="Phone Number" />
            </div>
            <div className="col-lg-6 pt-3 pt-lg-0">
              <input className="input-text" name="email" type="email" required placeholder="E-mail" />
            </div>
          </div>
          <div className="row pt-3 pt-lg-4 text-animation z-index-9 position-relative">
            <div className="col-12">
              <input id="inputOption" type="hidden" name="service" />
              <div className="input-select js-input-select">
                <div className="input-select-title text-1 js-click-input-select">Choose a service</div>
                <div data-id="inputOption" className="input-select-options">
                  <div data-value="consultation with a cosmetologist/doctor" className="input-select-option js-click-input-select-option text-1">
                    consultation with a cosmetologist/doctor
                  </div>
                  <div data-value="body contouring" className="input-select-option js-click-input-select-option text-1">body contouring</div>
                  <div data-value="skincare" className="input-select-option js-click-input-select-option text-1">skincare</div>
                  <div data-value="laser hair removal/epilation" className="input-select-option js-click-input-select-option text-1">laser hair removal/epilation</div>
                  <div data-value="gift a treatment to a loved one" className="input-select-option js-click-input-select-option text-1">gift a treatment to a loved one</div>
                </div>
              </div>
            </div>
          </div>
          <div className="row pt-3 pt-lg-4 text-animation">
            <div className="col-12">
              <input id="submitButton" type="submit" className="button button-big button-radius w-100" defaultValue="Schedule consultation" />
            </div>
          </div>
          <div className="row pt-3 pt-lg-4 text-animation">
            <div className="col-12">
              <label className="form-checkbox" htmlFor="terms" id="terms-checkbox">
                <input type="checkbox" className="input-checkbox terms__checkbox required" name="terms" id="terms" required />
                <span className="form-checkbox__label">
                  <span>
                    I have read and accept the 
                    <a href="regulamin-sklepu/index.html"> terms and conditions</a>
                  </span>
                </span>
                <span className="checkmark" />
              </label>
            </div>
          </div>
          <div className="row pt-3 pt-lg-4">
            <div className="col-12">
              <div id="responseForm" className="title-2">
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  </section>            
  {/* Consent Management powered by Complianz | GDPR/CCPA Cookie Consent https://wordpress.org/plugins/complianz-gdpr */}
</div>

    </>
  );
};

export default Home;
