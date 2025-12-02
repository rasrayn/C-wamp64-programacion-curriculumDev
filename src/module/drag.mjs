"use strict";

import { updateSize, isResizing, state, enableResizing } from "./resize.mjs"; 
import { btnSelected } from "./sidebar.mjs";

//Variables
const añadir = document.querySelector(".añadir");
export const canvas = document.querySelector(".main__container");


export const COLS = 12;
export const ROWS = 8;
let rectangulo;
let movePending = false;


function getFirstFreePosition() {
    const used = [...canvas.children].map((box) => ({
        col: parseInt(box.dataset.col),
        row: parseInt(box.dataset.row),
    }));

    for (let r = 1; r <= ROWS; r++) {
        for (let c = 1; c <= COLS; c++) {
            if (!used.some((u) => u.col === c && u.row == r)) {
                return { col: c, row: r };
            }
        }
    }
}

//crear nueva caja 

añadir.addEventListener('click', () => { 
    const box = document.createElement('section'); 
    box.classList.add('sectionCv'); 
        
        const pos = getFirstFreePosition(); 

        box.dataset.col = pos.col; 
        box.dataset.row = pos.row; 

        box.dataset.w = 2;
        box.dataset.h = 2;
        
        canvas.appendChild(box); 
        
        updatePosition(box); 
        updateSize(box)

        enableDragging(box); 
        enableResizing(box);
        
    }); 
    
    //Colocar la caja en el grid 
    function updatePosition(box) { 
        box.style.gridColumnStart = box.dataset.col; 
        box.style.gridRowStart = box.dataset.row; 
    } 
    
    //Habilitar arrastre 
    function enableDragging(box){ 

        let dragging = false; 
        let startX = 0, startY = 0; 

        if(isResizing || state.activeElement) return; 
        
        box.addEventListener("mousedown", (e) => { 
            if (isResizing || btnSelected) return; 

            box.classList.add("cajaMovimiento"); 
            box.style.cursor="grabbing";

            dragging = true; 
            state.activeElement = box;

            startX = e.offsetX; 
            startY = e.offsetY; 
        
        }); 
        
        document.addEventListener("mousemove", (e) => { 
            if(!dragging || isResizing || btnSelected) return; 

            if(!movePending) {
                movePending = true;

                requestAnimationFrame(() => {
                    const rectangulo = canvas.getBoundingClientRect(); 
                    let x = e.clientX - rectangulo.left - startX; 
                    let y = e.clientY - rectangulo.top - startY;

                    //Snap al grid 
                    
                    let col = Math.floor(( x / rectangulo.width) * COLS)+1; 
                    let row = Math.floor(( y / rectangulo.height) * ROWS)+1; 
                
                    col = Math.max(1, Math.min(COLS, col)); 
                    row = Math.max(1, Math.min(ROWS, row)); 
                    
                    box.dataset.col = col; 
                    box.dataset.row = row; 
                    
                    updatePosition(box); 

                    movePending = false;
                
                })
            }
        }); 
        
        document.addEventListener("mouseup", () => { 
            dragging = false; 
            box.style.cursor = 'grab'; 
            box.classList.remove("cajaMovimiento");

            if(state.activeElement === box) {
                state.activeElement = null;
            }
        }) 
    }
