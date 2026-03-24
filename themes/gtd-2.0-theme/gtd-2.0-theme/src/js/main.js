$(document).ready(function() {
    function sustituirBoton(elem, callback) {
        elem.each(function() {
            var botonTexto = $(this).find('#ddm-form-submit').text().toString();
            if (botonTexto.length > 0 && botonTexto.length !== " ") {
                $(this).find('#ddm-form-submit').removeClass('float-right lfr-ddm-form-submit btn btn-primary');
                $(this).find('#ddm-form-submit').addClass('boton-principal boton-principal__pos');
                $(this).find('#ddm-form-submit').html("<p>" + botonTexto + "</p><div class='boton-flecha'><div class='icono-flecha-derecha'></div></div>");
            }
            callback();
        })
    }

    function animarLabelInput() {
        $('.ddm-label, textarea, input, .liferay-ddm-form-field-document-library').on('focusin keyup', function() {
            $(this).parent().find('label').addClass('active');
        });
        /caso especial date picker/
        $('.date-picker').on('focusin', function() {
            $(this).parent().find('label').addClass('active');
            $(this).parent().find('.input-group-inset-after').addClass('activated');
        });

        $('.ddm-label, textarea, input').on('focusout', function() {
            if (!this.value) {
                $(this).parent().find('label').removeClass('active');
            }
        });
        /eliminar seleccion con tab/
        $('.ddm-label').attr("tabindex", "-1");
    }

    function seleccionarTitulo(elem) {
        $(elem).parent().find('label').addClass('titulo-label');
    }

    function asociarLabelInput() {
        var inputs = $('textarea, input').not(".g-recaptcha textarea,input");
        for (var i = 0; i < inputs.length; i++) {
            $(inputs[i]).attr('id', 'form-elem' + i);
            $(inputs[i]).prev().attr('for', 'form-elem' + i);
        }
    }

    function situarLabelSelect() {
        $('.form-builder-select-field').parent().find('label').css({ 'top': '6px', 'left': '0', 'font-size': '12px' })
    }

    var isMobile = window.mobileAndTabletCheck();
    if(isMobile) $("body").addClass("mobile");
    else $("body").removeClass("mobile");

    var intervaloRevisionForm = window.setInterval(function() {
        if (isMobile && !$(".loading-animation").length) {
            $('.ddm-form-builder-app-not-ready').removeClass("ddm-form-builder-app-not-ready");
            formOverride();
        } else if (($('.ddm-form-builder-app-not-ready').length == 0 && !$('.loading-animation').length)) {
            formOverride();
        }
    }, 500);

    function formOverride() {
        var elementoConBoton = $('.ddm-form-page-container');
        var elementoTitulo = $('.separator');
        sustituirBoton(elementoConBoton, function() {
            seleccionarTitulo(elementoTitulo);
            animarLabelInput();
            $('textarea, input, .date-picker').addClass("placeholder-hidden");
            asociarLabelInput();
            situarLabelSelect();
            clearInterval(intervaloRevisionForm);
            /* setTimeout(function (){
            }, 1000);   */
        });
    }

    /* Abrir modal correctamente */
    $('.modal-dialog:not(.portlet)').parent().one('show.bs.modal', function(e) {
        e.stopPropagation();
        e.preventDefault();

        $(e.relatedTarget.attributes['data-bs-target'].value).appendTo('#wrapper');
        /* sustituirBoton(this); */
        animarLabelInput();
        asociarLabelInput();
        if ($(".modal-backdrop").length > 1) {
            $(".modal-backdrop").not(':first').remove();
        }
    });

    $('.modal-dialog:not(.portlet)').parent().on('hidden.bs.modal', function(e) {
        var el = document.getElementById('rctAppHide');
        el.value = new Date().getTime();
        el.dispatchEvent(new Event('change'));
    });


    /* SOLO EN MOBILE */
    if ($(window).width() < 768) {
        /* cargar pagina desde arriba */
        window.scrollTo(0, 0);
        /* Achicar texto card grilla completa */
        var text = $('.card-secundaria.grilla-completa .card-secundaria-contenido .card-secundaria__texto p:nth-child(3)').text().substr(0, 177) + "...";
        $('.card-secundaria.grilla-completa .card-secundaria-contenido .card-secundaria__texto p:nth-child(3)').html(text);

        /* Esconder boton contactar */
        window.onscroll = function(ev) {
            if ((window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 40)) {
                $('.boton-contactanos-mobile').css('display', 'none');
            } else {
                $('.boton-contactanos-mobile').css('display', 'flex');
            }
        };
        /* botones redes sociales */
        $(window).scroll(function() {
            if ($(window).scrollTop() >= 0 && $(window).scrollTop() < $('#footer').offset().top) {
                $('#stickymenu').addClass('sticky');
            } else {
                $('#stickymenu').removeClass('sticky');
            }
        });

        /* cerrar menu acordeon */
        $('#toggle-control').attr('data-bs-toggle', 'collapse');
        $('#data3').removeClass('show');
        $("li.menu-nivel-1").attr("aria-expanded", "false");
        $('li.menu-nivel-1').addClass('collapsed');
        $('a.menu-nivel-1').addClass('collapsed');
    }
})

/* tabla cotizadora  */
$(document).ready(function(){
    if ($(window).width() < 768) {
    $( '.columnclone:first' ).clone().removeClass('columnclone').removeClass('oculta').addClass('fixedcolumn').appendTo( ".first, .second" );
}
})

window.addEventListener("DOMContentLoaded", (event)=>{
        document.addEventListener("lazybeforeunveil", function(e) {
            var bg = e.target.getAttribute("data-bg");
            if (bg)
                e.target.style.backgroundImage = "url(" + bg + ")"
        })
    }
);

window.mobileAndTabletCheck = function() {
    let check = false;
    (function(a){if(/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(a)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| ||a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0,4))) check = true;})(navigator.userAgent||navigator.vendor||window.opera);
    return check;
};

$('body').on('click', '[data-bind="switch-producto"]', function(){
    let isChecked = $(this).is(':checked');
    let target = $(this).data('target');
    ///let codigoProducto = $(this).data("codigo"); 
    let urlCommerce = $(this).data("codigo"); ///
    let container = $('[data-container="'+target+'"]');
    let precioElement = container.find('[data-element="precio"]');
    let precioDescuentoElement = container.find('[data-element="precioDescuento"]');
    let precio = precioElement.data('value');
    let precioDescuento = precioDescuentoElement.data('value');
    let precioSubProducto = Number($(this).data('value'));
    let urlElement = container.find('[data-element="url"]');
    let url = urlElement ? (urlElement.data("value").startsWith("http")?"":window.location.origin)+urlElement.data("value") : '';
    let titleEcommerce = $(this).data("title");
    
    if(isChecked){
        precio = Number(precio.replace(/[\.$]/g,''));
        precioDescuento = Number(precioDescuento.replace(/[\.$]/g,''));
        let totalPrecio = precio + precioSubProducto;
        let totalPrecioDescuento = precioDescuento + precioSubProducto;
        precioElement.html(currencyFormatter(totalPrecio));
        precioDescuentoElement.html(currencyFormatter(totalPrecioDescuento));

        let addr = new URL(url);
        let formUrl = addr.searchParams.get("formUrl");
        let urlEco = addr.searchParams.get("urlEco");

        addr.searchParams.set("detalle", titleEcommerce);
        
        if(urlEco){
            addr.searchParams.set("urlEco", urlCommerce.toString());
            urlElement.attr("href", addr.toString());
        }else if(formUrl){
            addr.searchParams.set("formUrl", urlCommerce.toString());
            urlElement.attr("href", addr.toString());
        }else{
            urlElement.attr("href", urlCommerce+addr.search);
        }
    }else{
        precioElement.html(precio);
        precioDescuentoElement.html(precioDescuento);
        urlElement.attr("href", url);
    }
});

function currencyFormatter(value) {
    const formatter = new Intl.NumberFormat('es-CL', {
        style: 'currency',
        currency: 'CLP'
    }) 
    return formatter.format(value);
}