<#assign child_size = nav_item.getChildren()?size />
<#assign items_per_column = (child_size / 4)?floor />
	
<#assign items_per_column1 = items_per_column />
<#if (child_size % 4 >= 1) >
	<#assign items_per_column1 = items_per_column1 +1 />
</#if>



<#assign items_per_column2 = items_per_column1 + items_per_column />
<#if (child_size % 4 >= 2) >
	<#assign items_per_column2 =  items_per_column2 +1 />
</#if>

<#assign items_per_column3 = items_per_column2 + items_per_column />
<#if (child_size % 4 >= 3) >
	<#assign items_per_column3 = items_per_column3 +1 />
</#if>

<div class="col-sm-6 col-lg-3">
	<!-- Links -->
  	<ul class="list-unstyled g-pr-30 mb-0">
	  	<#assign count = 1 />
	  	
		<#list nav_item.getChildren() as nav_child>
        	<li class="py-2">
              <a class="d-flex g-color-main g-color-primary--hover g-text-underline--none--hover g-py-5" href=" ${nav_child.getURL()}">
                ${nav_child.getName()}
                <i class="g-color-primary g-font-size-15 g-pos-rel g-top-5 ml-auto material-icons">arrow_forward</i>
              </a>
            </li>
                            
		    <#if (count == items_per_column1) >
				</ul>
			  	<!-- End Links -->
			</div>
			<div class="col-sm-6 col-lg-3">
			  	<!-- Links -->
			  	<ul class="list-unstyled g-pr-30 mb-0">
		    <#elseif (count == items_per_column2) >
				</ul>
			  	<!-- End Links -->
			</div>
			<div class="col-sm-6 col-lg-3">
			  	<!-- Links -->
			  	<ul class="list-unstyled g-pr-30 mb-0">
		    <#elseif (count == items_per_column3) >
				</ul>
			  	<!-- End Links -->
			</div>
			<div class="col-sm-6 col-lg-3">
			  	<!-- Links -->
			  	<ul class="list-unstyled g-pr-30 mb-0">
		    </#if>
		                        
			<#assign count = count +1 />
		</#list>
	</ul>
  	<!-- End Links -->
</div>
