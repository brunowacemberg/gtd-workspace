import React from 'react';

const Sidebar = ({category, categorySelected, categoryOnClick}) => {
    return (
		<div className="hidden-xs">
            <h3>Nuestros Productos</h3>
            <div>
                <div>
                    <ul className="cotizador-categories list-unstyled loaded">
                        <li className="cotizador-category-group">
                            <a className="category-group-header" href="javascript:function() { return false; }">{category.name}</a>
                            <ul className="cotizador-main-categories">
                                {   category.childs.length > 0 &&
                                    category.childs.map(data =>
                                        <li key={data.categoryId} className={(categorySelected==data.categoryId?" active":"")}>
                                            <a className={"cotizador-category media"} href="javascript:function() { return false; }" 
                                                onClick={()=>categoryOnClick(data.categoryId)}>
                                                <div className="media-left media-middle">
                                                    <span className="icon-gtd-internet"></span>
                                                </div>
                                                <div className="media-body media-middle">
                                                    {data.name}
                                                </div>
                                            </a>
                                            {
                                                data.childs && (categorySelected == data.categoryId || data.childs.filter(c => c.categoryId == categorySelected).length > 0) && 
                                                <ul className="cotizador-sub-categories">
                                                    {   data.childs.map(data2 =>
                                                            <li key={data2.categoryId} className={(categorySelected==data2.categoryId?" active":"")}>
                                                                <a href="javascript:function() { return false; }" 
                                                                    onClick={()=>categoryOnClick(data2.categoryId)}>
                                                                    {data2.name}
                                                                </a>
                                                            </li>
                                                        )
                                                    }
                                                </ul>
                                            }
                                        </li>
                                    )
                                }
                            </ul>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="informacion-sidebar">
                <div></div>
            </div>
        </div>
	);
};

export default Sidebar;