import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';

 const AppComponent = ({portletNamespace, contextPath, portletElementId, configuration}) => {

	const [rut, setRut] = useState("");
	const [showError, setShowError] = useState("");
	const [showEjecutivo, setShowEjecutivo] = useState(false);
	const [formContacto, setFormContacto] = useState({email: "", fono: "", mensaje: ""});
	const [ejecutivo, setEjecutivo] = useState({nombre: "", email: "", fono: "", horarios: []});
	const [validated, setValidated] = useState(false);
	const [success, setSuccess] = useState(false);

	const emailPattern = /^(([^<>()\[\]\\.,;:\s@{|}#$¡!¿?/%&~^`'*="]+(\.[^<>()\[\]\\.,;:\s@{|}#$¡!¿?/%&~^`'*="]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/i;

	const handleVerClick = (e) => {
		e.preventDefault();
		e.stopPropagation();
		if(rut.length){
			setShowError("");
			loadEjecutivo(rut).then(res => {
				if(res){
					setEjecutivo({
						nombre: res.nombre, 
						email: res.email,
						fono: res.fono,
						horarios: res.horarios.split(",")
					})
					setShowEjecutivo(true);
				}else{
					setShowError(Liferay.Language.get('alert-message-not-found-error').replace("{{identificador}}", configuration.portletInstance.identificador));
				}
			})
		}else{
			setShowError(Liferay.Language.get('alert-message-error').replace("{{identificador}}", configuration.portletInstance.identificador));
		}
	}

	const handleSendClick = (event) => {
		event.preventDefault();
		event.stopPropagation();
		const form = event.currentTarget;

		if (form.checkValidity() === true) {
			sendEmail();
			handleInsertarFormulario({...formContacto, ejecutivo: ejecutivo.nombre});
			setSuccess(true);
		}
		setValidated(true);
	}

	const handleInsertarFormulario = (data) => {
		let payload = { 
			...data,
			formInstanceId: configuration.portletInstance.formInstanceId
		};

		fetch("/o/apirest/invoke",{
			method: "POST",
			headers: {
				'Content-Type': 'application/json'
			}, 
			body: JSON.stringify({
				"alias": "addFormLiferay",
				"data": payload
			})
		})
	}

	const loadEjecutivo = (rutCliente) =>{
		return new Promise((resolve, reject) => {
			Liferay.Service(
				'/gtd.cliente/get-ejectivo-by-rut-cliente',
				{
					companyId: themeDisplay.getCompanyId(),
					rut: rutCliente
				},
				(obj) => {
					if(!obj || obj.code!=0){
						resolve(null);
					}else{
						resolve(obj.payload);
					}
				}
			);
		});
	}

	const sendEmail = () =>{
		fetch("/o/apirest/invoke",{
			method: "POST",
			headers: {
				'Content-Type': 'application/json'
			}, 
			body: JSON.stringify({
				"alias": "emailService",
				"data": {
					"groupId": 20121,
					"companyId": themeDisplay.getCompanyId(),
					"emailTo": ejecutivo.email,
					"title": "email-contacto-ejecutivo",
					"values": [
						{"key": "rutCliente", "value": rut},
						{"key": "emailCliente", "value": formContacto.email},
						{"key": "fonoCliente", "value": formContacto.fono},
						{"key": "message", "value": formContacto.mensaje}
					]
				}
			})
		})
	}

	const keypressNumeric = (event) =>{
			let key = 'which' in event ? event.which : event.keyCode;
			let value = String.fromCharCode(key);
			if (key === 8 || key === 9 || key === 27 || key === 13 || 
			(key === 65 && event.ctrlKey === true) || 
			(key >= 35 && key <= 39)
		) {

		}
		else {
			if (event.shiftKey || isNaN(value)) {
				event.preventDefault(); 
			}   
		}
	}

	const loadDefault = () =>{
		setRut("");
		setShowError("");
		setShowEjecutivo(false);
		setFormContacto({email: "", fono: "", mensaje: ""});
		setEjecutivo({nombre: "", email: "", fono: "", horarios: []});
		setValidated(false);
		setSuccess(false);
	}

	const selectElement = document.getElementById("rctAppHide");
	if(selectElement){
		selectElement.addEventListener('change', (event) => {
			loadDefault();
		});
	}

	return (
		<Container>
			<Row>
				{
					!success ? 
					(
						!showEjecutivo ?
						<Col>
							{
								showError.length > 0 &&
								<Alert variant="danger">
									{showError}
								</Alert>
							}
							<Form.Group controlId="rut">
								<Form.Label column sm={3}>{configuration.portletInstance.field}</Form.Label>
								<Form.Control type="text" size="sm" placeholder={configuration.portletInstance.placeholder} defaultValue="" onChange={(e) => setRut( e.target.value )}/>
								<Button className="boton-principal boton-principal__pos" onClick={handleVerClick}>
									<p>Ver</p>
									<div className="boton-flecha">
										<div className="icono-flecha-derecha"></div>
									</div>
								</Button>
							</Form.Group>
						</Col>
						:
						<Col>
							<Form noValidate validated={validated} onSubmit={handleSendClick}>
								<Row className='mb-5'>
									{/*<Col sm={{ span: 3, offset: 3 }}>*/}
									<Col sm={12}>
										<div className="text-center">
											<img className="avatar-ejecutivo" class="lazyload" data-src="https://www.gtd.cl/modules/ejecutivos/images/ejecutivos.png" alt=""/>
										</div>
									</Col>
									<Col sm={12}>
										<h4>{ejecutivo.nombre}</h4>
										<div><span>{Liferay.Language.get('span-ejecutivo-email')}</span></div>
										<div><strong>{ejecutivo.email}</strong></div>
										{
											/*
											<div><span>{Liferay.Language.get('span-ejecutivo-fono')}</span></div>
											<div><strong>{ejecutivo.fono}</strong></div>
											<div><span>{Liferay.Language.get('span-ejecutivo-horario')}</span></div>
											{
												ejecutivo.horarios.length && ejecutivo.horarios.map( ( data, index ) => 
													<div key={index}><strong>{data}</strong></div>									
												)
											}
											*/
										}
									</Col>
								</Row>
								<h4>{Liferay.Language.get('form-title')}</h4>
								<Form.Group controlId="emailClient">
									<Form.Label column sm={3}>{Liferay.Language.get('form-title-email')}</Form.Label>
									<Form.Control type="email" defaultValue="" onChange={(e) => setFormContacto({...formContacto, email: e.target.value})} 
										isInvalid={validated && !emailPattern.test(formContacto.email)} required/>
									<Form.Control.Feedback type="invalid">
										{Liferay.Language.get('invalid-email')}
									</Form.Control.Feedback>
								</Form.Group>
								<Form.Group controlId="fonoClient">
									<Form.Label column sm={3}>{Liferay.Language.get('form-title-fono')}</Form.Label>
									<Form.Control type="text" defaultValue="" onChange={(e) => setFormContacto({...formContacto, fono: e.target.value})} 
										onKeyPress={keypressNumeric} required/>
									<Form.Control.Feedback type="invalid">
										{Liferay.Language.get('invalid-fono')}
									</Form.Control.Feedback>
								</Form.Group>
								<Form.Group controlId="mensajeClient">
									<Form.Label>{Liferay.Language.get('form-title-mensaje')}</Form.Label>
									<Form.Control type="textarea" rows={3} defaultValue="" onChange={(e) => setFormContacto({...formContacto, mensaje: e.target.value})} required/>
									<Form.Control.Feedback type="invalid">
										{Liferay.Language.get('invalid-mensaje')}
									</Form.Control.Feedback>
								</Form.Group>
								<Button type="submit" className="boton-principal boton-principal__pos">
									<p>Enviar</p>
									<div className="boton-flecha">
										<div className="icono-flecha-derecha"></div>
									</div>
								</Button>
							</Form>
						</Col>
					) 
					:
					(
						<Col sm={12} className="text-center">
							<h4>Tu mensaje ha sido enviado exitosamente</h4>
							<p>Tu ejecutivo te contactará a la brevedad</p>
						</Col>
					)
				}
			</Row>
		</Container>
	);
}

export default AppComponent;