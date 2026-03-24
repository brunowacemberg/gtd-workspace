<!DOCTYPE html>

<#include init />

<html class="${root_css_class}" dir="<@liferay.language key="lang.dir" />" lang="${w3c_language_id}">

<head>
	${google_tag_manager_header_script}
	<title>${html_title}</title>

	<meta content="initial-scale=1.0, width=device-width" name="viewport" />



	<@liferay_util["include"] page=top_head_include />
	<!--<link rel="stylesheet" href="${themeDisplay.getPathThemeRoot()}/assets/css/main.scss">-->

	<!-- link rel="shortcut icon" href="/o/secure-soft-theme/images/favicon.ico?q=2" -->

	<link rel="icon" href="/o/secure-soft-theme/images/favicon-securesoft.ico" type="image/x-icon" />
	<link rel="shortcut icon" href="/o/secure-soft-theme/images/favicon-securesoft.ico" type="image/x-icon" />

	<!-- Google Fonts -->
	<link rel="preconnect" href="https://fonts.gstatic.com">
	<link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&family=Source+Sans+Pro:wght@300;400;600;700;900&display=swap" rel="stylesheet"> 

	<!-- JS Global Compulsory -->
	<script src="${themeDisplay.getPathThemeRoot()}/assets/vendor/jquery/jquery.mixitup.min.js" defer></script>
	<script src="${themeDisplay.getPathThemeRoot()}/assets/vendor/jquery-migrate/jquery-migrate.min.js" defer></script>
	<script src="${themeDisplay.getPathThemeRoot()}/assets/vendor/popper.js/popper.min.js" defer></script>
	<script src="${themeDisplay.getPathThemeRoot()}/assets/vendor/sticky/sticky.js" defer></script>
	<script src="${themeDisplay.getPathThemeRoot()}/assets/vendor/bootstrap/bootstrap.bundle.min.js" defer></script>
	<script src="${themeDisplay.getPathThemeRoot()}/js/vendors/lazysizes.min.js" defer></script>
	<script src="${themeDisplay.getPathThemeRoot()}/js/dist/bundle.js"></script>
</head>

<body class="${css_class} ${site_name?lower_case} ${layout_friendly_url?lower_case?split('/')?join('gtd')} colombia-corporaciones">
${google_tag_manager_body_script}
<!-- <@liferay_ui["quick-access"] contentId="#main-content" /> -->

<@liferay_util["include"] page=body_top_include />

<@liferay.control_menu />

<#--  <a href="#" class="boton-contactanos-mobile">
	<img  class="lazyload" data-src="${themeDisplay.getPathThemeRoot()}/images/gtd/iconos/mail.svg">
	<p>Contáctanos</p>
</a>  -->

<div class="container-fluid" id="wrapper">
	<#include "${full_templates_path}/header.ftl" />
	<#if show_landing_page>
	<#else>
	<div class="Buscador--GTD">
		<@liferay_portlet["runtime"]
    			portletName="com_liferay_portal_search_web_search_bar_portlet_SearchBarPortlet"
				/>
	</div>
	</#if> 

	<section id="content">
		<!-- <h2 class="hide-accessible" role="heading" aria-level="1">${the_title}</h2> -->

		<#if selectable>
			<@liferay_util["include"] page=content_include />
		<#else>
			${portletDisplay.recycle()}

			<#--  ${portletDisplay.setTitle(the_title)}  -->

			<@liferay_theme["wrap-portlet"] page="portlet.ftl">
				<@liferay_util["include"] page=content_include />
			</@>
		</#if>
	</section>

	<#if show_modal_cookie>
		<div class="row mx-0">
			<#assign preferences = freeMarkerPortletPreferences.getPreferences("portletSetupPortletDecoratorId", "barebone")>
			<@liferay_portlet["runtime"]
			defaultPreferences="${preferences}"
			portletProviderAction=portletProviderAction.VIEW
			instanceId="c0nT5cTu2"
			portletName="cl_vsoft_gtd_cookie_CookiePortlet" />
		</div>
	</#if>


	<footer id="footer" role="contentinfo">
		<#include "${full_templates_path}/footer-init.ftl" />
		<#--  <p class="powered-by">
			<@liferay.language key="powered-by" /> <a href="http://www.liferay.com" rel="external">Liferay</a>
		</p>  -->
	</footer>
		
</div>

<script>
/*
document.addEventListener('click',function(e){
  // Hamburger menu
  if(e.target.classList.contains('hamburger-toggle')){
    e.target.children[0].classList.toggle('active');
  }
 

})*/
$(document).ready(function(){
	/*$(".navbar-toggler-gtd").click(function(){
    	//console.log("entro Menu_primer_nivel")
		if ($(this).hasClass("collapsed")) {
			$(this).removeClass("collapsed")
					
		} else if (!$(this).hasClass("collapsed")) {
			$(this).addClass("collapsed");
		}

		if ($(.hamburger).hasClass("active")) {
			$(this).removeClass("active")
					
		} else if (!$(.hamburger).hasClass("active")) {
			$(this).addClass("active");
		}
		
		if ($(.navbar-collapse).hasClass("show")) {
			$(this).removeClass("show")
					
		} else if (!$(.navbar-collapse).hasClass("show")) {
			$(this).addClass("show");
		}
  	});*/

	$(".Menu_primer_nivel").click(function(){
    	//console.log("entro Menu_primer_nivel")

		if ($(this).hasClass("active")) {
			$(this).removeClass("active")
					
		} else if (!$(this).hasClass("active")) {
			$(this).addClass("active");
		}
  	});
	
	$(".volver_primer_nivel").click(function(){
		$(".Menu_primer_nivel").removeClass("active");
	});

	$(".SubMenu_segundo_nivel").click(function(ev){
      ev.stopPropagation();
    })
	$(".tabs-segundo_nivel").click(function(){
    	console.log("entro tabs-segundo_nivel")

		if ($(this).hasClass("active")) {
			$(this).removeClass("active")
					
		} else if (!$(this).hasClass("active")) {
			$(this).addClass("active");
		}
  	});
	
	//BUSCADOR
	
	$(".buscador--GtdMovil").click(function(){
			$('body').toggleClass('search_active')
			//$('input').focus()
  	});
	/*BORRAR
	$(".volver-primer").click(function () {	 
		$('.dropdown-menu').removeClass("show");
		$('.dropdown-toggle').removeClass("show");
	});
	$(".segundo-nivel").click(function(){
		console.log("entro submenu2")

		if ($(this).hasClass("active")) {
			$(this).removeClass("active")
					
		} else if (!$(this).hasClass("active")) {
			$(this).addClass("active");
		}
	});*/

	//FOOTER
	$(".mostrar").click(function(){
		console.log("click Dropdown")

		if ($(this).hasClass("dropdown")) {
			$(this).removeClass("dropdown")
					
		} else if (!$(this).hasClass("dropdown")) {
			$(this).addClass("dropdown");
		}
	});

	//PILLS
	$(function(){
  		$('#ContainerPills').mixItUp();
	});
});
</script>


<@liferay_util["include"] page=body_bottom_include />

<@liferay_util["include"] page=bottom_include />

	<input type="hidden" id="rctAppHide"/>

<script>
$(document).ready(function(){
	$(".navbar-toggler-gtd").click(function(){
			$(this).toggleClass('collapsed')
			$(".hamburger").toggleClass('active')
			$(".navbar-collapse").toggleClass('show')

	});

});

$(document).ready(function(ev){
        $('#custom_carousel .carousel-inner .journal-content-article').addClass("carousel-item");
        $('#custom_carousel .controls .nav .journal-content-article').attr("data-bs-target", "#custom_carousel");
		$('#custom_carousel .carousel-indicators button').first().addClass("active");
		$('#custom_carousel .carousel-indicators button').attr("aria-current", "true");
        $("#custom_carousel .controls .nav .journal-content-article" ).attr('data-bs-slide-to', function(arr) {
            return arr;
        });
        $('#custom_carousel .carousel-inner .carousel-item').first().addClass("active");
        $('#custom_carousel .controls .nav .journal-content-article').first().addClass("active");
		var myCarousel = document.querySelector('#custom_carousel')
		var carousel = new bootstrap.Carousel(myCarousel)
        $('#custom_carousel').on('slide.bs.carousel', function (evt) {
            $('#custom_carousel .controls .journal-content-article.active').removeClass('active');
            $('#custom_carousel .controls .journal-content-article:eq('+$(evt.relatedTarget).index()+')').addClass('active');
        })       
});
</script>
</body>

</html>

