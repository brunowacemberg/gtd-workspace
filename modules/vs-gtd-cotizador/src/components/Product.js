import React from 'react';
import { Container, Row, Col, Nav, Tab, Alert, Button } from 'react-bootstrap';
import helper from '../helper/helper';

const Product = ({product, isDestacado, selectProductClick}) => {
    return (
		<div className={"product-wrapper featured-product"+(isDestacado?" destacado":"")}>
            <div className="product-internet">
                <div className="product-header">
                    <div className="product-header-bottom hidden-xs">
                        <div className="precio-producto">
                            <span>{helper.currency(product.precio)}</span>{product.periocidad}
                        </div>
                    </div>
                </div>
                <div className="product-body">
                    <div className="precio-instalacion" dangerouslySetInnerHTML={{__html: product.cotizador.descripcionCotizador}}></div>
                    <div className="info-plan">
                        <h5>
                            {product.titulo}
                        </h5>
                        <div className='epigrafeCotizador' dangerouslySetInnerHTML={{__html: product.cotizador.epigrafeCotizador}}></div>
                        {
                            /*
                        <span className="extra-info-plan">
                            <small className="info-plan-internet">megas</small>
                        </span>
                        <div className="small-info">
                            <small className="info-plan-internet">Internet Hogar</small>
                            <small className="info-plan-internet">Red Fibra Óptica</small>
                        </div>
                        */}
                    </div>
                </div>
                <div className="product-footer">
                    {
                        product.Masinfo && product.Masinfo.length > 0 &&
                        <a className="btn-mas-informacion" target="_blank" href={product.Masinfo}>Más información</a>
                    }
                    <Button className="boton-principal boton-principal__pos" onClick={()=>selectProductClick(product)}>
						<p>Cotiza aquí</p>
						<div className="boton-flecha">
							<div className="icono-flecha-derecha"></div>
						</div>
					</Button>
                </div>
            </div>
        </div>
	);
};

export default Product;