<!--<#if layout_friendly_url?contains('/mayoristas')>
  <#list nav_items as nav_item>
    <#if nav_item.getName() == 'Mayoristas'>
        <#assign nav_items_base = nav_item.getChildren() />
    </#if>
  </#list>
<#else>
  <#assign nav_items_base = nav_items />
</#if>-->
<#assign nav_items_base = nav_items />
<#include "${full_templates_path}/menu-mobile.ftl" />