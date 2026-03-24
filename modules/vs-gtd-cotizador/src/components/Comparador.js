import React from 'react';
import { Container, Row, Col, Nav, Tab, Accordion, Card } from 'react-bootstrap';
import helper from '../helper/helper';

const BoxCotizadorEmpty = () =>{
    return (<div className="box-cotizacion">
                <h4>Agregue productos a su cotización</h4>
            </div>)
}

const BoxCotizador = ({product, selectContratarClick}) =>{
    return (
        <div>
            <div className="cotizacion-resumen">
                <div className="row">
                    <div className="col-lg-7">
                        <h5>Total de tu cuenta:</h5>
                        <h3>{helper.currency(product.precio)}</h3>
                        <div className="text-center">
                            <small>IVA incluido</small>
                        </div>
                    </div>
                    <div className="col-lg-5">
                        <button className="btn btn-contratar-sm" onClick={()=>selectContratarClick(product)}>
                            <span className="icon-gtd-check"></span>
                            Contrata Aquí →
                        </button>
                    </div>
                </div>
                <div className="row">
                    <div className="col-sm-12">
                        <table className="table table-condensed">
                            <thead>
                                <tr>
                                    <th colSpan="2">Características Generales</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    helper.array(product.productosIncluye).map( (data, index) => 
                                        <tr key={index}>
                                            <td colSpan="2">{data.tituloProductosIncluye}</td>
                                        </tr>    
                                    )
                                }
                                {
                                    helper.array(product.cotizador.productosAdicionales).map( (data, index) => 
                                        <tr key={index}>
                                            <td colSpan="2" className="paso">{data.tituloPrdAdicional}</td>
                                        </tr>    
                                    )
                                }
                                <tr>
                                    <td>Precio instalación</td>
                                    <td>{helper.currency(product.costoInstalacion)}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            <div>
                {
                    helper.array(product.productosIncluye).map( (data, index) => 
                        <div className="box-cotizacion product-cotizador" key={index}>
                            <button className="btn btn-eliminar-producto">
                                <span className="glyphicon glyphicon-remove"></span>
                            </button>
                            <table className="table table-striped table-condensed table-info-producto">
                                <thead className="main-header">
                                    <tr>
                                        <th colSpan="2"><span className="icon-gtd-internet"></span> {data.tituloProductosIncluye}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td dangerouslySetInnerHTML={{__html: data.textoProductosIncluye}}></td>
                                        <td>{helper.currency(data.precioInc)}</td>
                                    </tr>
                                    <tr>
                                        <td>Descuento</td>
                                        <td><span className="discount">{helper.currency(data.descuentoInc)}</span></td>
                                    </tr>
                                </tbody>
                                <tfoot>
                                    <tr>
                                        <td>Total:</td>
                                        <td>{helper.currency(data.precioInc-data.descuentoInc)}</td>
                                    </tr>
                                    <tr>
                                        <td colSpan="2"><small></small></td>
                                    </tr>
                                </tfoot>
                            </table>
                            {
                                data.tipo && data.tipo.length > 0 &&
                                <div className="row">
                                    <div className="col-sm-12">
                                        <Accordion>
                                            <Card>
                                                <Accordion.Toggle as={Card.Header} eventKey="0">
                                                    Mostrar detalles
                                                    <span className="glyphicon glyphicon-triangle-right"></span>
                                                </Accordion.Toggle>
                                                <Accordion.Collapse eventKey="0">
                                                    <Card.Body>
                                                    {
                                                        data.tipo === "internet" &&
                                                            <table className="table table-striped table-condensed">
                                                                <thead>
                                                                    <tr>
                                                                        <th colSpan="2">Velocidad internet FTTH</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    <tr>
                                                                        <td>Velocidad Bajada Promedio Nacional FTTH</td>
                                                                        <td>{data.data.velBajadaNacFTTH}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>Velocidad Bajada Promedio Internacional FTTH</td>
                                                                        <td>{data.data.velBajadaIntFTTH}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>Velocidad Subida Promedio Nacional FTTH</td>
                                                                        <td>{data.data.velSubidaNacFTTH}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>Velocidad Subida Promedio Internacional FTTH</td>
                                                                        <td>{data.data.velSubidaIntFTTH}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>Velocidad Máxima Bajada</td>
                                                                        <td>{data.data.velMaxBajada}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>Velocidad Máxima Subida</td>
                                                                        <td>{data.data.velMaxSubida}s</td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                    }
                                                    {
                                                        data.tipo === "telefonia" &&
                                                        <div> 
                                                            <table className="table table-striped table-condensed">
                                                                <thead>
                                                                    <tr>
                                                                        <th colSpan="2">Segundo Local adicional (SLM)</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    <tr>
                                                                        <td>Normal</td>
                                                                        <td>{data.data.slmNormal}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>Reducido</td>
                                                                        <td>{data.data.slmReducido}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>Nocturno</td>
                                                                        <td>{data.data.slmNocturno}</td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                            <table className="table table-striped table-condensed">
                                                                <thead>
                                                                    <tr>
                                                                        <th colSpan="2">Tramo Local Móvil Segundo adicional</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    <tr>
                                                                        <td>Normal</td>
                                                                        <td>{data.data.tlmNormal}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>Reducido</td>
                                                                        <td>{data.data.tlmReducido}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>Nocturno</td>
                                                                        <td>{data.data.tlmNocturno}</td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                            <table className="table table-striped table-condensed">
                                                                <thead>
                                                                    <tr>
                                                                        <th colSpan="2">Cargo de Acceso Móviles Segundo adicional</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    <tr>
                                                                        <td>Normal</td>
                                                                        <td>{data.data.camNormal}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>Reducido</td>
                                                                        <td>{data.data.camReducido}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>Nocturno</td>
                                                                        <td>{data.data.camNocturno}</td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    }
                                                    {
                                                        data.tipo === "tv" &&
                                                            <table className="table table-striped table-condensed">
                                                                <thead>
                                                                    <tr>
                                                                        <th colSpan="2">Plan Televisión</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    <tr>
                                                                        <td>Total de Señales SD</td>
                                                                        <td>{data.data.totalSenalesSD}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>Canales abiertos</td>
                                                                        <td>{data.data.canalesAbiertos}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>Canales comerciales y regionales</td>
                                                                        <td>{data.data.canalesComReg}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>Canales abiertos HD</td>
                                                                        <td>{data.data.canalesAbiertosHD}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>Servicios Online</td>
                                                                        <td>{data.data.servOnline}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>Canales HD</td>
                                                                        <td>{data.data.canalesHD}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>Total canales</td>
                                                                        <td>{data.data.totalCanales}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>Decodificadores Incluidos</td>
                                                                        <td>{data.data.decoInc}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>Valor decodificador adicional</td>
                                                                        <td>{helper.currency(data.data.valorDecoAdic)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>Promocion Sucursal</td>
                                                                        <td>{data.data.promoSucursal}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>Canales Premium</td>
                                                                        <td>{data.data.canalesPremium}</td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                    }
                                                    </Card.Body>
                                                </Accordion.Collapse>
                                            </Card>
                                        </Accordion>
                                    </div>
                                </div>
                            }
                        </div>
                    )
                }
            </div>
            <div>
                {
                    helper.array(product.cotizador.productosAdicionales).length > 0 && 
                    <div className="box-cotizacion product-cotizador">
                    
                        <table className="table table-striped table-condensed table-info-producto">
                            <thead className="main-header">
                                <tr>
                                    <th colSpan="2"><span className="icon-gtd-productos-adicionales"></span> Productos Adicionales</th>
                                </tr>
                            </thead>
                        </table>
                            {
                                helper.array(product.cotizador.productosAdicionales).map( (data, index) => 
                                    <table className="table table-striped table-condensed table-info-producto" key={index}>
                                        <tbody>
                                            <tr>
                                                <td>{data.tituloPrdAdicional}</td>
                                                <td>{helper.currency(data.precioPrdAdicional)}</td>
                                            </tr>
                                            <tr>
                                                <td>Descuento</td>
                                                <td><span className="discount">{helper.currency(data.descuentoPrdAdicional)}</span></td>
                                            </tr>
                                        </tbody>
                                        <tfoot>
                                            <tr>
                                                <td>Total:</td>
                                                <td>{helper.currency(data.precioPrdAdicional-data.descuentoPrdAdicional)}</td>
                                            </tr>
                                        </tfoot>
                                    </table>
                                )
                            }
                    </div>
                }
            </div>
            <div className="cotizacion-footer">
                <button className="btn btn-contratar"  onClick={()=>selectContratarClick(product)}>
                    <span className="icon-gtd-check"></span>
                    Contrata Aquí →
                </button>
            </div>
        </div>
    );
}

const Comparador = ({isMobile, tab, product1, product2, selectTabClick, showComparatorClick, selectContratarClick}) => {
    return (
		<Col sm={12} className="productos-comparar">
            <div className="cotizador-header">
                {
                    isMobile ?
                        <div className="visible-xs">
                            <span className="icon-gtd-cotizacion"></span>
                            Productos a Comparar
                        </div>
                    :
                    <div className="media hidden-xs">
                        <div className="media-left">
                            <span className="icon-gtd-cotizacion"></span>
                        </div>
                        <div className="media-body">
                            Productos a Comparar
                        </div>
                    </div>
                }
            </div>
            <div className="cotizador-body">
                <Tab.Container activeKey={tab} defaultActiveKey={tab}>
                    <Nav variant="tabs" className="justify-content-end">
                        <Nav.Item className={tab==="cotizacion1"?"active":""}>
                            <Nav.Link href="javascript:function() { return false; }" onClick={()=>selectTabClick("cotizacion1")}>Cotización 1</Nav.Link>
                        </Nav.Item>
                        <Nav.Item className={tab==="cotizacion2"?"active":""}>
                            <Nav.Link href="javascript:function() { return false; }" onClick={()=>selectTabClick("cotizacion2")}>Cotización 2</Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                            <a href="javascript:function() { return false; }" className={product1&&product2?"":"disabled"} onClick={showComparatorClick} >Comparar</a>
                        </Nav.Item>
                    </Nav>
                    <Tab.Content>
                        <Tab.Pane eventKey="cotizacion1">
                            {
                                product1 ? <BoxCotizador product={product1} selectContratarClick={selectContratarClick} key="cotizacion1"/> : <BoxCotizadorEmpty />
                            }
                        </Tab.Pane>
                        <Tab.Pane eventKey="cotizacion2">
                            {
                                product2 ? <BoxCotizador product={product2} selectContratarClick={selectContratarClick} key="cotizacion2" /> : <BoxCotizadorEmpty />
                            }
                        </Tab.Pane>
                    </Tab.Content>
                </Tab.Container>
            </div>
        </Col>
	);
};

export default Comparador;