<#if layout_friendly_url?contains('/mayoristas') || layout_friendly_url?contains('/wholesalers')>
  <#list nav_items as nav_item>
    <#if nav_item.getName() == 'Mayoristas' || nav_item.getName() == 'Wholesalers'>
        <#assign nav_items_base = nav_item.getChildren() />
        <#break>
    </#if>
  </#list>
<#elseif layout_friendly_url?contains('/negocios')>
    <#list nav_items as nav_item>
      <#if nav_item.getName() == 'Negocios'>
          <#assign nav_items_base = nav_item.getChildren() />
          <#break>
      </#if>
    </#list>
<#elseif layout_friendly_url?contains('/corporaciones')>
    <#list nav_items as nav_item>
      <#if nav_item.getName() == 'Corporaciones'>
          <#assign nav_items_base = nav_item.getChildren() />
          <#break>
      </#if>
    </#list>
<#elseif layout_friendly_url?contains('/empresas')>
    <#list nav_items as nav_item>
      <#if nav_item.getName() == 'Empresas'>
          <#assign nav_items_base = nav_item.getChildren() />
          <#break>
      </#if>
    </#list>
<#else>
  <#assign nav_items_base = nav_items />
</#if>



<#include "${full_templates_path}/menu-mobile.ftl" />