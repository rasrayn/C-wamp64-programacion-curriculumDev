'use strict';

const iconos = document.querySelectorAll('.side__btn');
const moveIcon = document.getElementById('side__icmov');

export let btnSelected = false;

let selectedBtn = null;

//iteracion de los iconos del sidebar
iconos.forEach( (icono) => {
    icono.addEventListener('click', () => {
        //llamamos a la funcion manejar botones
        manejarSeleccion(icono);
        //si el boton es el de mover, llamamos a la funcion pincharBoton
        if(icono.id === 'mover') {
            pincharBoton();
        }
    });
});

function manejarSeleccion(boton) {

    //si ya hay un boton seleccionado y no es el mismo, no hacer nada
    if(selectedBtn && selectedBtn !== boton) {
        return;
    //Si el boton es el mismo que el seleccionado, deseleccionarlo
    }
    if (boton.classList.contains('selected')) {
        boton.classList.remove('selected');

        selectedBtn = null;
        btnSelected = false;
    }
    //Si no hay boton seleccionado, seleccionarlo
    else {
        boton.classList.add('selected');
        
        selectedBtn = boton;
        btnSelected = true;
    }
};



function pincharBoton() {
    if(btnSelected) {
        btnSelected = false;
    }else {
        btnSelected = true;
    }
}
