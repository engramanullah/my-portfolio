(function () {
  try {
    var t = localStorage.getItem('amanullah-theme');
    if (t === 'light' || t === 'dark') {
      document.documentElement.dataset.theme = t;
      var metas = document.querySelectorAll('meta[name="theme-color"]');
      for (var i = 0; i < metas.length; i += 1) {
        metas[i].setAttribute('content', t === 'dark' ? '#161816' : '#F4F5F2');
      }
    }
  } catch {
    /* storage unavailable; fall back to default theme */
  }
})();
