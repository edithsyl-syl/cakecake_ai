/**
 * 慢焙菓子室 Slowbake Studio — 前端互動與 GTM dataLayer 追蹤
 */
(function () {
  'use strict';

  // 確保 dataLayer 已初始化（供 GTM / GA4 接收事件）
  window.dataLayer = window.dataLayer || [];

  // 1. 手機版選單切換
  var menuToggle = document.getElementById('menuToggle');
  var navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
      var isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  // 2. WhatsApp 點擊追蹤：推送 whatsapp_click 事件到 GTM dataLayer
  function bindWhatsAppTracking() {
    var waLinks = document.querySelectorAll('a[data-whatsapp-track], a[href*="wa.me"]');
    waLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        var buttonLocation = link.getAttribute('data-button-location') || 'unknown';
        var productName = link.getAttribute('data-product-name') || '一般查詢';
        var productPrice = link.getAttribute('data-product-price') || '';

        window.dataLayer.push({
          event: 'whatsapp_click',
          button_location: buttonLocation,
          product_name: productName,
          product_price: productPrice,
          page_path: window.location.pathname,
          link_url: link.getAttribute('href') || ''
        });
      });
    });
  }

  // 3. 產品頁分類篩選（僅於 products.html 存在篩選按鈕時啟用）
  function bindProductFilter() {
    var filterButtons = document.querySelectorAll('.filter-btn');
    var productCards = document.querySelectorAll('.product-card[data-category]');

    if (!filterButtons.length || !productCards.length) return;

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var selected = btn.getAttribute('data-filter');

        filterButtons.forEach(function (b) {
          b.classList.remove('active');
        });
        btn.classList.add('active');

        productCards.forEach(function (card) {
          var category = card.getAttribute('data-category');
          if (selected === 'all' || category === selected) {
            card.classList.remove('is-hidden');
          } else {
            card.classList.add('is-hidden');
          }
        });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    bindWhatsAppTracking();
    bindProductFilter();
  });
})();
