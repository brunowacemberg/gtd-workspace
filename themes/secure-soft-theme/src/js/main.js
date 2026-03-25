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
        /*caso especial date picker*/
        $('.date-picker').on('focusin', function() {
            $(this).parent().find('label').addClass('active');
            $(this).parent().find('.input-group-inset-after').addClass('activated');
        });

        $('.ddm-label, textarea, input').on('focusout', function() {
            if (!this.value) {
                $(this).parent().find('label').removeClass('active');
            }
        });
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

    var intervaloRevisionForm = window.setInterval(function() {
        if ($("body.mobile").length && !$(".loading-animation").length) {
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
            $('textarea, input, .date-picker').attr("placeholder", "");
            asociarLabelInput();
            situarLabelSelect();
            clearInterval(intervaloRevisionForm);
            /* setTimeout(function (){
                                
            }, 1000);   */
        });
    }


    /* Abrir modal correctamente */
    $('.modal-dialog').parent().one('show.bs.modal', function(e) {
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

    $('.modal-dialog').parent().one('hidden.bs.modal', function(e) {
        var el = document.getElementById('rctAppHide');
        el.value = 'close';
        el.dispatchEvent(new Event('change'));
    });
    /* $('.form').load(function() {
        console.log('hola');
        var botonTexto = $(this).find('#ddm-form-submit').text().toString();      
        $(this).find('#ddm-form-submit').removeClass('float-right');
            $(this).find('#ddm-form-submit').removeClass('lfr-ddm-form-submit');
            $(this).find('#ddm-form-submit').removeClass('btn');
            $(this).find('#ddm-form-submit').removeClass('btn-primary');
            $(this).find('#ddm-form-submit').addClass('boton-principal boton-principal__pos');
            $(this).find('#ddm-form-submit').html("<p>"+ botonTexto + "</p><div class='boton-flecha'><div class='icono-flecha-derecha'></div></div>"); 
    }) */


    /* SOLO EN MOBILE */
    if ($(window).width() < 768) {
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
        /* cerrar menu acordeon */
        $('#data3').removeClass('show');
        $("li.menu-nivel-1").attr("aria-expanded", "false");
        $('li.menu-nivel-1').addClass('collapsed');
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