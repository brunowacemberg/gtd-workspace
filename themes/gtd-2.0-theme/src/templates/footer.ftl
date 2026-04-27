<#if show_landing_page>
  <div class="contentFooter desktop_footer">
    <img data-src="${footer_logotipo}" alt="" class="lazyload">
    <span class="small">${footer_derechos_base}</span>
    <div class="contentRrss">
      ${footer_redes_sociales_base}
    </div>
    <p class="float-right">${footer_direccion_base}</p>
  </div>

  <div class="contentFooter Movil only-mobile">
      <img data-src="${footer_logotipo}" alt="" class="lazyload">
      <p class="float-right">${footer_direccion_base}</p>
      <span class="small float-right">${footer_derechos_base}</span>
    <div class="ContentMovil--info">
      <div class="callCenter">
        Call Center
        <span>${footer_callcenter_base}</span>
      </div>
      <div class="contentRrss">
        ${footer_redes_sociales_base}
      </div>
    </div>
  </div>

<#else>

    <div class="container only-mobile" >
      <div class="row justify-content-md-center">
            <#list nav_items_base as nav_item>
              <#assign child_name = nav_item.getName() />
              <#if (child_name = 'footer') >

                  <#list nav_item.getChildren() as nav_child2>
                    <#assign child_name2 = nav_child2.getName() />
                    <#--  PRIMERA COLUMNA  -->
                    <#if (child_name2 = 'primera columna') >

                      <div class="col-md-12">

                        <#list nav_child2.getChildren() as nav_child3>
                        <div class="mostrar">
                          <h6> <span> ${nav_child3.getName()}</span> </h6>
                            <ul class="content--desplegable">
                              <#list nav_child3.getChildren() as nav_child4>
                                <li><a href="${nav_child4.getURL()}" data-senna-off="true">${nav_child4.getName()}</a></li>
                              </#list>
                            </ul>
                        </div>
                        </#list>

                      </div>

                    </#if>
                  </#list>

                  <#list nav_item.getChildren() as nav_child2>
                    <#assign child_name2 = nav_child2.getName() />
                    <#--  SEGUNDA COLUMNA  -->
                    <#if (child_name2 = 'segunda columna') >

                      <div class="col-md-12 ">

                        <#list nav_child2.getChildren() as nav_child3>
                        <div class="mostrar">
                          <h6><span>${nav_child3.getName()}</span> </h6>
                            <ul class="content--desplegable">
                              <#list nav_child3.getChildren() as nav_child4>
                                <li><a href="${nav_child4.getURL()}" data-senna-off="true">${nav_child4.getName()}</a></li>
                              </#list>
                            </ul>
                        </div>
                        </#list>

                      </div>

                    </#if>
                  </#list>


                  <#list nav_item.getChildren() as nav_child2>
                    <#assign child_name2 = nav_child2.getName() />
                    <#--  TERCERA COLUMNA  -->
                    <#if (child_name2 = 'tercera columna') >

                      <div class="col-md-12">

                        <#list nav_child2.getChildren() as nav_child3>
                        <div class="mostrar">
                          <h6><span>${nav_child3.getName()}</span></h6>
                            <ul class="content--desplegable">
                              <#list nav_child3.getChildren() as nav_child4>
                                <li><a href="${nav_child4.getURL()}" data-senna-off="true">${nav_child4.getName()}</a></li>
                              </#list>
                            </ul>
                        </div>
                        </#list>

                      </div>

                    </#if>
                  </#list>



                  <#list nav_item.getChildren() as nav_child2>
                    <#assign child_name2 = nav_child2.getName() />
                    <#--  CUARTA COLUMNA  -->
                    <#if (child_name2 = 'cuarta columna') >

                      <div class="col-md-12">
                        ${footer_col_4_base}
                      </div>

                    </#if>
                  </#list>


              </#if>
            </#list>

      </div>
    </div>
    <div class="contentFooter Movil only-mobile">
        <img data-src="${footer_logotipo}" alt="" class="lazyload">
        <p class="float-right">${footer_direccion_base}</p>
        <span class="small float-right">${footer_derechos_base}</span>
      <div class="ContentMovil--info">
        <div class="callCenter">
          Call Center
          <span>${footer_callcenter_base}</span>
        </div>
        <div class="contentRrss">
          ${footer_redes_sociales_base}
        </div>
      </div>
    </div>

    <div class="container only-desktop" >
      <div class="row justify-content-md-center">
            <#list nav_items_base as nav_item>
              <#assign child_name = nav_item.getName() />
              <#if (child_name = 'footer') >

                  <#list nav_item.getChildren() as nav_child2>
                    <#assign child_name2 = nav_child2.getName() />
                    <#--  PRIMERA COLUMNA  -->
                    <#if (child_name2 = 'primera columna') >

                      <div class="col-md-12 col-lg-3">

                        <#list nav_child2.getChildren() as nav_child3>
                          <h6>${nav_child3.getName()}</h6>
                            <ul>
                              <#list nav_child3.getChildren() as nav_child4>
                                <li><a href="${nav_child4.getURL()}" data-senna-off="true">${nav_child4.getName()}</a></li>
                              </#list>
                            </ul>
                        </#list>

                      </div>

                    </#if>
                  </#list>

                  <#list nav_item.getChildren() as nav_child2>
                    <#assign child_name2 = nav_child2.getName() />
                    <#--  SEGUNDA COLUMNA  -->
                    <#if (child_name2 = 'segunda columna') >

                      <div class="col-md-12 col-lg-3">

                        <#list nav_child2.getChildren() as nav_child3>
                          <h6>${nav_child3.getName()}</h6>
                            <ul>
                              <#list nav_child3.getChildren() as nav_child4>
                                <li><a href="${nav_child4.getURL()}" data-senna-off="true">${nav_child4.getName()}</a></li>
                              </#list>
                            </ul>
                        </#list>

                      </div>

                    </#if>
                  </#list>


                  <#list nav_item.getChildren() as nav_child2>
                    <#assign child_name2 = nav_child2.getName() />
                    <#--  TERCERA COLUMNA  -->
                    <#if (child_name2 = 'tercera columna') >

                      <div class="col-md-12 col-lg-3">

                        <#list nav_child2.getChildren() as nav_child3>
                          <h6>${nav_child3.getName()}</h6>
                            <ul>
                              <#list nav_child3.getChildren() as nav_child4>
                                <li><a href="${nav_child4.getURL()}" data-senna-off="true">${nav_child4.getName()}</a></li>
                              </#list>
                            </ul>
                        </#list>

                      </div>

                    </#if>
                  </#list>



                  <#list nav_item.getChildren() as nav_child2>
                    <#assign child_name2 = nav_child2.getName() />
                    <#--  CUARTA COLUMNA  -->
                    <#if (child_name2 = 'cuarta columna') >

                      <div class="col-md-12 col-lg-3">
                        ${footer_col_4_base}
                      </div>

                    </#if>
                  </#list>


              </#if>
            </#list>

      </div>

    </div>
    <div class="contentFooter desktop_footer only-desktop">
      <img data-src="${footer_logotipo}" alt="" class="lazyload">
      <span class="small">${footer_derechos_base}</span>
      <div class="contentRrss">
        ${footer_redes_sociales_base}
      </div>
      <p class="float-right">${footer_direccion_base}</p>
    </div>

</#if>