
(function ($) {
	$(document).ready(function(){
		$("a.popup").click(function() {
			window.open(this.href, "popup", "width=350,height=500,menubar=0,toolbar=0,resizable=1,scrollbars=0");
			return false;
		});
	});
})(jQuery);
