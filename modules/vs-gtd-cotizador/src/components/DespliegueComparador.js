import React from 'react';
import { Container, Row, Col, Nav, Tab, Alert, Button } from 'react-bootstrap';
import helper from '../helper/helper';

const DespliegueComparador = ({product1, product2, showComparatorClick, selectContratarClick}) => {

    let prd1Internet = null;
    let prd2Internet = null;
    let prd1Telefonia = null;
    let prd2Telefonia = null;
    let prd1Tv = null;
    let prd2Tv = null;
    
    if(Array.isArray(product1.productosIncluye) && product1.productosIncluye.filter(data=>data.tipo==="internet").length>0){
        prd1Internet = product1.productosIncluye.filter(data=>data.tipo==="internet")[0];
    }else if(product1.productosIncluye.tipo==="internet"){
        prd1Internet = product1.productosIncluye;
    }
    if(Array.isArray(product2.productosIncluye) && product2.productosIncluye.filter(data=>data.tipo==="internet").length>0){
        prd2Internet = product2.productosIncluye.filter(data=>data.tipo==="internet")[0];
    }else if(product2.productosIncluye.tipo==="internet"){
        prd2Internet = product2.productosIncluye;
    }

    if(Array.isArray(product1.productosIncluye) && product1.productosIncluye.filter(data=>data.tipo==="telefonia").length>0){
        prd1Telefonia = product1.productosIncluye.filter(data=>data.tipo==="telefonia")[0];
    }else if(product1.productosIncluye.tipo==="telefonia"){
        prd1Telefonia = product1.productosIncluye;
    }
    if(Array.isArray(product2.productosIncluye) && product2.productosIncluye.filter(data=>data.tipo==="telefonia").length>0){
        prd2Telefonia = product2.productosIncluye.filter(data=>data.tipo==="telefonia")[0];
    }else if(product2.productosIncluye.tipo==="telefonia"){
        prd2Telefonia = product2.productosIncluye;
    }

    if(Array.isArray(product1.productosIncluye) && product1.productosIncluye.filter(data=>data.tipo==="tv").length>0){
        prd1Tv = product1.productosIncluye.filter(data=>data.tipo==="tv")[0];
    }else if(product1.productosIncluye.tipo==="tv"){
        prd1Tv = product1.productosIncluye;
    }
    if(Array.isArray(product2.productosIncluye) && product2.productosIncluye.filter(data=>data.tipo==="tv").length>0){
        prd2Tv = product2.productosIncluye.filter(data=>data.tipo==="tv")[0];
    }else if(product2.productosIncluye.tipo==="tv"){
        prd2Tv = product2.productosIncluye;
    }

    let mapADCConsolidado = [];

    (function(){
        let prd1ADC = Array.isArray(product1.cotizador.productosAdicionales)?product1.cotizador.productosAdicionales:[product1.cotizador.productosAdicionales];
        let prd2ADC = Array.isArray(product2.cotizador.productosAdicionales)?product2.cotizador.productosAdicionales:[product2.cotizador.productosAdicionales];

        prd1ADC.map(data => {
            let prd2 = prd2ADC.filter(data2=>data2.tituloPrdAdicional === data.tituloPrdAdicional);
            if(prd2.length > 0){
                mapADCConsolidado.push({prd1: data, prd2: prd2[0]});
                prd2ADC = prd2ADC.filter(data2=>data2.tituloPrdAdicional !== data.tituloPrdAdicional);
            } else {
                mapADCConsolidado.push({prd1: data, prd2: null});
            }
        });

        prd2ADC.map(data => {
            let prd1 = prd1ADC.filter(data2=>data2.tituloPrdAdicional === data.tituloPrdAdicional);
            if(prd1.length > 0){
                mapADCConsolidado.push({prd1: prd1[0], prd2: data});
            } else {
                mapADCConsolidado.push({prd1: null, prd2: data});
            }
        });
    })();

    return (
		<div className="despliegue-comparador">
            <button className="btn btn-close" onClick={showComparatorClick}>
                <span className="glyphicon glyphicon-remove"></span>
            </button>
            <h4>Comparador de planes</h4>
            <div className="col-comparador-inner">
                <table className="table-comparador table-comparador-heading table table-condensed">
                    <thead className="main-table-header">
                        <tr>
                            <th width="33%"></th>
                            <th width="33%"><span>Cotización 1</span></th>
                            <th width="33%"><span>Cotización 2</span></th>
                        </tr>
                    </thead>
                </table>
                {
                    (prd1Telefonia || prd2Telefonia) &&
                    <table className="table-comparador table table-condensed">
                        <thead className="main-table-header">
                            <tr>
                                <th width="33%">
                                    <h5>TELEFONÍA</h5>
                                </th>
                                <th width="33%"></th>
                                <th width="33%"></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <th>Tipo Plan</th>
                                <td>{prd1Telefonia?prd1Telefonia.tituloProductosIncluye:"-"}</td>
                                <td>{prd2Telefonia?prd2Telefonia.tituloProductosIncluye:"-"}</td>
                            </tr>
                            <tr>
                                <th>Valor Plan</th>
                                <td>{prd1Telefonia?helper.currency(prd1Telefonia.precioInc):"$0"}</td>
                                <td>{prd2Telefonia?helper.currency(prd2Telefonia.precioInc):"$0"}</td>
                            </tr>
                            <tr>
                                <th>Descuento Plan</th>
                                <td className="discount">{prd1Telefonia?helper.currency(prd1Telefonia.descuentoInc):"$0"}</td>
                                <td className="discount">{prd2Telefonia?helper.currency(prd2Telefonia.descuentoInc):"$0"}</td>
                            </tr>
                            <tr>
                                <th>Total Plan</th>
                                <td>{prd1Telefonia?helper.currency(prd1Telefonia.precioInc-prd1Telefonia.descuentoInc):"$0"}</td>
                                <td>{prd2Telefonia?helper.currency(prd2Telefonia.precioInc-prd2Telefonia.descuentoInc):"$0"}</td>
                            </tr>
                            <tr>
                                <th></th>
                                <td></td>
                                <td></td>
                            </tr>
                        </tbody>
                    </table>
                }
                {
                    (prd1Internet || prd2Internet) &&
                    <table className="table-comparador table table-condensed">
                        <thead className="main-table-header">
                            <tr>
                                <th width="33%">
                                    <h5>INTERNET</h5>
                                </th>
                                <th width="33%"></th>
                                <th width="33%"></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <th>Tipo Plan</th>
                                <td>{prd1Internet?prd1Internet.tituloProductosIncluye:"-"}</td>
                                <td>{prd2Internet?prd2Internet.tituloProductosIncluye:"-"}</td>
                            </tr>
                            <tr>
                                <th>Valor Plan</th>
                                <td>{prd1Internet?helper.currency(prd1Internet.precioInc):"$0"}</td>
                                <td>{prd2Internet?helper.currency(prd2Internet.precioInc):"$0"}</td>
                            </tr>
                            <tr>
                                <th>Descuento Plan</th>
                                <td className="discount">{prd1Internet?helper.currency(prd1Internet.descuentoInc):"$0"}</td>
                                <td className="discount">{prd2Internet?helper.currency(prd2Internet.descuentoInc):"$0"}</td>
                            </tr>
                            <tr>
                                <th>Total Plan</th>
                                <td>{prd1Internet?helper.currency(prd1Internet.precioInc-prd1Internet.descuentoInc):"$0"}</td>
                                <td>{prd2Internet?helper.currency(prd2Internet.precioInc-prd2Internet.descuentoInc):"$0"}</td>
                            </tr>
                        </tbody>
                        <tbody>
                            <tr>
                                <th colSpan="3">Velocidad internet FTTH</th>
                            </tr>
                            <tr>
                                <td>Velocidad Bajada Promedio Nacional FTTH</td>
                                <td>{prd1Internet?prd1Internet.data.velBajadaNacFTTH:""}</td>
                                <td>{prd2Internet?prd2Internet.data.velBajadaNacFTTH:""}</td>
                            </tr>
                            <tr>
                                <td>Velocidad Bajada Promedio Internacional FTTH</td>
                                <td>{prd1Internet?prd1Internet.data.velBajadaIntFTTH:""}</td>
                                <td>{prd2Internet?prd2Internet.data.velBajadaIntFTTH:""}</td>
                            </tr>
                            <tr>
                                <td>Velocidad Subida Promedio Nacional FTTH</td>
                                <td>{prd1Internet?prd1Internet.data.velSubidaNacFTTH:""}</td>
                                <td>{prd2Internet?prd2Internet.data.velSubidaNacFTTH:""}</td>
                            </tr>
                            <tr>
                                <td>Velocidad Subida Promedio Internacional FTTH</td>
                                <td>{prd1Internet?prd1Internet.data.velSubidaIntFTTH:""}</td>
                                <td>{prd2Internet?prd2Internet.data.velSubidaIntFTTH:""}</td>
                            </tr>
                            <tr>
                                <td>Velocidad Máxima Bajada</td>
                                <td>{prd1Internet?prd1Internet.data.velMaxBajada:""}</td>
                                <td>{prd2Internet?prd2Internet.data.velMaxBajada:""}</td>
                            </tr>
                            <tr>
                                <td>Velocidad Máxima Subida</td>
                                <td>{prd1Internet?prd1Internet.data.velMaxSubida:""}</td>
                                <td>{prd2Internet?prd2Internet.data.velMaxSubida:""}</td>
                            </tr>
                            <tr>
                                <th></th>
                                <td></td>
                                <td></td>
                            </tr>
                        </tbody>
                    </table>
                }
                {
                    (prd1Tv || prd2Tv) &&
                    <table className="table-comparador table table-condensed">
                        <thead className="main-table-header">
                            <tr>
                                <th width="33%">
                                    <h5>TV HD Interactiva</h5>
                                </th>
                                <th width="33%"></th>
                                <th width="33%"></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <th>Tipo Plan</th>
                                <td>{prd1Tv&&prd1Tv.tituloProductosIncluye.length?prd1Tv.tituloProductosIncluye:"-"}</td>
                                <td>{prd2Tv&&prd2Tv.tituloProductosIncluye.length?prd2Tv.tituloProductosIncluye:"-"}</td>
                            </tr>
                            <tr>
                                <th>Valor Plan</th>
                                <td>{prd1Tv?helper.currency(prd1Tv.precioInc):"$0"}</td>
                                <td>{prd2Tv?helper.currency(prd2Tv.precioInc):"$0"}</td>
                            </tr>
                            <tr>
                                <th>Descuento Plan</th>
                                <td className="discount">{prd1Tv?helper.currency(prd1Tv.descuentoInc):"$0"}</td>
                                <td className="discount">{prd2Tv?helper.currency(prd2Tv.descuentoInc):"$0"}</td>
                            </tr>
                            <tr>
                                <th>Total Plan</th>
                                <td>{prd1Tv?helper.currency(prd1Tv.precioInc-prd1Tv.descuentoInc):"$0"}</td>
                                <td>{prd2Tv?helper.currency(prd2Tv.precioInc-prd2Tv.descuentoInc):"$0"}</td>
                            </tr>
                        </tbody>
                        <tbody>
                            <tr>
                                <th colSpan="3">Plan Televisión</th>
                            </tr>
                            <tr>
                                <td>Total de Señales SD</td>
                                <td>{prd1Tv?prd1Tv.data.totalSenalesSD:"-"}</td>
                                <td>{prd2Tv?prd2Tv.data.totalSenalesSD:"-"}</td>
                            </tr>
                            <tr>
                                <td>Canales abiertos</td>
                                <td>{prd1Tv?prd1Tv.data.canalesAbiertos:"-"}</td>
                                <td>{prd2Tv?prd2Tv.data.canalesAbiertos:"-"}</td>
                            </tr>
                            <tr>
                                <td>Canales comerciales y regionales</td>
                                <td>{prd1Tv?prd1Tv.data.canalesComReg:"-"}</td>
                                <td>{prd2Tv?prd2Tv.data.canalesComReg:"-"}</td>
                            </tr>
                            <tr>
                                <td>Canales abiertos HD</td>
                                <td>{prd1Tv?prd1Tv.data.canalesAbiertosHD:"-"}</td>
                                <td>{prd2Tv?prd2Tv.data.canalesAbiertosHD:"-"}</td>
                            </tr>
                            <tr>
                                <td>Servicios Online</td>
                                <td>{prd1Tv?(prd1Tv.data.servOnline?"Si":"No"):"-"}</td>
                                <td>{prd2Tv?(prd2Tv.data.servOnline?"Si":"No"):"-"}</td>
                            </tr>
                            <tr>
                                <td>Canales HD</td>
                                <td>{prd1Tv?prd1Tv.data.canalesHD:"-"}</td>
                                <td>{prd2Tv?prd2Tv.data.canalesHD:"-"}</td>
                            </tr>
                            <tr>
                                <td>Total canales</td>
                                <td>{prd1Tv?prd1Tv.data.totalCanales:"-"}</td>
                                <td>{prd2Tv?prd2Tv.data.totalCanales:"-"}</td>
                            </tr>
                            <tr>
                                <td>Decodificadores Incluidos</td>
                                <td>{prd1Tv?prd1Tv.data.decoInc:"-"}</td>
                                <td>{prd2Tv?prd2Tv.data.decoInc:"-"}</td>
                            </tr>
                            <tr>
                                <td>Valor decodificador adicional</td>
                                <td>{prd1Tv?helper.currency(prd1Tv.data.valorDecoAdic):"-"}</td>
                                <td>{prd2Tv?helper.currency(prd2Tv.data.valorDecoAdic):"-"}</td>
                            </tr>
                            <tr>
                                <td>Promocion Sucursal</td>
                                <td>{prd1Tv?prd1Tv.data.promoSucursal:"-"}</td>
                                <td>{prd2Tv?prd2Tv.data.promoSucursal:"-"}</td>
                            </tr>
                            <tr>
                                <td>Canales Premium</td>
                                <td>{prd1Tv?prd1Tv.data.canalesPremium:"-"}</td>
                                <td>{prd2Tv?prd2Tv.data.canalesPremium:"-"}</td>
                            </tr>
                            <tr>
                                <th></th>
                                <td></td>
                                <td></td>
                            </tr>
                        </tbody>
                    </table>
                }
                {
                    mapADCConsolidado.length > 0 && mapADCConsolidado.map( (data, index) => 
                        <table className="table-comparador table table-condensed" key={index}>
                            <thead className="main-table-header">
                                <tr>
                                    <th width="33%">
                                        <h5>Productos Adicionales</h5>
                                    </th>
                                    <th width="33%"></th>
                                    <th width="33%"></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <th>Tipo Producto</th>
                                    <td>{data.prd1&&data.prd1.tituloPrdAdicional.length?data.prd1.tituloPrdAdicional:"-"}</td>
                                    <td>{data.prd2&&data.prd2.tituloPrdAdicional.length?data.prd2.tituloPrdAdicional:"-"}</td>
                                </tr>
                                <tr>
                                    <th>Valor Producto</th>
                                    <td>{data.prd1?helper.currency(data.prd1.precioPrdAdicional):"$0"}</td>
                                    <td>{data.prd2?helper.currency(data.prd2.precioPrdAdicional):"$0"}</td>
                                </tr>
                                <tr>
                                    <th>Descuento Producto</th>
                                    <td>{data.prd1?helper.currency(data.prd1.descuentoPrdAdicional):"$0"}</td>
                                    <td>{data.prd2?helper.currency(data.prd2.descuentoPrdAdicional):"$0"}</td>
                                </tr>
                                <tr>
                                    <th>Total Producto</th>
                                    <td>{data.prd1?(helper.currency(data.prd1.precioPrdAdicional-data.prd1.descuentoPrdAdicional)):"$0"}</td>
                                    <td>{data.prd2?(helper.currency(data.prd2.precioPrdAdicional-data.prd2.descuentoPrdAdicional)):"$0"}</td>
                                </tr>
                                <tr>
                                    <th></th>
                                    <td></td>
                                    <td></td>
                                </tr>
                            </tbody>
                        </table>
                    )
            }
                <table className="table-comparador table-comparador-footer table table-condensed">
                    <thead className="main-table-header">
                        <tr>
                            <th width="33%">
                                <h5>Características Generales</h5>
                            </th>
                            <th width="33%"></th>
                            <th width="33%"></th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <th>Costo de Instalación</th>
                            <td>{helper.currency(product1.costoInstalacion)}</td>
                            <td>{helper.currency(product2.costoInstalacion)}</td>
                        </tr>
                        <tr>
                            <th><strong>TOTAL</strong></th>
                            <td>{helper.currency(product1.precio)}</td>
                            <td>{helper.currency(product2.precio)}</td>
                        </tr>
                        <tr>
                            <th></th>
                            <td>
                                <button type="button" className="btn btn-contratar" onClick={()=>selectContratarClick(product1)}>
                                    <span className="icon-gtd-check"></span> Contrata Aquí
                                </button>
                            </td>
                            <td>
                                <button type="button" className="btn btn-contratar" onClick={()=>selectContratarClick(product2)}>
                                    <span className="icon-gtd-check"></span> Contrata Aquí
                                </button>
                            </td>
                        </tr>
                    </tbody>
                    <tfoot>
                        <tr>
                            <td></td>
                            <td colSpan="2">
                                <p>* Valor incluye IVA</p>
                                <p>* Precios vigentes al {helper.nowString()}</p>
                            </td>
                        </tr>
                    </tfoot>
                </table>
            </div>
        </div>
	);
};

export default DespliegueComparador;