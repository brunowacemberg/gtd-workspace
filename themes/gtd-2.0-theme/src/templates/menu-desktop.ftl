<#if show_landing_page>
	<nav class="navbar navbar-expand-lg navigation-gtd nav-sticky only-desktop">
		<#if show_logo_menu>
			<div class="barra_navegacion__logoMovil movil_footer">
				<a href="${site_default_url}">
					<img class="lazyload" data-src="${header_movil_logotipos_base}" alt="logo movil" />
				</a>
			</div>
		</#if>
		<button class="navbar-buscador buscador--Gtd" type="button" aria-label="buscador" aria-labelledby="buscador">
			<div class="buscador-toggle">
				<div class="buscador">
					<img class="lazyload" data-src="${images_folder}/gtd/iconos/search-solid-blanco.svg" aria-labelledby="icono buscador" />
				</div>
			</div>
		</button>
		<div class="collapse navbar-collapse show" id="navbar-content">
			<ul class="navbar-nav mr-auto mb-2 mb-lg-0">
			</ul>
		</div>
	</nav>
<#else>
	<nav class="navbar navbar-expand-lg navigation-gtd nav-sticky only-desktop">
		<#if show_logo_menu>
			<div class="barra_navegacion__logoMovil movil_footer">
				<a href="${site_default_url}">
					<img class="lazyload" data-src="${header_movil_logotipos_base}" alt="logo escritorio" />
				</a>
			</div>
		</#if>
		<button class="navbar-buscador buscador--Gtd" type="button" aria-label="buscador" aria-labelledby="buscador">
			<div class="buscador-toggle">
				<div class="buscador">
					<img class="lazyload" data-src="${images_folder}/gtd/iconos/search-solid-blanco.svg" aria-labelledby="icono buscador" />
				</div>
			</div>
		</button>
		<div class="collapse navbar-collapse show" id="navbar-content">
			<ul class="navbar-nav mr-auto mb-2 mb-lg-0">
				<#--  <#list nav_items_base as nav_item>
					${nav_item.getName()}
					<#list nav_item.getChildren() as nav_child>
						${nav_child.getName()}
						<#list nav_child.getChildren() as nav_child2>
							${nav_child2.getName()}
						</#list>
					</#list>
				</#list>  -->
				<#list nav_items_base as nav_item>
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
						<#-- Mayoristas -->
						<#if nav_item.getName() != 'footer' && nav_item.getName() != 'Mayoristas' && nav_item.getName() != 'Negocios' && nav_item.getName() != 'Corporaciones' && nav_item.getName() != 'Empresas'>
							<li class="nav-item dropdown dropdown-mega position-static ${nav_item_css_class}" id="layout_${nav_item.getLayoutId()}" role="presentation">
								<a  class="nav-link dropdown-toggle" ${nav_item_attr_has_popup} href="${nav_item.getURL()}" ${nav_item.getTarget()} ><span><@liferay_theme["layout-icon"] layout=nav_item_layout /> ${nav_item.getName()}</span></a>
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
														<div  class="active">
															<h6><a aria-labelledby="layout_${nav_child.getLayoutId()}" href="${nav_child.getURL()}" ${nav_child.getTarget()} >${nav_child.getName()} </a></h6>
															<ul class="menu-segundo-nivel ">
																<#list nav_child.getChildren() as nav_child2>
																	<#assign promocionPagina = nav_child2.getLayout().getExpandoBridge().getAttribute("promoWeb")>

																	<#assign
																		nav_child2_css_class = ""
																	/>

																	<#if nav_child2.isSelected()>
																		<#assign
																			nav_child2_css_class = "selected"
																		/>
																	</#if>

																	<#if promocionPagina != "">
																		<li class="${nav_child2_css_class}" id="layout_${nav_child2.getLayoutId()}" role="presentation">
																			<a aria-labelledby="layout_${nav_child2.getLayoutId()}" href="${nav_child2.getURL()}" ${nav_child2.getTarget()} >${nav_child2.getName()} <span class="tag tag-terciario rojo ml-2">${promocionPagina}</span></a>
																		</li>
																	<#else>
																		<li class="${nav_child2_css_class}" id="layout_${nav_child2.getLayoutId()}" role="presentation">
																			<a aria-labelledby="layout_${nav_child2.getLayoutId()}" href="${nav_child2.getURL()}" ${nav_child2.getTarget()} >${nav_child2.getName()} </a>
																		</li>
																	</#if>

																</#list>
															</ul>
														</div>
													</div>
												</#list>
											</div>
										</div>
									</div>
								</div>
							</li>
						</#if>
						<#-- Mayoristas -->
					<#else>
						<li class="${nav_item_css_class}" id="layout_${nav_item.getLayoutId()}" role="presentation">
							<a  ${nav_item_attr_has_popup} href="${nav_item.getURL()}" ${nav_item.getTarget()} ><span><@liferay_theme["layout-icon"] layout=nav_item_layout /> ${nav_item.getName()}</span></a>
						</li>
					</#if>
				</#list>
			</ul>
		</div>
	</nav>
</#if>