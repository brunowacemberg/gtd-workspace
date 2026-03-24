import React, { Component } from 'react';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import Sidebar from '../components/Sidebar';
import Product from '../components/Product';
import Comparador from '../components/Comparador';
import DespliegueComparador from '../components/DespliegueComparador';
import Formulario from '../components/Formulario';

class AppContainer extends Component {
	constructor(props) {
		super(props);
		this.state = {
			category: {
				categoryId:0, 
				name: "", 
				childs: []
			},
			categorySelected: 0,
			tab: "cotizacion1",
			showComparator: false,
			showForm: false,
			products: [],
			product1: null,
			product2: null,
			productSelected: null,
			formSuccess: false,
			msgError: ""
		};
	}

	componentDidMount(){
        this.loadCategories();
    }

	loadProductos = (categoryId) =>{
		this.invoke("obtenerProductosCotizacion", {categoryId}).then(data => {
			this.setState({
				...this.state,
				products: data.products,
				categorySelected: categoryId,
				showComparator: false,
				showForm: false,
				productSelected: null,
				formSuccess: false
			});
		})
	}

	loadCategories = () =>{
		this.invoke("obtenerCategoriasCotizacion", {categoryId: this.props.configuration.portletInstance.categoryId}).then(data=>{
			this.setState({
				...this.state,
				category: data
			});
			this.loadProductos(data.childs[0].categoryId);
		});
	}

	invoke = (alias, data) => {
		return new Promise((resolve, reject) => {
			fetch("/o/apirest/invoke",{
				method: "POST",
				headers: {
					'Content-Type': 'application/json'
				}, 
				body: JSON.stringify({
					alias,
					data
				})
			}).then(response => response.json())
			.then(data => {
				if(data.code == 0){
					resolve(data.body);
				}else{
					reject(data.message);
				}
			})
		})
	}

	handleCategoryClick = (categoryId) =>{
		this.loadProductos(categoryId);
	}

	handleSelectTab = (tab) =>{
		this.setState({
			...this.state,
			tab,
			msgError: ""
		});
	}

	handleSelectPlan = (product) =>{
		if(this.state.tab === "cotizacion1"){
			this.setState({
				...this.state,
				product1: product
			});
		}else{
			this.setState({
				...this.state,
				product2: product
			});
		}
	}

	handleShowComparator = () => {
		if(this.state.product1 && this.state.product2){
			this.setState({
				...this.state,
				showComparator: !this.state.showComparator,
				showForm: false,
				formSuccess: false,
				msgError: ""
			});
		}
	}

	handleContratar = (product) => {
		this.setState({
			...this.state,
			showComparator: false,
			showForm: true,
			productSelected: product,
			msgError: ""
		});
	}

	handleSaveForm = (form) => {
		var self = this;
		form.nombreProducto = this.state.productSelected.titulo;
		form.codigoProducto = this.state.productSelected.codigo;
		form.formInstanceId = this.props.configuration.portletInstance.formInstanceId;
		this.handleInsertarFormulario(form).then(data => {
			self.invoke("addFormLiferay", form).then(data=>{
				this.setState({
					...this.state,
					formSuccess: true,
					msgError: ""
				});
			});
			self.sendEmailEjecutivo(form);
			self.sendEmailCliente(form);
		}).catch(error => {
			this.setState({
				msgError: "Ha ocurrido un problema, intente mas tarde"
			})
			console.error(error);
		});
	}

	handleVolverForm = () => {
		this.setState({
			...this.state,
			showComparator: false,
			showForm: false,
			productSelected: null,
			formSuccess: false,
			msgError: ""
		});
	}

	handleInsertarFormulario = (data) => {
		let payload = { 
			...data,
			origen: "cotizador",
			segmento: "R",
			formId: 0,
			userAgent: window.navigator.userAgent
		};

		return this.invoke("insertaFormulario", payload );
	}

	sendEmailEjecutivo = (data) => {
		return this.sendEmail(this.props.configuration.portletInstance.emailsEjecutivos, this.props.configuration.portletInstance.contentEmailEjecutivo, data);
	}

	sendEmailCliente = (data) => {
		return this.sendEmail(data.email, this.props.configuration.portletInstance.contentEmailCliente, data);
	}

	sendEmail = (emailTo, title, data) => {
		let values = [
            {
				key: "detalle",
				value: data.nombreProducto
            },
            {
				key: "nombre",
				value: data.nombre
            },
            {
				key: "rut",
				value: data.rut
            },
            {
				key: "fono",
				value: data.fono
            },
            {
				key: "mail",
				value: data.email
            },
            {
				key: "region",
				value: ''
            },
            {
				key: "comuna",
				value: data.ciudad
            },
            {
				key: "direccion",
				value: data.direccion
            },
			{
				key: "url",
				value: window.location.host
			}
		];
		return this.invoke("emailService", { emailTo, title, values });
	}


	render() {
		return (
			<Container className="cotizador">
				<Row>
					<Col md={3} className="navegacion-cotizador"><Sidebar category={this.state.category} categorySelected={this.state.categorySelected} categoryOnClick={this.handleCategoryClick}/></Col>
					<Col md={6} className="planes-comparar">
						{
							!this.state.showComparator &&
							!this.state.showForm &&
							this.state.products.length > 0 &&
							this.state.products.filter((data, index) => index == 0).map( data =>
								<Product key={data.articleId} product={data} isDestacado={true} selectProductClick={this.handleSelectPlan} />
							)
						}
						<div className="container-product-default">
							{
								!this.state.showComparator &&
								!this.state.showForm &&
								this.state.products.length > 0 &&
								this.state.products.filter((data, index) => index != 0).map( data =>
									<Product key={data.articleId} product={data} isDestacado={false} selectProductClick={this.handleSelectPlan} /> 
								)
							}
						</div>
						{
							this.state.showComparator &&
							<DespliegueComparador product1={this.state.product1} product2={this.state.product2} showComparatorClick={this.handleShowComparator} selectContratarClick={this.handleContratar} />
						}
						{
							this.state.showForm &&
							<Formulario product={this.state.productSelected} formSuccess={this.state.formSuccess} saveFormClick={this.handleSaveForm} isModeGTD={this.props.configuration.portletInstance.mode}
								msgError={this.state.msgError} volverClick={this.handleVolverForm} />
						}
					</Col>
					<Col md={3}>
						<Comparador isMobile={false} tab={this.state.tab} product1={this.state.product1} product2={this.state.product2} 
							selectTabClick={this.handleSelectTab} showComparatorClick={this.handleShowComparator} selectContratarClick={this.handleContratar} />
					</Col>
				</Row>
			</Container>
		);
	}	
}

export default AppContainer;