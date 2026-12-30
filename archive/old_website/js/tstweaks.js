// Fix for ckeditor module
(function($){
	$.widget("ui.dialog", $.ui.dialog, {
	    _allowInteraction: function(event) {
	        return !!$(event.target).closest(".cke_dialog").length || this._super(event);
	    }
	});
})(jQuery);


(function ($) 
{
	$(document).ready( function() 
	{
		$('.field-type-image').each( function ()
		{
			var image = $(this).find('img');
			var title = $(image).attr('title');

			if( title != '' )
			{
				var span = $('<span>');
				span.html( title );
				//span.width( $(image).width() );
				span.addClass( 'image-caption' );
				$(image).after( span );
			}
		});  
	});

})(jQuery);