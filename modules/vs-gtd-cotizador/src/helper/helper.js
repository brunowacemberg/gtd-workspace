const helper = {
    currency: (value) => {
        if(isNaN(value)){
            value = Number(value.replace(/\D/g, ''));
        }
        if(value >=1000 && value < 10000){
            value = String(value);
            return '$'+value.substring(0,1)+'.'+value.substring(1,4);
        }
        return Intl.NumberFormat('es-CL', {currency: 'CLP', style: 'currency'}).format(value);
    },
    array: (data) => {
        if(data){
            if(!Array.isArray(data)){
                return data = [data];
            }
            return data;
        } else {
            return [];
        }
    },
    nowString: () => {
        let now = new Date();
        let day = now.getDate();
        let month = now.getMonth()+1;
        let year = now.getFullYear();

        if(day < 10){
            day = "0"+day;
        }

        if(month < 10){
            month = "0"+month;
        }

        return day+"-"+month+"-"+year;
    },
    rut: {
        validateRut: (rut) => {
            var valor = rut.replace(/\./g, '');
            valor = valor.replace(/-/g, '');
            var cuerpo = valor.slice(0, -1);
            var dv = valor.slice(-1).toUpperCase();

            if (cuerpo.length < 7) {
                return false;
            }

            var suma = 0;
            var multiplo = 2;

            for (var i = 1; i <= cuerpo.length; i++) {
                var index = multiplo * valor.charAt(cuerpo.length - i);
                suma = suma + index;

                if (multiplo < 7) {
                    multiplo = multiplo + 1;
                } else {
                    multiplo = 2;
                }
            }

            var dvEsperado = 11 - suma % 11;
            dv = dv === 'K' ? 10 : dv;
            dv = dv === '0' ? 11 : dv;

            if (String(dvEsperado) !== String(dv)) {
                return false;
            }

            return true;
        },
        formatRut: (value) => {
            if (value && value.length > 7) {
                value = value.replace(/\./g, '');
                value = value.replace(/\-/g, '');
            
                if (value.match(/^(\d{2})(\d{3}){2}(\w{1})$/)) {
                    value = value.replace(/^(\d{2})(\d{3})(\d{3})(\w{1})$/, '$1.$2.$3-$4');
                } else if (value.match(/^(\d)(\d{3}){2}(\w{0,1})$/)) {
                    value = value.replace(/^(\d)(\d{3})(\d{3})(\w{0,1})$/, '$1.$2.$3-$4');
                } else if (value.match(/^(\d)(\d{3})(\d{0,2})$/)) {
                    value = value.replace(/^(\d)(\d{3})(\d{0,2})$/, '$1.$2.$3');
                } else if (value.match(/^(\d)(\d{0,2})$/)) {
                    value = value.replace(/^(\d)(\d{0,2})$/, '$1.$2');
                }
            }
            return value;
        }
    },
    validation: {
        email: (value) => {
            var regex = /^(([^<>()[\].,;:\s@"]+(\.[^<>()[\].,;:\s@"]+)*)|(".+"))@(([^<>()[\].,;:\s@"]+\.)+[^<>()[\].,;:\s@"]{2,})$/i;
            return regex.test(value);
        }
    }
}

export default helper;