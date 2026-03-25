<header id="banner" role="banner">
<#if show_landing_page>
 <div class="barra_navegacion">

        <div class="barra_navegacion__logo  desktop_footer">
            <a href="${site_default_url}">
        	    <img alt="${logo_description}"  class="lazyload" data-src="${site_logo}"  />
            </a>

        </div>
        <#if css_class ?contains("mobile")>
            <#if has_navigation && is_setup_complete>
                <#include "${full_templates_path}/menu-mobile-init.ftl" />
            </#if>
        <#else>
            <#if has_navigation && is_setup_complete>
                <#include "${full_templates_path}/menu-desktop-init.ftl" />
            </#if>
        </#if>

    </div>



<#else>
    <div class="barra_navegacion">
        <div class="desktop_footer2">
                <div class="menu-principal-sitios-movil">
                </div>

            <div class="menu-principal-sitios desktop_footer">

                <div class="rightPosition">
                    <div class="contentRrss-Header">
                        ${header_redes_sociales}
                    </div>
                </div>

            </div>
        </div>
        <div class="barra_navegacion__logo  desktop_footer">
            <a href="${site_default_url}">
        	    <img alt="${logo_description}"  class="lazyload" data-src="${site_logo}"  />
            </a>
        </div>
        <#if has_navigation && is_setup_complete>
            <#include "${full_templates_path}/menu-mobile-init.ftl" />
            <#include "${full_templates_path}/menu-desktop-init.ftl" />
        </#if>

    </div>
    </#if>
</header>



