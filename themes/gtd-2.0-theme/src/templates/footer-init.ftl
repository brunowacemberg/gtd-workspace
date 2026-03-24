<#assign
    footer_col_4_base = footer_col_4
    footer_direccion_base = footer_direccion
    footer_derechos_base = footer_derechos
    footer_callcenter_base = footer_callcenter
    footer_redes_sociales_base = footer_redes_sociales
    footer_logotipo = footer_logotipo
/>

<#if layout_friendly_url?contains('/mayoristas')>
  <#assign
    footer_col_4_base = footer_col_4_mayorista
    footer_direccion_base = footer_direccion_mayorista
    footer_derechos_base = footer_derechos_mayorista
    footer_callcenter_base = footer_callcenter_mayorista
    footer_redes_sociales_base = footer_redes_sociales_mayorista
    footer_logotipo = footer_logotipo
  />

  <#list nav_items as nav_item>
    <#if nav_item.getName() == 'Mayoristas'>
        <#assign nav_items_base = nav_item.getChildren() />
    </#if>
  </#list>
<#else>
  <#assign nav_items_base = nav_items />
</#if>

<#include "${full_templates_path}/footer.ftl" />