<#assign
    header_movil_logotipos_base = header_movil_logotipos
    nav_items_base = nav_items
/>

<#if layout_friendly_url?contains('/mayoristas') || layout_friendly_url?contains('/wholesalers')>
  <#assign
    header_movil_logotipos_base = header_movil_logotipos_mayorista
  />

  <#list nav_items as nav_item>
    <#if nav_item.getName() == 'Mayoristas' || nav_item.getName() == 'Wholesalers'>
        <#if nav_item.getChildren()??>
          <#assign nav_items_base = nav_item.getChildren() />
        </#if>
        <#break>
    </#if>
  </#list>
<#elseif layout_friendly_url?contains('/negocios')>
    <#list nav_items as nav_item>
      <#if nav_item.getName() == 'Negocios'>
          <#if nav_item.getChildren()??>
            <#assign nav_items_base = nav_item.getChildren() />
          </#if>
          <#break>
      </#if>
    </#list>
<#elseif layout_friendly_url?contains('/corporaciones')>
    <#list nav_items as nav_item>
      <#if nav_item.getName() == 'Corporaciones'>
          <#if nav_item.getChildren()??>
            <#assign nav_items_base = nav_item.getChildren() />
          </#if>
          <#break>
      </#if>
    </#list>
<#elseif layout_friendly_url?contains('/empresas')>
    <#list nav_items as nav_item>
      <#if nav_item.getName() == 'Empresas'>
          <#if nav_item.getChildren()??>
            <#assign nav_items_base = nav_item.getChildren() />
          </#if>
          <#break>
      </#if>
    </#list>
</#if>

<#include "${full_templates_path}/menu-desktop.ftl" />