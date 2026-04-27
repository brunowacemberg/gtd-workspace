<#--
This file allows you to override and define new FreeMarker variables.
-->
<#assign selector_segmento = getterUtil.getString(theme_settings["segmento-selector"])>
<#assign show_logo_menu = getterUtil.getBoolean(theme_settings["show-logo-menu"])>
<#assign show_landing_page = getterUtil.getBoolean(theme_settings["show-landing-page"])>
<#assign show_nav_segmento_derecho = getterUtil.getString(theme_settings["show-nav-segemento-derecho"])>
<#assign footer_col_4 = getterUtil.getString(theme_settings["footer-col-4"])>
<#assign footer_derechos = getterUtil.getString(theme_settings["footer-derechos"])>
<#assign footer_direccion = getterUtil.getString(theme_settings["footer-direccion"])>
<#assign footer_callcenter = getterUtil.getString(theme_settings["footer-callcenter"])>
<#assign footer_redes_sociales = getterUtil.getString(theme_settings["footer-redes-sociales"])>
<#assign footer_logotipo = getterUtil.getString(theme_settings["footer-logotipo"])>
<#assign favicon_icon = getterUtil.getString(theme_settings["favicon-icon"])>
<#assign header_movil_logotipos = getterUtil.getString(theme_settings["movil-logotipo"])>
<#assign google_tag_manager_header_script = getterUtil.getString (themeDisplay.getThemeSetting ("google.tag.manager.header.script")) />
<#assign google_tag_manager_body_script = getterUtil.getString (themeDisplay.getThemeSetting ("google.tag.manager.body.script")) />
<#--  MAYORISTA  -->
<#assign footer_col_4_mayorista = getterUtil.getString(theme_settings["footer-col-4-mayorista"])>
<#assign footer_derechos_mayorista = getterUtil.getString(theme_settings["footer-derechos-mayorista"])>
<#assign footer_direccion_mayorista = getterUtil.getString(theme_settings["footer-direccion-mayorista"])>
<#assign footer_callcenter_mayorista = getterUtil.getString(theme_settings["footer-callcenter-mayorista"])>
<#assign footer_redes_sociales_mayorista = getterUtil.getString(theme_settings["footer-redes-sociales-mayorista"])>
<#assign header_movil_logotipos_mayorista = getterUtil.getString(theme_settings["movil-logotipo-mayorista"])>
<#--  MODAL ACEPTACION COOKIE  -->
<#assign show_modal_cookie = getterUtil.getBoolean(theme_settings["show-modal-cookie"])>
<#--  MODAL OCULTAR EFECTO LABEL FORMULARIOS  -->
<#assign ocultar_efecto_label = getterUtil.getBoolean(theme_settings["ocultar-efecto-label"])>
<#--  JS EN PÁGINAS  -->
<#assign custom_footer_script = getterUtil.getString(theme_settings["custom-footer-script"])>
