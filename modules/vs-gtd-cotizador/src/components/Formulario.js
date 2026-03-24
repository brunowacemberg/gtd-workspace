import React, { useState } from 'react';
import { Form, Row, Col, Button, Alert } from 'react-bootstrap';
import ReCAPTCHA from "react-google-recaptcha";
import helper from '../helper/helper';

const Formulario = ({product, formSuccess, saveFormClick, isModeGTD, msgError, volverClick}) => {

    const [form, setForm] = useState({nombre: "", email: "", fono: "", rut: "", ciudad: "", direccion: "", captcha: ""});
    const [submitted, setSubmitted] = useState(false);

    const handleSaveForm = (event) => {
        event.preventDefault();
        event.stopPropagation();
        setSubmitted(true);
        if(form.nombre.length && helper.validation.email(form.email) && form.fono.length && form.ciudad.length && form.direccion.length
            && helper.rut.validateRut(form.rut) && form.captcha && form.captcha.length){
                saveFormClick(form);
            }
    }

    return (
		<div className="formulario-contratacion-component">
            <div className="header-form-cotizacion">
                <a href="javascript:function() { return false; }" onClick={volverClick}><span className="glyphicon glyphicon-chevron-left"></span>Seguir cotizando</a>
                <h3>
                    Solicitud de <strong>Contrato</strong>
                </h3>
            </div>
            {
                formSuccess ?
                <Row>
                    <Col sm={12}>
                        <div className="mt-3">
                            <p className="text-center"><img class="lazyload" data-src="https://www.gtd.cl/images/6ad985a4174d990b6c3d42ca77ec0627/original.png" alt="" width="66" height="65"/></p>
                            <p className="text-center"><strong>Gracias por elegir {isModeGTD?'Gtd':'Telsur'}</strong></p>
                            <p className="text-center"><br/>Tu solicitud ha sido enviada correctamente, uno de nuestros ejecutivos se pondrá en contacto contigo a la brevedad</p>
                        </div>
                    </Col>
                </Row>
                :
                <Form noValidate className="form-horizontal form-cotizacion" onSubmit={handleSaveForm}>
                    <fieldset>
                        <div>
                            <legend>Productos a Contratar</legend>
                            <table className="table table-condensed table-bordered table-resumen-contratacion">
                                <thead>
                                    <tr>
                                        <th>Producto</th>
                                        <th>Precio</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        product && helper.array(product.productosIncluye).map( (data, index) =>
                                            <tr key={index}>
                                                <td>{data.tituloProductosIncluye}</td>
                                                <td>{helper.currency(data.precioInc-data.descuentoInc)}</td>
                                            </tr>
                                        )
                                    }
                                    {
                                        product && helper.array(product.cotizador.productosAdicionales).map( (data, index) => 
                                            <tr key={index}>
                                                <td>{data.tituloPrdAdicional}</td>
                                                <td>{helper.currency(data.precioPrdAdicional-data.descuentoPrdAdicional)}</td>
                                            </tr>
                                        )
                                    }
                                    
                                    {
                                        helper.array(product.productosIncluye).filter(data => data.tipo === "tv").length > 0 &&
                                        <tr>
                                            <td>Decodificador </td>
                                            <td>$0</td>
                                        </tr>
                                    }
                                </tbody>
                                <tfoot>
                                    <tr>
                                        <th>Total</th>
                                        <th>{helper.currency(product.precio)}</th>
                                    </tr>
                                    <tr>
                                        <td>* Costo Instalación</td>
                                        <td>{helper.currency(product.costoInstalacion)}</td>
                                    </tr>
                                </tfoot>
                            </table>
                        </div>
                    </fieldset>
                    <fieldset className="fieldset-mobile">
                        {
                            msgError.length > 0 &&
                            <Alert variant="danger">
                                { msgError }
                            </Alert>
                        }
                        <legend>Ingrese sus datos</legend>
                        <Form.Group>
                            <Form.Label sm={3}>Nombre</Form.Label>
                            <Col sm={9}>
                                <Form.Control type="text" onChange={(e)=>setForm({...form, nombre: e.target.value})} isInvalid={submitted && !form.nombre.length}/>
                                <Form.Control.Feedback type="invalid">
                                    Debe ingresar un nombre
                                </Form.Control.Feedback>
                            </Col>
                        </Form.Group>
                        <Form.Group>
                            <Form.Label sm={3}>E-mail</Form.Label>
                            <Col sm={9}>
                                <Form.Control type="text" onChange={(e)=>setForm({...form, email: e.target.value})} isInvalid={submitted && !helper.validation.email(form.email)}/>
                                <Form.Control.Feedback type="invalid">
                                    Debe ingresar un e-mail válido
                                </Form.Control.Feedback>
                            </Col>
                        </Form.Group>
                        <Form.Group>
                            <Form.Label sm={3}>Teléfono</Form.Label>
                            <Col sm={9}>
                                <Form.Control type="text" onChange={(e)=>setForm({...form, fono: e.target.value})} isInvalid={submitted && !form.fono.length}/>
                                <Form.Control.Feedback type="invalid">
                                    Debe ingresar un teléfono
                                </Form.Control.Feedback>
                            </Col>
                        </Form.Group>
                        <Form.Group>
                            <Form.Label sm={3}>Rut</Form.Label>
                            <Col sm={9}>
                                <Form.Control type="text" onInput={(event)=>{
                                        var valRut = event.target.value.replace(/[^0-9kK]/g, '');
                                        setForm({...form, rut: valRut})
                                        /*if (form.rut && form.rut.length && !helper.rut.validateRut(valRut)) event.target.value = "";*/
                                    }}
                                    onBlur={(e)=>setForm({...form, rut: helper.rut.formatRut(form.rut)})}
                                    onChange={(e)=>{}}
                                    value={form.rut} isInvalid={submitted && !helper.rut.validateRut(form.rut)}/>
                                <Form.Control.Feedback type="invalid">
                                    Debe ingresar un rut válido
                                </Form.Control.Feedback>
                            </Col>
                        </Form.Group>
                        <Form.Group>
                            <Form.Label sm={3}>Ciudad</Form.Label>
                            <Col sm={9}>
                                {
                                    isModeGTD ? 
                                        <Form.Control as="select" onChange={(e)=>setForm({...form, ciudad: e.target.value})} isInvalid={submitted && !form.ciudad.length}>
                                            <option value="">Seleccione la ciudad</option>
                                            <option value="santiago">Santiago</option>
                                            <option value="vina-del-mar">Viña del Mar</option>
                                            <option value="rancagua">Rancagua</option>
                                            <option value="iquique">Iquique</option>
                                            <option value="antofagasta">Antofagasta</option>
                                            <option value="la-serena">La Serena</option>
                                            <option value="quilpue">Quilpue</option>
                                            <option value="coquimbo">Coquimbo</option>
                                            <option value="villa-alemana">Villa Alemana</option>
                                            <option value="quillota">Quillota</option>
                                        </Form.Control>
                                    :
                                        <Form.Control as="select" onChange={(e)=>setForm({...form, ciudad: e.target.value})} isInvalid={submitted && !form.ciudad.length}>
                                            <option value="">Seleccione la ciudad</option>
                                            <option value="ACHAO">ACHAO</option>
                                            <option value="ALERCE">ALERCE</option>
                                            <option value="ANCUD">ANCUD</option>
                                            <option value="ARAUCO">ARAUCO</option>
                                            <option value="CALBUCO">CALBUCO</option>
                                            <option value="CASTRO">CASTRO</option>
                                            <option value="CHIGUAYANTE">CHIGUAYANTE</option>
                                            <option value="CHONCHI">CHONCHI</option>
                                            <option value="CONCEPCION">CONCEPCION</option>
                                            <option value="CORONEL">CORONEL</option>
                                            <option value="CORRAL">CORRAL</option>
                                            <option value="COYHAIQUE">COYHAIQUE</option>
                                            <option value="DALCAHUE">DALCAHUE</option>
                                            <option value="ENTRELAGOS">ENTRELAGOS</option>
                                            <option value="FRESIA">FRESIA</option>
                                            <option value="FRUTILLAR">FRUTILLAR</option>
                                            <option value="FUTRONO">FUTRONO</option>
                                            <option value="LA_UNION">LA UNION</option>
                                            <option value="LAGO_RANCO">LAGO RANCO</option>
                                            <option value="LANCO">LANCO</option>
                                            <option value="LLANQUIHUE">LLANQUIHUE</option>
                                            <option value="LOS_LAGOS">LOS LAGOS</option>
                                            <option value="LOS_MUERMOS">LOS MUERMOS</option>
                                            <option value="MAFIL">MAFIL</option>
                                            <option value="MAULLIN">MAULLIN</option>
                                            <option value="MEHUIN">MEHUIN</option>
                                            <option value="NIEBLA">NIEBLA</option>
                                            <option value="OSORNO">OSORNO</option>
                                            <option value="PAILLACO">PAILLACO</option>
                                            <option value="PANGUIPULLI">PANGUIPULLI</option>
                                            <option value="PARGUA">PARGUA</option>
                                            <option value="PTO_MONTT">PTO MONTT</option>
                                            <option value="PTO_OCTAY">PTO OCTAY</option>
                                            <option value="PTO_VARAS">PTO VARAS</option>
                                            <option value="PURRANQUE">PURRANQUE</option>
                                            <option value="QUELLON">QUELLON</option>
                                            <option value="QUEMCHI">QUEMCHI</option>
                                            <option value="REUMEN">REUMEN</option>
                                            <option value="RIO_BUENO">RIO BUENO</option>
                                            <option value="RIO_NEGRO">RIO NEGRO</option>
                                            <option value="SAN_PABLO">SAN PABLO</option>
                                            <option value="SAN_PEDRO">SAN PEDRO</option>
                                            <option value="SAN_JOSE_DE_LA_MARIQUINA">SAN JOSE DE LA MARIQUINA</option>
                                            <option value="TALCAHUANO">TALCAHUANO</option>
                                            <option value="TEMUCO">TEMUCO</option>
                                            <option value="VALDIVIA">VALDIVIA</option>
                                            <option value="VICTORIA">VICTORIA</option>
                                            <option value="TALCA">TALCA</option>
                                            <option value="CURICO">CURICO</option>
                                        </Form.Control>
                                }
                                
                                <Form.Control.Feedback type="invalid">
                                    Debe seleccionar una ciudad
                                </Form.Control.Feedback>
                            </Col>
                        </Form.Group>
                        <Form.Group>
                            <Form.Label sm={3}>Dirección</Form.Label>
                            <Col sm={9}>
                                <Form.Control type="text" onChange={(e)=>setForm({...form, direccion: e.target.value})} isInvalid={submitted && !form.direccion.length}/>
                                <Form.Control.Feedback type="invalid">
                                    Debe ingresar una dirección
                                </Form.Control.Feedback>
                            </Col>
                        </Form.Group>
                    </fieldset>
                    <div className="recaptcha mb-4">
                        <ReCAPTCHA
                            sitekey="6LesdicdAAAAAP1Up8imMC9GIWWQ7L-pHtuCWRzZ"
                            onChange={(value)=>setForm({...form, captcha: value})}
                        />
                        {
                            submitted && (!form.captcha || !form.captcha.length)  &&
                            <div className="invalid-feedback d-block">Debe aceptar el captcha</div>
                        }
                    </div>
                    <div className="footer-form-cotizacion">
                        <Button type="submit" className="boton-principal boton-principal__pos">
                            <p>Solicitar Servicios</p>
                            <div className="boton-flecha">
                                <div className="icono-flecha-derecha"></div>
                            </div>
                        </Button>
                        <div> <strong>Te contactaremos en un plazo máximo de 24 hrs.</strong></div>
                        <div>Horario de atención de Lunes a Viernes de 08:15 a 18:00 hrs.</div>
                    </div>
                </Form>
            }
        </div>
	);
};

export default Formulario;