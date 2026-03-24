<nav class="navbar navbar-expand-lg navigation-gtd nav-sticky">
		<div class="barra_navegacion__logoMovil movil_footer">
            <img class="lazyload" data-src="${images_folder}/gtd/logotipos/Logo-Gtd-blanco.svg" alt="logotipo gtd">
        </div>
		<button class="navbar-buscador" type="button" aria-label="buscador gtd">
			<div class="buscador-toggle">
				<div class="buscador">
					<img class="lazyload" alt="buscador gtd" data-src="${images_folder}/gtd/iconos/search-solid-blanco.svg" />
				</div>
			</div>
		</button>
		<button class="navbar-toggler collapsed" alt="menu gtd colapsado" type="button" data-bs-toggle="collapse" data-bs-target="#navbar-content">
			<div class="hamburger-toggle">
			<div class="hamburger">
				<span></span>
				<span></span>
				<span></span>
			</div>
			</div>
		</button>
      <div class="collapse navbar-collapse" id="navbar-content">
        <ul class="navbar-nav mr-auto mb-2 mb-lg-0">
		<#--  <#list nav_items as nav_item>
			${nav_item.getName()}
			<#list nav_item.getChildren() as nav_child>
				${nav_child.getName()}
				<#list nav_child.getChildren() as nav_child2>
					${nav_child2.getName()}
				</#list>
			</#list>
		</#list>  -->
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



				<#if nav_item.hasChildren()>
				<li class="nav-item dropdown dropdown-mega position-static ${nav_item_css_class}" id="layout_${nav_item.getLayoutId()}" role="presentation">
					<a  class="nav-link dropdown-toggle" ${nav_item_attr_has_popup} alt="menu item" href="${nav_item.getURL()}" ${nav_item.getTarget()} ><span><@liferay_theme["layout-icon"] layout=nav_item_layout /> ${nav_item.getName()}</span></a>
					<div class="dropdown-menu shadow">
						<div class="mega-content px-4">
							<div class="despliegue-megaMenu">
								<div class="row">
									<div class="col-md-12 float-left movil_footer">
										<div class="volver-primer">
											<span>${nav_item.getName()}</span>
										</div>
									</div>

									<#list nav_item.getChildren() as nav_child>
										<div class="col-md-2 float-left">
											<div  class="segundo-nivel active">
											<h6>${nav_child.getName()}</h6>

												<ul class="menu-segundo-nivel ">
													<#list nav_child.getChildren() as nav_child2>
														<#assign
															nav_child2_css_class = ""
														/>

														<#if nav_child2.isSelected()>
															<#assign
																nav_child2_css_class = "selected"
															/>
														</#if>


														<li class="${nav_child2_css_class}" id="layout_${nav_child2.getLayoutId()}" role="presentation">
															<a aria-labelledby="layout_${nav_child2.getLayoutId()}" href="${nav_child2.getURL()}" ${nav_child2.getTarget()} >${nav_child2.getName()}</a>
														</li>
													</#list>
												</ul>
											</div>
										</div>
									</#list>
								</div>
							</div>
						</div>
					</div>

				<#else>
				<li class="${nav_item_css_class}" id="layout_${nav_item.getLayoutId()}" role="presentation">
					<a  ${nav_item_attr_has_popup} href="${nav_item.getURL()}" aria-label="menu subitem" ${nav_item.getTarget()} ><span><@liferay_theme["layout-icon"] layout=nav_item_layout /> ${nav_item.getName()}</span></a>

				</#if>
			</li>
		</#list>

        </ul>

      </div>
</nav>
