<header id="js-header" class="u-header">
	<div class="u-header__section">
		
		<#if show_topbar == true>
		    <!-- Topbar -->
          	<div class="g-bg-main top-bar-menu" >
            	<div class="container g-py-5">
					<#assign preferences = freeMarkerPortletPreferences.getPreferences("articleId", "${topbar_content}") />
					<@liferay_portlet["runtime"]
						defaultPreferences="${preferences}"
						portletName="com_liferay_journal_content_web_portlet_JournalContentPortlet" 
						instanceId="top"
					/>
		        </div>
          	</div>
          	<!-- End Topbar -->
		</#if>
		
		<div class="container">
		    <!-- Nav -->
		    <nav class="js-mega-menu navbar navbar-expand-lg g-px-0 g-py-5 g-py-0--lg">
		      	<!-- Logo -->
		      	<a class="navbar-brand g-max-width-170 g-max-width-200--lg" href="${site_default_url}/home">
			    	<#if getterUtil.getBoolean(theme_settings["use_unify_logo"]!"", true)>
				  		<img class="img-fluid g-hidden-lg-down lazyload" data-src="${themeDisplay.getPathThemeRoot()}/images/logo.png" alt="Logo">
				        <img class="img-fluid g-width-80 g-hidden-md-down g-hidden-xl-up lazyload" data-src="${themeDisplay.getPathThemeRoot()}/images/logo-mini.png" alt="Logo">
				        <img class="img-fluid g-hidden-lg-up lazyload" data-src="${themeDisplay.getPathThemeRoot()}/images/logo.png" alt="Logo">
				    <#else>
						<img class="img-fluid g-hidden-lg-down lazyload" data-src="${site_logo}" />
					</#if> 
				</a>
		      	<!-- End Logo -->
		      	
				<!-- Responsive Toggle Button -->
		      	<button class="navbar-toggler navbar-toggler-right btn g-line-height-1 g-brd-none g-pa-0" type="button" aria-label="Toggle navigation" aria-expanded="false" aria-controls="navBar"  data-toggle="collapse" data-target="#navBar">
	            	<span class="hamburger hamburger--slider g-px-0">
		            	<span class="hamburger-box">
		                	<span class="hamburger-inner"></span>
		              	</span>
		            </span>
		    	</button>
		        <!-- End Responsive Toggle Button -->
			
			  	<!-- Navigation -->
				<div id="navBar" class="collapse navbar-collapse">
					<#include "${full_templates_path}/menu.ftl" />
				</div>
	  			<!-- End Navigation -->
			</nav>
			<!-- End Nav -->
		</div>
		<!-- End container -->
	</div>
	<!-- End header__section -->
</header>



<nav class="${nav_css_class}" id="navigation" role="navigation">
	<ul aria-label="<@liferay.language key="site-pages" />" role="menubar">
		<#list nav_items as nav_item>
			<#assign
				nav_item_attr_has_popup = ""
				nav_item_css_class = ""
				nav_item_layout = nav_item.getLayout()
			/>

			<#if nav_item.isSelected()>
				<#assign
					nav_item_attr_has_popup = "aria-haspopup='true'"
					nav_item_css_class = "selected"
				/>
			</#if>

			<li class="${nav_item_css_class}" id="layout_${nav_item.getLayoutId()}" role="presentation">
				<a aria-labelledby="layout_${nav_item.getLayoutId()}" ${nav_item_attr_has_popup} href="${nav_item.getURL()}" ${nav_item.getTarget()} role="menuitem"><span><@liferay_theme["layout-icon"] layout=nav_item_layout /> ${nav_item.getName()}</span></a>

				<#if nav_item.hasChildren()>
					<ul class="child-menu" role="menu">
						<#list nav_item.getChildren() as nav_child>
							<#assign
								nav_child_css_class = ""
							/>

							<#if nav_item.isSelected()>
								<#assign
									nav_child_css_class = "selected"
								/>
							</#if>

							<li class="${nav_child_css_class}" id="layout_${nav_child.getLayoutId()}" role="presentation">
								<a aria-labelledby="layout_${nav_child.getLayoutId()}" href="${nav_child.getURL()}" ${nav_child.getTarget()} role="menuitem">${nav_child.getName()}</a>
							</li>
						</#list>
					</ul>
				</#if>
			</li>
		</#list>
	</ul>
</nav>