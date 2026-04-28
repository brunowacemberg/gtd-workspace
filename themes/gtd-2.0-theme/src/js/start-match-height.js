$(document).ready(function() {
	var WIDTH_LIMIT = 576;
	resize_cards();
	window.addEventListener('resize', function (e) {
		resize_cards();
	});
})

Liferay.on('endNavigate', function(event) {
    resize_cards();
});

function resize_cards(){
	var WIDTH_LIMIT = 576;
	var currentWidth = window.innerWidth;
	if (currentWidth >= WIDTH_LIMIT) {
		$(".portlet-content-container:not(:has('.portlet-content-container')):has('.card-secundaria')").each(function(){
			var elements = $(this).find(".card-secundaria");
			if(elements.length > 1)
				elements.matchHeight({byRow: false});
		});

		$(".card-terciaria .card-terciaria__contenido").matchHeight();
		$(".card-secundaria .card-secundaria__contenido .card-secundaria__texto").matchHeight();
		$(".gtd-card-basico").matchHeight();
	}
}
