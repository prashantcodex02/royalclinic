
import React from 'react';

const Header = () => {
  return (
    <>
      <div>
  <div id="fader" className="d-flex align-items-center justify-content-center fader">
  </div>
  <div className="menu-mobile js-menu-mobile">
    <div className="menu-mobile-header w-100 d-flex justify-content-between align-items-center">
      <div className>
        <a href="index.html"><img src="/site-content/uploads/2025/12/royal-clinic-logo-pelne-poziom-full-color-rgb-2000px-w-72ppi-Photoroom.png" alt="Royal Clinic" className="img-fluid logo" /></a>
      </div>
      <div>
        <svg width={32} height={32} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="js-click-close-menu">
          <path d="M16 31C24.2843 31 31 24.2843 31 16C31 7.71573 24.2843 1 16 1C7.71573 1 1 7.71573 1 16C1 24.2843 7.71573 31 16 31Z" stroke="#2D1D12" strokeLinecap="square" />
          <g className="rotate-svg">
            <path d="M11.9092 20.091L20.091 11.9092" stroke="#2D1D12" strokeLinecap="square" />
            <path d="M11.9092 11.9092L20.091 20.091" stroke="#2D1D12" strokeLinecap="square" />
          </g>
        </svg>
      </div>
    </div>
    <div className="menu-mobile-wrap">
      <ul className="menu-mobile-list">
        <li className="menu-mobile-item menu-item menu-item-type-post_type menu-item-object-page menu-item-222">
          <a href="o-nas/index.html" className="menu-mobile-link">About Us</a>
        </li>
        <li className="menu-mobile-item menu-item menu-item-type-post_type menu-item-object-page menu-item-223">
          <a href="zabiegi/index.html" className="menu-mobile-link">Treatments</a>
        </li>
        <li className="menu-mobile-item menu-item menu-item-type-post_type menu-item-object-page menu-item-27">
          <a href="sklep/index.html" className="menu-mobile-link">Shop</a>
        </li>
        <li className="menu-mobile-item menu-item menu-item-type-post_type menu-item-object-page menu-item-239">
          <a href="blog/index.html" className="menu-mobile-link">Blog</a>
        </li>
        <li className="menu-mobile-item menu-item menu-item-type-post_type menu-item-object-page menu-item-224">
          <a href="kontakt/index.html" className="menu-mobile-link">Contact</a>
        </li>
      </ul>
      <form action="https://royalclinic.pl/" className="w-100 menu-mobile-search">
        <div className="menu-mobile-search-top">
          <input name="s" type="text" className="menu-mobile-search-input js-menu-mobile-search-input" placeholder="Search..." />
          <img src="/site-content/themes/starter_theme/dist/images/search.svg" className="menu-mobile-search-icon" alt="Search" />
        </div>
        <div id="jsInputHidden" className="menu-mobile-search-hidden">
          <div className="pt-20">
            <input type="submit" className="button button-big button-radius w-100" defaultValue="Search" />
          </div>
        </div>
      </form>
      <a href="sklep/index526a.html?vouchers=true" title="voucher" className="pt-12 d-block ">
        <img src="/site-content/themes/starter_theme/dist/images/voucher-mobile.svg" className="voucher-img" alt="voucher" />
      </a>
    </div>
  </div>
  <div className="cart js-main-cart">
    <span id="cartClose" className="cart-close js-cart-hide">
      <svg width={32} height={32} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 31C24.2843 31 31 24.2843 31 16C31 7.71573 24.2843 1 16 1C7.71573 1 1 7.71573 1 16C1 24.2843 7.71573 31 16 31Z" stroke="#2D1D12" strokeLinecap="square" />
        <g className="rotate-svg">
          <path d="M11.9092 20.091L20.091 11.9092" stroke="#2D1D12" strokeLinecap="square" />
          <path d="M11.9092 11.9092L20.091 20.091" stroke="#2D1D12" strokeLinecap="square" />
        </g>
      </svg>
    </span>
    <div className="js-main-cart-wrap">
      <div className="cart-empty">
        <img src="/site-content/themes/starter_theme/dist/images/cart.png" className="cart-empty-img" />
        <div className="cart-empty-bottom">
          <p className="cart-empty-text title-6 pb-20 font--light">Your cart is empty</p>
          <a href="sklep/index.html" className=" button button-radius button-big w-100">Start shopping</a>
        </div>
      </div>
    </div>
  </div>
  <header className="header position-fixed">
    <div className="d-flex w-100 align-items-center px-main header-main background">
      <div className="col-2 col-lg-4 d-flex">
        <nav className="menu menu-left">
          <ul className="d-flex align-items-center">
            <li className="d-none d-lg-block menu-item menu-item menu-item-type-post_type menu-item-object-page menu-item-222">
              <a href="o-nas/index.html" className="link menu-link text-1 text-uppercase">About Us</a>
            </li>
            <li className="d-none d-lg-block menu-item menu-item menu-item-type-post_type menu-item-object-page menu-item-223">
              <a href="zabiegi/index.html" className="link menu-link text-1 text-uppercase">Treatments</a>
            </li>
            <li className="d-none d-lg-block menu-item menu-item menu-item-type-post_type menu-item-object-page menu-item-27">
              <a href="sklep/index.html" className="link menu-link text-1 text-uppercase">Shop</a>
            </li>
            <li className="d-none d-lg-block menu-item menu-item menu-item-type-post_type menu-item-object-page menu-item-239">
              <a href="blog/index.html" className="link menu-link text-1 text-uppercase">Blog</a>
            </li>
          </ul>
        </nav>
        <img src="/site-content/themes/starter_theme/dist/images/hamburger.svg" className="js-click-hamburger d-block d-lg-none" />
      </div>
      <div className="col-8 col-lg-4 d-flex text-center justify-content-center">
        <a href="index.html"><img src="/site-content/uploads/2025/12/royal-clinic-logo-pelne-poziom-full-color-rgb-2000px-w-72ppi-Photoroom.png" alt="Royal Clinic" className="img-fluid logo" /></a>
      </div>
      <div className="col-2 col-lg-4 d-flex justify-content-end">
        <nav className="menu menu-right">
          <ul className="d-flex align-items-center">
            <li className="d-none d-lg-block menu-item menu-item menu-item-type-post_type menu-item-object-page menu-item-224">
              <a href="kontakt/index.html" className="link menu-link text-1 text-uppercase">Contact</a>
            </li>
            <li className="d-none d-lg-block menu-item ">
              <span className="link menu-link menu-search text-uppercase text-1 js-click-search">Search</span>
            </li>
            <li className="menu-item menu-item-cart position-relative  js-cart-show">
              <img src="/site-content/themes/starter_theme/dist/images/cart.svg" className="js-click-cart" />
            </li>
          </ul>
        </nav>
      </div>
    </div>
    <form action="https://royalclinic.pl/" id="headerSearch" className="w-100 d-none align-items-center justify-content-between background-gray header-search  px-main">
      <input name="s" type="text" className="header-search-input" placeholder="Search..." />
      <img src="/site-content/themes/starter_theme/dist/images/search.svg" className="js-click-form-search header-search-submit" alt="Search" />
    </form>
  </header>
      </div>
    </>
  );
};

export default Header;
