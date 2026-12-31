/* Draft configuration: only verified, active Cakto links may be enabled.
   All seven offers were verified active by the assignment owner.
   Tracking is explicitly authorized for the production English root.
   EN prices come from NWL_BOOT.EN_PRICES so boot and landing cannot drift. */
(function () {
  var fallbackPrices = {
    starter: 9.99, collection: 28.99, complete: 36.99,
    volume2: 12, volume3: 15, toolkit: 5, sprint: 7
  };
  var bootPrices = window.NWL_BOOT && window.NWL_BOOT.EN_PRICES;
  window.NWL_CONFIG = {
    checkout: {
      starter: 'https://pay.cakto.com.br/mjz5czx_1562856',
      collection: 'https://pay.cakto.com.br/t3cfuoi_1563040',
      complete: 'https://pay.cakto.com.br/y2bfvp7_1563101',
      volume2: 'https://pay.cakto.com.br/z3w7pz4_1562951',
      volume3: 'https://pay.cakto.com.br/bzgh282_1562977',
      toolkit: 'https://pay.cakto.com.br/5cdfa8i_1562920',
      sprint: 'https://pay.cakto.com.br/gfibu47_1562941'
    },
    checkoutEnabled: {
      starter: true, collection: true, complete: true,
      volume2: true, volume3: true, toolkit: true, sprint: true
    },
    prices: bootPrices ? {
      starter: bootPrices.starter,
      collection: bootPrices.collection,
      complete: bootPrices.complete,
      volume2: bootPrices.volume2,
      volume3: bootPrices.volume3,
      toolkit: bootPrices.toolkit,
      sprint: bootPrices.sprint
    } : fallbackPrices,
    tracking: { enabled: true, pixelId: '1159090566977884', tiktokPixelCode: 'DCR7LBBC77U9NOF4NUNG', hostname: 'nwlmindlab.nwltecnologia.site', pathname: '/' },
    optinEndpoint: ''
  };
})();
