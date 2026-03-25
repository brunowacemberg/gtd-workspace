
<nav class="navbar navbar-expand-lg navigation-gtd-movil only-mobile">
		<div class="barra_navegacion__logoMovil ">
			<a href="${site_default_url}">
            	<img  class="lazyload" data-src="${header_movil_logotipos}" alt="">
			</a>
        </div>
		<button class="navbar-buscador buscador--GtdMovil" type="button">
			<div class="buscador-toggle">
				<div class="buscador">
					<img  class="lazyload" data-src="${images_folder}/securesoft/iconos/search-solid-blanco.svg" />
				</div>
				<div class="buscadorCerrar">
					<img  class="lazyload" data-src="${images_folder}/gtd/iconos/cerrar.png" />
				</div>
			</div>
		</button>
		<button class="navbar-toggler-gtd collapsed" type="button">
			<div class="hamburger-toggle-gtd">
			<div class="hamburger">
				<span></span>
				<span></span>
				<span></span>
			</div>
			</div>
		</button>
      <div class="collapse navbar-collapse" id="navbar-content">
        <ul class="navbar-nav-movil mr-auto mb-2 mb-lg-0">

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
					<#if nav_item.getName() != 'footer' && nav_item.getName() != 'Mayoristas'>
					<li class="Menu_primer_nivel">
						<div class="menu_primer">
							<span class="">${nav_item.getName()}</span>
						</div>
						<div class="SubMenu_segundo_nivel">
							<div class="volver_primer_nivel">
								<span>${nav_item.getName()}</span>
							</div>
							<div class="segundo_nivel">
							<#assign x = 0>
							<#list nav_item.getChildren() as nav_child>

									<#if x == 0>
									<div  class="tabs-segundo_nivel active">
									<#else>
									<div  class="tabs-segundo_nivel">
									</#if>
										<h6><a href="${nav_child.getURL()}" class="menu-segundo-nivel">${nav_child.getName()}</a></h6>

										<ul class="menu_segundo_nivel">
											<#list nav_child.getChildren() as nav_child2>
											<#--<#assign promocionPagina = nav_child2.getLayout().getExpandoBridge().getAttribute("promoWeb")>-->

												<#assign
													nav_child2_css_class = ""
												/>

												<#if nav_child2.isSelected()>
													<#assign
														nav_child2_css_class = "selected"
													/>
												</#if>
												<#--<#if promocionPagina != "">
													<li>
														<a href="${nav_child2.getURL()}"  >${nav_child2.getName()} <span class="tag tag-terciario rojo ml-2">${promocionPagina}</span></a>
													</li>
												<#else> -->
													<li>
														<a href="${nav_child2.getURL()}"  >${nav_child2.getName()} </a>
													</li>
												<#--</#if>-->


											</#list>
										</ul>
									</div>
									<#assign x++>
							</#list>
							</div>
						</div>
					</li>
					</#if>
				<#else>
				<li class="primer_nivel_sin_hijos" >
					<a  href="${nav_item.getURL()}" ><span>${nav_item.getName()}</span></a>
				</li>
				</#if>

		</#list>

        </ul>

      </div>
</nav>
