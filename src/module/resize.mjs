'use strict';
import { canvas, COLS, ROWS } from "./drag.mjs";
import { btnSelected } from "./sidebar.mjs";

export let isResizing = false; 
export let resizeDirection = null;
let startX, startY;
let startW, startH;

export const state = {
    activeElement: null
};

export const resize_margin = 8; //Margen donde activar resize
const boxes = document.querySelectorAll(".sectionCV");

boxes.forEach(enableResizing);

export function enableResizing(box) { 

    box.addEventListener('mousemove', (e) => {

        if (isResizing || btnSelected) return;

        const rectangulo = box.getBoundingClientRect();
        const x = e.clientX - rectangulo.left;
        const y = e.clientY - rectangulo.top;

        let cursor = "pointer";
        resizeDirection = null;

        //deteccion de bordes

        //Esquina superior izquierda
        if (x < resize_margin && y < resize_margin) {
            cursor = "ne-resize";
            resizeDirection = 'top-left';
        } else if (x > rectangulo.width - resize_margin && y < resize_margin){ //esquina superior derecha
            cursor = "ne-resize";
            resizeDirection = 'top-right';
        } else if (x < resize_margin && y > rectangulo.height - resize_margin){//esquina inferior izquierda
            cursor = "sw-resize";
            resizeDirection = "bottom-left";
        } else if (x > resize_margin && y > rectangulo.height - resize_margin){// Inferior derecha
            cursor = "se-resize";
            resizeDirection = "bottom-right";
        } else if (x < resize_margin ) {// borde izquierda
            cursor = "w-resize";
            resizeDirection = "left";
        } else if (x > rectangulo.width - resize_margin) {//borde derecha
            cursor = "e-resize";
            resizeDirection = "right";    
        } else if (y < resize_margin) {//borde arriba
            cursor = "n-resize";
            resizeDirection = "top";
        } else if (y > rectangulo.height - resize_margin) {//borde abajo
            cursor = "s-resize";
            resizeDirection = "bottom";
        }

        box.style.cursor = cursor;
    });

    box.addEventListener('mousedown', (e) => { 

        if(!resizeDirection || !state.activeElement) return; //si no es en la misma direccion que el resizedirection que no pueda hacer nada.
            
        e.stopPropagation(); //así no se mueve la caja 
        e.preventDefault(); 
            
            //marcamos que estamos en resizing
        isResizing = true; 
        state.activeElement = box;

        startX = e.clientX; // Starx es igual a la x donde este la caja 
        startY = e.clientY

        //recoje los datos de la caja, para saber cual es el width 
        startW = parseInt(box.dataset.w) || 2;
        startH = parseInt(box.dataset.h) || 2;
    
    }); 
    
    document.addEventListener('mousemove', (e) => {
        if (!isResizing || !state.activeElement) return;

        const rectangulo = canvas.getBoundingClientRect();

        //cuando el cliente mueva el raton nos dara la x y la y al cual le restamos la posicion inicial. 
        let dx = e.clientX - startX;
        let dy = e.clientY - startY; 

        //para saber que columnas y filas recoge, cogemos el width y el height y se divide por cols y rows respectivamente. 
        let colSize = rectangulo.width / COLS; 
        let rowSize = rectangulo.height / ROWS; 

        let nuevaW = startW; 
        let nuevaH = startH; 

        //DIRECCIONES RESIZE

        //horizontal
        if (resizeDirection.includes("right")) {
            nuevaW = startW + dx / colSize;
        }
        if (resizeDirection.includes("left")) {
            nuevaW = startW - dx / colSize;
        }
        if (resizeDirection.includes("bottom")) {
            nuevaH = startH + dy / rowSize;
        }
        if (resizeDirection.includes("top")) {
            nuevaH = startH - dy / rowSize;
        }

        //Limites
        nuevaW = Math.max(1, Math.round(nuevaW));
        nuevaH = Math.max(1, Math.round(nuevaH));

        state.activeElement.dataset.w = nuevaW;
        state.activeElement.dataset.h = nuevaH

        updateSize(state.activeElement);
    });

    document.addEventListener('mouseup', () => {
        if (state.activeElement) {
            state.activeElement.style.cursor = 'pointer';
            state.activeElement = null;
        }
        isResizing = false;
        resizeDirection = null;
    });
}
    
export function updateSize(boxElement) { 
    boxElement.style.gridColumn = `${boxElement.dataset.col} / span ${boxElement.dataset.w}`;
    boxElement.style.gridRow = `${boxElement.dataset.row} / span ${boxElement.dataset.h}`; 
}