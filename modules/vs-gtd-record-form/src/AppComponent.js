import React , { useEffect, useState }from 'react';
import ReactDOM from 'react-dom';

const AppComponent = ({portletNamespace, contextPath, portletElementId, configuration}) => {

	const [fields, setFields] = useState([]);

	useEffect(() => {
		handleVerRecordClick();
	}, [""]);

	const handleVerRecordClick = () => {
		var params = new URLSearchParams(window.location.search);
        var recordId = params.get("recordId");
        var idReclamo = params.get("idReclamo");

		loadRecord(recordId, idReclamo).then(response => response.json())
			.then(data => {
				if(data.code == 0){
					setFields(data.body.fields);
				}else{
					setFields([]);
				}
			});
	}

	const loadRecord = (recordId, idReclamo) =>{
		return fetch("/o/apirest/invoke",{
			method: "POST",
			headers: {
				'Content-Type': 'application/json'
			}, 
			body: JSON.stringify({
				alias: "obtenerRecordForm",
				data: {recordId, idReclamo, groupId: Liferay.ThemeDisplay.getScopeGroupId()}
			})
		})
	}


	return (
		<div className="row">
			<div className='col-sm-1 offset-sm-11'>
				<button onClick={window.print}>
					<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-printer" viewBox="0 0 16 16">
						<path d="M2.5 8a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1z"/>
						<path d="M5 1a2 2 0 0 0-2 2v2H2a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1v1a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-1h1a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-1V3a2 2 0 0 0-2-2H5zM4 3a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2H4V3zm1 5a2 2 0 0 0-2 2v1H2a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v-1a2 2 0 0 0-2-2H5zm7 2v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1z"/>
					</svg>
				</button>
			</div>
			<div className="col-sm-12">
				<table className="table">
					<tbody>
						{
							fields.map((data, index) =>
								<tr key={index}>
									<th>{data.label}</th>
									<td>{data.value}</td>
								</tr>
							)
						}
					</tbody>
				</table>
			</div>
		</div>
	);
}

export default AppComponent;