let vectorNombres = JSON.parse(localStorage.getItem('clicbank_nombres')) || [];
let vectorFechas = JSON.parse(localStorage.getItem('clicbank_fechas')) || [];
let vectorProfesiones = JSON.parse(localStorage.getItem('clicbank_profesiones')) || [];
let vectorPromedios = JSON.parse(localStorage.getItem('clicbank_promedios')) || [];


document.getElementById('btnLogin').addEventListener('click', () => {
    const user = document.getElementById('user').value;
    const pass = document.getElementById('pass').value;
    const errorMsg = document.getElementById('login-error');

    if (user === 'Admin1' && pass === 'Empresa1') {
        document.getElementById('login-section').classList.remove('active');
        document.getElementById('app-section').classList.add('active');
        errorMsg.style.display = 'none';
    } else {
        errorMsg.style.display = 'block';
    }
});


function abrirPestana(idPestana, btnElement) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(idPestana).classList.add('active');
    btnElement.classList.add('active');
}


function cerrarSesion() {
    document.getElementById('app-section').classList.remove('active');
    document.getElementById('login-section').classList.add('active');
    document.getElementById('formCliente').reset();
    document.getElementById('resultadoPrestamo').textContent = '';
    document.getElementById('msjEdad').style.display = 'none';
    

    document.getElementById('salario1').disabled = true;
    document.getElementById('salario2').disabled = true;
    document.getElementById('salario3').disabled = true;
    document.getElementById('btnGuardar').disabled = true;
}


document.getElementById('fechaNacimiento').addEventListener('change', function() {
    const fecha = this.value;
    const msjEdad = document.getElementById('msjEdad');
    const btnGuardar = document.getElementById('btnGuardar');
    const salarios = [
        document.getElementById('salario1'), 
        document.getElementById('salario2'), 
        document.getElementById('salario3')
    ];

    if (!fecha) return;


    const fechaNacimiento = new Date(fecha);
    const hoy = new Date();
    let edad = hoy.getFullYear() - fechaNacimiento.getFullYear();
    const mes = hoy.getMonth() - fechaNacimiento.getMonth();
    

    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNacimiento.getDate())) {
        edad--;
    }

    if (edad < 18) {
        msjEdad.style.display = 'block';
        btnGuardar.disabled = true;
        salarios.forEach(input => {
            input.disabled = true;
            input.value = ''; 
        });
    } else {
        msjEdad.style.display = 'none';
        btnGuardar.disabled = false;
        salarios.forEach(input => input.disabled = false);
    }
});


document.getElementById('formCliente').addEventListener('submit', (e) => {
    e.preventDefault(); 
    
    const nombre = document.getElementById('nombre').value;
    const fecha = document.getElementById('fechaNacimiento').value;
    const profesion = document.getElementById('profesion').value;
    
    const sal1 = parseFloat(document.getElementById('salario1').value);
    const sal2 = parseFloat(document.getElementById('salario2').value);
    const sal3 = parseFloat(document.getElementById('salario3').value);


    const promedio = (sal1 + sal2 + sal3) / 3;
    

    vectorNombres.push(nombre);
    vectorFechas.push(fecha);
    vectorProfesiones.push(profesion);
    vectorPromedios.push(promedio);

    localStorage.setItem('clicbank_nombres', JSON.stringify(vectorNombres));
    localStorage.setItem('clicbank_fechas', JSON.stringify(vectorFechas));
    localStorage.setItem('clicbank_profesiones', JSON.stringify(vectorProfesiones));
    localStorage.setItem('clicbank_promedios', JSON.stringify(vectorPromedios));


    const resultado = document.getElementById('resultadoPrestamo');
    if (promedio > 3000000) {
        resultado.innerHTML = ` Préstamo APROBADO. Promedio: $${promedio.toLocaleString('es-CO')}`;
        resultado.style.color = "green";
    } else {
        resultado.innerHTML = `Préstamo RECHAZADO por ingresos. Promedio: $${promedio.toLocaleString('es-CO')}`;
        resultado.style.color = "red";
    }


    resultado.innerHTML += `<br><br><small style="color: #555;"> Cliente guardado en el vector. Total registros: ${vectorNombres.length}</small>`;


    console.log("Vectores actualizados:", vectorNombres, vectorFechas, vectorProfesiones, vectorPromedios);
    

    document.getElementById('formCliente').reset();
    
    document.getElementById('salario1').disabled = true;
    document.getElementById('salario2').disabled = true;
    document.getElementById('salario3').disabled = true;
    document.getElementById('btnGuardar').disabled = true;
});

document.getElementById('btnVerDatos').addEventListener('click', () => {
    if (vectorNombres.length === 0) {
        alert("No hay clientes registrados aún.");
        return;
    }
    
    let mensaje = " CLIENTES EN LA BASE DE DATOS:\n\n";
    for (let i = 0; i < vectorNombres.length; i++) {
        mensaje += `${vectorNombres[i]} | ${vectorProfesiones[i]}\n`;
        mensaje += `Promedio: $${vectorPromedios[i].toLocaleString('es-CO')}\n`;
        mensaje += `-------------------------\n`;
    }
    alert(mensaje);
});