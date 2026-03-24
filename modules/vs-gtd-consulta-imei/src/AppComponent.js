import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';

 const AppComponent = ({portletNamespace, contextPath, portletElementId, configuration}) => {

	const [imei, setImei] = useState("");
	const [showError, setShowError] = useState("");
	const [success, setSuccess] = useState(false);
	const [response, setResponse] = useState(null);

	const handleVerClick = (e) => {
		e.preventDefault();
		e.stopPropagation();
		setSuccess(false);
		if(imei.length){
			setShowError("");
			consultaImei().then(response => response.json())
			.then(data => {
				if(data.body.code == 0){
					setSuccess(true);
					setResponse(data.body.payload);
				}else{
					setShowError(data.body.message);
					setResponse(null);
				}
			})
				
		}else{
			setShowError(Liferay.Language.get('alert-message-error'));
		}
	}

	const consultaImei = () =>{
		return fetch("/o/apirest/invoke",{
			method: "POST",
			headers: {
				'Content-Type': 'application/json'
			}, 
			body: JSON.stringify({
				alias: "consultaImei",
				data: {imei}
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

	return (
		<Container>
			<Row>
				<Col md={12}>
					<h2>¿Como puedo saber si mi equipo esta homologado en la red móvil y con que bandas es compatible?</h2>
				</Col>
			</Row>
			<Row>
				<Col md={12}>
					<p>Esta información esta disponible a través de la consulta Imei.</p>
					<p>Para conocer su IMEI, en su teléfono marque lo siguiente, como si fuera a hacer una llamada telefónica: *#06# y el equipo le entregará el IMEI, que es un número de 15 dígitos.</p>
				</Col>
			</Row>
			<Row>
				<Col sm={{ span: 4, offset: 4 }}>
					{
						showError.length > 0 &&
						<Alert variant="danger">
							{showError}
						</Alert>
					}	
					<Form.Group controlId="imei">
						<Form.Label column sm={12}>{Liferay.Language.get('title')}</Form.Label>
						<Form.Control type="text" size="sm" defaultValue="" maxLength={15}  onChange={(e) => setImei( e.target.value )} onKeyPress={keypressNumeric}/>
						{
							success && 
							<Alert variant="success">
								<Row>
									<Col md={12}>
										<strong>Estado: </strong>{response?response.estadoImei:""}
									</Col>
								</Row>
								<Row>
									<Col md={12}>
										<strong>Redes: </strong>{response?response.homologacion:""}
									</Col>
								</Row>
							</Alert>
						}
					</Form.Group>
					<Button className="boton-principal boton-principal__pos" onClick={handleVerClick}>
						<p>{Liferay.Language.get('button')}</p>
						<div className="boton-flecha">
							<div className="icono-flecha-derecha"></div>
						</div>
					</Button>
				</Col>
			</Row>
		</Container>
	);
}

export default AppComponent;