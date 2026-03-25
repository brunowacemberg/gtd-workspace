<#assign 
    header_movil_logotipos_base = header_movil_logotipos
/>

<!--
<#if layout_friendly_url?contains('/mayoristas')>
  <#assign 
    header_movil_logotipos_base = header_movil_logotipos_mayorista
   
  />

  <#list nav_items as nav_item>
    <#if nav_item.getName() == 'Mayoristas'>
        <#assign nav_items_base = nav_item.getChildren() />
    </#if>
  </#list>
<#else>
  <#assign nav_items_base = nav_items />
</#if> -->

<#assign nav_items_base = nav_items />
<#include "${full_templates_path}/menu-desktop.ftl" />