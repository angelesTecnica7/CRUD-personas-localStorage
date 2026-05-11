// este archivo responde a los evento del DOM,
// interactuando con el usuario y el modelo de datos desarrollado en modulos.js

document.addEventListener("DOMContentLoaded", () => {
    //1-Mostrar listado de personas guardadas en el localStorage
    mostrarPersonas()

    //2-Mostrar formulario para agregar Persona desde el boton "Agregar Persona"
    const btn_agregar = document.querySelector('#btn-agregar')
    btn_agregar.addEventListener('click', () => {
        document.querySelector('#form-agregar').style.display = 'block'
    })


    //3-Ocultar formulario "Agregar persona" desde el boton "cerrar" o X
    document.querySelector('.btn-cerrar-formAgregar').addEventListener('click', (event) => {
        event.preventDefault()
        document.querySelector('#form-agregar').style.display = 'none'
    })


    //4-evento "submit" formulario "AgregarPersona"
    const form_agregar = document.querySelector('#form-agregar')
    form_agregar.addEventListener('submit', (e) => {
        e.preventDefault()

        //construimos el objeto que agregaremos al array con los valores introducidos en los campos input
        const nuevaPersona = {
            nombre: form_agregar.nombre.value,
            edad: form_agregar.edad.value,
            dni: form_agregar.dni.value
        }

        //invocamos al modulo agragarPersonas() y le pasamos como argumento el objeto "nuevaPersona"
        agregarPersona(nuevaPersona)

        //limpiamos el formulario
        form_agregar.reset()

        //ocultamos el formulario
        document.querySelector('#form-agregar').style.display = 'none'

    })

    //----------------------------------------------------------------------------------------------------------
    //Los evento de los botones "eliminar" un registro, "mostrar" y "cerrar" el Formulario Modificar
    //van dentro del modulo mostrarPersonas porque pueden ser varios botones y es necesario individualizarlos
    //para capturar los datos de cada persona (registro)
    //----------------------------------------------------------------------------------------------------------


    //5-evento "submit" formulario buscar
    const form_buscar = document.querySelector('#form-buscar')
    form_buscar.addEventListener('submit', (e) => {
        //detenemos el envio del formulario
        e.preventDefault()

        //recogemos los datos ingresados en los campos input
        nombreABuscar = form_buscar.nombre.value
        dniABuscar = form_buscar.dni.value

        //invocamos a la funcion "buscarPersonas" en modulos.js
        buscarPersonas(nombreABuscar, dniABuscar)
    })

    //6-boton limpiar filtros
    document.querySelector('#btn-filtros').onclick = () => {
        mostrarPersonas()
        form_buscar.reset()
    }

    //7-evento "submit" formulario modificar
    const form_modificar = document.querySelector('#form-modificar')
    form_modificar.addEventListener('submit', (e) => {
        e.preventDefault()

        //construyo el objeto que agregaremos al array
        const nuevosDatosPersona = {
            nombre: form_modificar.nombre.value,
            edad: form_modificar.edad.value,
            dni: form_modificar.dni.value
        }

        //invoco al controlador y le paso como argumento el objeto"nuevosDatosPersona"
        modificarPersona(nuevosDatosPersona)

        //limpio el formulario
        form_modificar.reset()

        //oculto el formulario
        document.querySelector('#form-modificar').style.display = 'none'
    })

})
