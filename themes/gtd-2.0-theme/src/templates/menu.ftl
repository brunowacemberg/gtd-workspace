<ul class="navbar-nav align-items-lg-center g-py-30 g-py-0--lg ml-auto">
	<#list nav_items as nav_item>
		<#assign nav_item_link = nav_item.getURL() />

		<#if nav_item.hasChildren()>
			<#assign nav_item_link = "#!"/>
		</#if>

		<li class="nav-item hs-has-mega-menu" data-animation-in="fadeIn" data-animation-out="fadeOut" data-position="left">
			<a href="${nav_item_link}" id="mega-menu-label-${nav_item.getLayoutId()}" aria-label="menu item" class="nav-link g-color-primary--hover g-font-size-15 g-font-size-17--xl g-px-15--lg g-py-10 g-py-30--lg" aria-haspopup="true" aria-expanded="false">
            	${nav_item.getName()}
              	<#if nav_item.hasChildren()> <i class="hs-icon hs-icon-arrow-bottom g-font-size-11 g-ml-7"></i> </#if>
            </a>

			<#if nav_item.hasChildren()>
				<!-- Mega Menu -->
                <div class="w-100 <#if usemegamenu == true> hs-mega-menu </#if> u-shadow-v39 g-brd-around g-brd-7 g-brd-white g-bg-secondary g-text-transform-none g-pa-30 g-pa-50--lg g-my-20 g-my-0--lg" aria-labelledby="mega-menu-label-${nav_item.getLayoutId()}">
                	<span class="d-block h1 g-brd-bottom g-brd-2 g-brd-main pb-2 mb-5">${nav_item.getName()}</span>

	                <div class="row">
	                  	<#if usemegamenu == true>
							<#include "${full_templates_path}/mega_menu.ftl" />
						<#else>
							<ul class="list-unstyled g-pr-30 mb-0">
								<#list nav_item.getChildren() as nav_child>
									<li class="py-2">
	                              		<a class="d-flex g-color-main g-color-primary--hover g-text-underline--none--hover g-py-5" href="${nav_child.getURL()}" aria-label="menu subitem">
	                                		${nav_child.getName()}
	                                		<i class="g-color-primary g-font-size-15 g-pos-rel g-top-5 ml-auto material-icons">arrow_forward</i>
	                              		</a>
	                            	</li>
								</#list>
							</ul>
						</#if>
	                </div>
                </div>
			</#if>
		</li>
	</#list>
</ul>
