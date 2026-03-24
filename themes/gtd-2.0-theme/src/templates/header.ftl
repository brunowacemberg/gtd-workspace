<header id="banner" role="banner">
    <#assign userAgent = request.getHeader("User-Agent") />
    <#assign tablet = userAgent?index_of("Android") />
    <div class="barra_navegacion">
        <#if show_landing_page>
            <#if show_logo_menu>
                <div class="barra_navegacion__logo  desktop_footer">
                    <a href="${site_default_url}">
                        <img alt="${logo_description}" data-src="${site_logo}" aria-label="link logo" class="lazyload" style="width: 136px;
  height: 142px"/>
                    </a>
                </div>
            </#if>
        <#else>
            <div class="desktop_footer2">
                <div class="menu-principal-sitios-movil">
                    <div class="segmentoMovil only-mobile">
                        <#if has_navigation && is_setup_complete>
                            <#assign secondaryNavigationPreferencesMap = {"portletSetupPortletDecoratorId": "barebone", "rootLayoutType": "relative", "siteNavigationMenuType": "2"} />
                            <#assign preferences = freeMarkerPortletPreferences.getPreferences(secondaryNavigationPreferencesMap ) />
                            <@liferay.navigation_menu instance_id="header_segments_menu_movil" default_preferences=preferences />
                        </#if>
                    </div>
                </div>
                <div class="menu-principal-sitios desktop_footer">
                    <#if has_navigation && is_setup_complete>
                        <#assign secondaryNavigationPreferencesMap = {"portletSetupPortletDecoratorId": "barebone", "rootLayoutType": "relative", "siteNavigationMenuType": "2"} />
                        <#assign preferences = freeMarkerPortletPreferences.getPreferences(secondaryNavigationPreferencesMap ) />
                        <@liferay.navigation_menu instance_id="header_segments_menu" default_preferences=preferences />
                    </#if>
                    <#if show_nav_segmento_derecho == "true">
                        <div class="rightPosition">
                            <#if has_navigation && is_setup_complete>
                                <#assign secondaryNavigationPreferencesMap = {"portletSetupPortletDecoratorId": "barebone", "rootLayoutType": "relative", "siteNavigationMenuType": "2"} />
                                <#assign preferences = freeMarkerPortletPreferences.getPreferences(secondaryNavigationPreferencesMap ) />
                                <@liferay.navigation_menu instance_id="header_menu_right" default_preferences=preferences />
                            </#if>
                        </div>
                    </#if>
                </div>
            </div>

            <div class="barra_navegacion__logo  desktop_footer">
                <a href="${site_default_url}">
                    <img alt="${logo_description}" data-src="${site_logo}" aria-label="link logo" class="lazyload" style="width: 136px;
  height: 142px"/>
                </a>
            </div>
        </#if>
        <#if has_navigation && is_setup_complete>
            <#include "${full_templates_path}/menu-mobile-init.ftl" />
            <#include "${full_templates_path}/menu-desktop-init.ftl" />
        </#if>
    </div>
</header>



