//este archivo contiene todas las funciones en la que intervienen los datos
//funciones que efectivamente desarrollan el CRUD (Create, read, update, delete) de los datos involucrados
//en este caso los almacenados en el localStorage

//1- funcion agregarPersona
const agregarPersona = (nuevaPersona) => {

    //recupera del localStorage el array con los datos guardados, si no existe crea un array vacio
    let personas = JSON.parse(localStorage.getItem("personas")) || []

    //agrega al array el objeto nuevaPersona recibido
    personas.push(nuevaPersona)

    //guarda el array en el localStorage con las modificaciones
    localStorage.setItem("personas", JSON.stringify(personas))

    //mensaje
    mostrarMensaje('Nueva persona Agregada')

    //actualizamos listado de personas
    mostrarPersonas()
}

//2- funcion Listado de Personas, las encontradas a traves del formulario buscar
//o todas las existentes en el localStorage
const mostrarPersonas = (array) => {
    //inicializamos el contenedor del listado
    contenedorPersonas = document.querySelector('#listadoPersonas')
    contenedorPersonas.innerHTML = " "

    if (!array) {
        //se solicita listado completo
        //recupera del localStorage el array con los datos guardados
        array = JSON.parse(localStorage.getItem("personas"))
    }

    if (array) {
        array.forEach(p => {
            const card = document.createElement("div")
            card.className = "persona"
            card.innerHTML = `        
                    <div class="info">
                        <p>Nombre: ${p.nombre}</p>
                        <p>Edad: ${p.edad}</p>
                        <p>Dni: ${p.dni}</p>
                    </div>
                    <div class="botones">
                        <button class="btn-modificar">Modificar</button>
                        <button class="btn-eliminar">Eliminar</button>
                    </div>
                    
        `
            //Agrego la persona al contenedorPersonas
            contenedorPersonas.appendChild(card)

            //eventos dentro de card
            //mostrar formulario modificar datos
            card.querySelector('.btn-modificar').onclick = () => {
                mostrarformEModificar(p.nombre, p.edad, p.dni)
                // document.querySelector('#form-modificar').style.display = 'block'
            }

            //ocultar formulario modificar datos
            //solo si el formulario esta abierto se espera el evento onclick del boton cerrar
            const btn_cerrar_modif = card.querySelector('.btn-cerrar-modif')
            if (btn_cerrar_modif) {
                btn_cerrar_modif.onclick = () => {
                    card.querySelector('#form-modificar').style.display = 'none'                  
                }
            }

            const btn_eliminar = card.querySelector('.btn-eliminar').onclick = () => {
                if (confirm('Seguro desea eliminar este registro?')) {
                    eliminarPersona(p.dni)
                }
            }
        })

    }
}

//3- funcion para buscar Personas por nombre o dni
const buscarPersonas = (nombre, dni) => {

    //recupera del localStorage el array con los datos guardados, si no existe crea un array vacio
    let personas = JSON.parse(localStorage.getItem("personas"))

    //filtramos las personas que cumplen con el criterio
    const personasEncontradas = personas.filter(p => p.nombre == nombre || p.dni == dni)

    if (personasEncontradas.length > 0) {
        mostrarMensaje(`${personasEncontradas.length} personas encontradas`)
        mostrarPersonas(personasEncontradas)
    } else {
        mostrarMensaje('No existen personas con ese nombre o ese dni')
    }
}


//4-funcion para eliminar un registro de persona segun el DNI
const eliminarPersona = (DNI) => {
    //recupera del localStorage el array con los datos guardados, si no existe crea un array vacio
    let personas = JSON.parse(localStorage.getItem("personas"))

    //buscamos el indice en el cual se encuentra el registro con el DNI recibido
    const indiceEncontrado = personas.findIndex(p => p.dni == DNI)

    //borramos el objeto que se encuentra en el indice encontrado
    personas.splice(indiceEncontrado, 1)

    //guarda el array en el localStorage con las modificaciones
    localStorage.setItem("personas", JSON.stringify(personas))

    //actualizamos listado de personas
    mostrarPersonas()

    //mensaje
    mostrarMensaje('Registro de Persona eliminado')

}

//5-funcion intermedia para modificar datos, carga datos guardados de una persona en el formulario y lo muestra
const mostrarformEModificar = (nombreActual, edadActual, dni) => {
    document.querySelector('#form-modificar').innerHTML = `
    <div class="cerrar"><button class="btn-cerrar-formModif">X</button></div>
                    <h3>Modificar datos persona DNI ${dni}</h3>
                    <p> Ingresar nombre y/o edad a modificar </p>
                    <input type="hidden" name="dni" value="${dni}">
                    <input type="text" name="nombre" value="${nombreActual}" required>
                    <input type="text" name="edad" value="${edadActual}" required>
                    <input type="submit" name="submit" value="Modificar">
    `
    document.querySelector('#form-modificar').style.display = 'block'
}

//6-funcion modificar Datos de una persona
const modificarPersona = (nuevosDatosPersona) => {
    //recupera del localStorage el array con los datos guardados, si no existe crea un array vacio
    let personas = JSON.parse(localStorage.getItem("personas"))

    //busco el registro de la persona con el dni recibido
    const p = personas.find(p => p.dni == nuevosDatosPersona.dni)

    //Modifico registro
    p.nombre = nuevosDatosPersona.nombre
    p.edad = nuevosDatosPersona.edad

    //guarda el array en el localStorage con las modificaciones
    localStorage.setItem("personas", JSON.stringify(personas))

    //actualizamos listado de personas
    mostrarPersonas()

    //mensaje
    mostrarMensaje('Registro de Persona Actualizado')
}



