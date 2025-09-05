
<script>

jQuery(function($){
  $(document).on('click', '.elementor-location-popup a', function(e){
    var href = $(this).attr('href');

    if (href && href.startsWith('#') && href.length > 1) {
      e.preventDefault();

      // Fast smooth scroll
      var target = $(href);
      if (target.length){
        $('html, body').animate({
          scrollTop: target.offset().top
        }, 100); // 100ms = almost instant
      }

      // Close popup at the same time
      var $popup = $(this).closest('[data-elementor-type="popup"]');
      var popupId = $popup.data('elementorId');
      if (popupId && elementorFrontend.documentsManager.documents[popupId]) {
        elementorFrontend.documentsManager.documents[popupId].getModal().hide();
      }
    }
  });
});



</script>
