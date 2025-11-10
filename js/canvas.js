import { Cuadrado,Circulo,Linea,Corazon, Imagen, Lapiz } from "./figuras.js";

const canvas = document.querySelector('#canvas');
const ctx = canvas.getContext("2d");


let trazoIniciado = false;
let figurasDibujadas = []; // Array para almacenar todas las figuras completadas
let figuraSeleccionada = null; // Inicialmente ninguna figura está seleccionada
let imagenParaDibujar = null; // Almacena el objeto Image cargado temporalmente


let puntosTrazoActual = [];

// Variable para el color de relleno
let colorRellenoSeleccionado = '#ffff00';
// Variable para el color de contorno/línea
let colorLineaSeleccionado = '#ff0000';

const BORRADOR_SIZE = 30;

let posicionCuirosor = {
    iniciales:{ 
        x:'',
        y:'' 
    },
    actuales:{
        x:'', 
        y:''
    },
    finales:{
        x:'', 
        y:''
    }
}




function cambiarFigura(nuevaFigura) {
    figuraSeleccionada = nuevaFigura;
    // Si la figura seleccionada no es Imagen, limpia la imagen temporal.
    if (nuevaFigura !== 'Imagen') {
        imagenParaDibujar = null;
    }
    console.log(`Figura seleccionada: ${figuraSeleccionada}`);
}


document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('btnCuadrado')?.addEventListener('click', () => cambiarFigura('Cuadrado'));
    document.getElementById('btnCirculo')?.addEventListener('click', () => cambiarFigura('Circulo'));
    document.getElementById('btnCorazon')?.addEventListener('click', () => cambiarFigura('Corazon'));
    document.getElementById('btnLinea')?.addEventListener('click', () => cambiarFigura('Linea'));
    document.getElementById('btnLapiz')?.addEventListener('click', () => cambiarFigura('Lapiz'));
    document.getElementById('btnBorrador')?.addEventListener('click', () => cambiarFigura('Borrador'));
    
   
    document.getElementById('fileInput')?.addEventListener('change', cargarImagen);

    
    document.getElementById('colorRellenoInput')?.addEventListener('input', (event) => {
        colorRellenoSeleccionado = event.target.value;
        console.log(`Color de relleno seleccionado: ${colorRellenoSeleccionado}`);
    });
    
    
    document.getElementById('colorLineaInput')?.addEventListener('input', (event) => {
        colorLineaSeleccionado = event.target.value;
        console.log(`Color de contorno/línea seleccionado: ${colorLineaSeleccionado}`);
    });

    
    document.getElementById('btnLimpiar')?.addEventListener('click', () => {
        figurasDibujadas = []; 
        redibujarTodo();    
        cambiarFigura(null); 
        console.log("Canvas limpiado.");
    });
});

// Función para cargar imagen
function cargarImagen(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                imagenParaDibujar = img;
                cambiarFigura('Imagen');
                console.log("Imagen cargada. Click en el canvas para colocar el sticker.");
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
}

// Función para redibujar todas las figuras
function redibujarTodo() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const figura of figurasDibujadas) {
        figura.dibujar(ctx);
    }
}



canvas.addEventListener('mousedown', (event) => {
    
    if (!figuraSeleccionada && !imagenParaDibujar) {
        console.log("No hay figura seleccionada.");
        return; 
    }
    
    console.log("Se hizo click inicial :", registrarPosicionCursor(event));
    
    if (figuraSeleccionada === 'Imagen' && imagenParaDibujar) {
        
        const pos = registrarPosicionCursor(event);
        const STICKER_SIZE = 100; 
        
       
        const x = pos.x - (STICKER_SIZE / 2);
        const y = pos.y - (STICKER_SIZE / 2);
        
        const sticker = new Imagen(imagenParaDibujar, x, y, STICKER_SIZE, STICKER_SIZE);
        figurasDibujadas.push(sticker);
        redibujarTodo();
        
        
        imagenParaDibujar = null;
        cambiarFigura(null); 
        
    } else {
        
        trazoIniciado = true;
        posicionCuirosor.iniciales = registrarPosicionCursor(event);

        
        if (figuraSeleccionada === 'Lapiz') {
            puntosTrazoActual = []; 
            puntosTrazoActual.push(posicionCuirosor.iniciales);
        }
        // Si es Borrador, lo tratamos como trazo continuo
    }
});

canvas.addEventListener('mousemove', (event) => {
    // Solo dibujamos si estamos arrastrando
    if(!trazoIniciado) return;

    posicionCuirosor.actuales = registrarPosicionCursor(event);
    const actual = posicionCuirosor.actuales;
    let previwe;

    if (figuraSeleccionada === 'Lapiz') {
        
        const lastPoint = puntosTrazoActual[puntosTrazoActual.length - 1];
        puntosTrazoActual.push(actual);
        
        ctx.beginPath();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.strokeStyle = colorLineaSeleccionado;
        ctx.lineWidth = 5;
        
        
        ctx.moveTo(lastPoint.x, lastPoint.y);
        ctx.lineTo(actual.x, actual.y);
        ctx.stroke();

    } else if (figuraSeleccionada === 'Borrador') {
        
        
        ctx.clearRect(
            actual.x - BORRADOR_SIZE / 2, 
            actual.y - BORRADOR_SIZE / 2, 
            BORRADOR_SIZE, 
            BORRADOR_SIZE
        );
        
    } else { 
        
        redibujarTodo();

        const inicio = posicionCuirosor.iniciales;
        
        if (figuraSeleccionada === 'Cuadrado') {
            const x = Math.min(inicio.x, actual.x);
            const y = Math.min(inicio.y, actual.y);
            const ancho = Math.abs(actual.x - inicio.x);
            const alto = Math.abs(actual.y - inicio.y);
            
            previwe = new Cuadrado(x, y, actual.x, actual.y, ancho, alto, colorLineaSeleccionado, "rgba(255, 255, 0, 0.4)", 3);
            
        } else if (figuraSeleccionada === 'Circulo') {
            const radio = Math.sqrt(Math.pow(actual.x - inicio.x, 2) + Math.pow(actual.y - inicio.y, 2));
            previwe = new Circulo(inicio.x, inicio.y, radio, colorLineaSeleccionado, "rgba(0, 0, 255, 0.4)", 3);
            
        } else if (figuraSeleccionada === 'Corazon') {
            const tamano = Math.max(Math.abs(actual.x - inicio.x), Math.abs(actual.y - inicio.y)) / 3; 
            const posicionYCorregida = inicio.y + (tamano * 0.9);
            
            previwe = new Corazon(inicio.x, posicionYCorregida, tamano, colorLineaSeleccionado, "rgba(255, 0, 255, 0.4)", 3);
            
        } else if (figuraSeleccionada === 'Linea') {
            previwe = new Linea(inicio.x, inicio.y, actual.x, actual.y, colorLineaSeleccionado, 2);
        }
        
        if (previwe) {
            previwe.dibujar(ctx);
        }
    }
});

canvas.addEventListener('mouseup', (event) => {
    // Si no hay figura seleccionada, salimos.
    if (!figuraSeleccionada) {
        trazoIniciado = false;
        return;
    }
    
    // Si la imagen está seleccionada, ya se manejó en mousedown, por lo que salimos.
    if (figuraSeleccionada === 'Imagen' && imagenParaDibujar) {
        return;
    }
    
   console.log("Se dejo de hacer click:", registrarPosicionCursor(event));
    trazoIniciado = false;
   posicionCuirosor.finales= registrarPosicionCursor(event);

   const inicio = posicionCuirosor.iniciales;
    const final = posicionCuirosor.finales;
    let figura;
    
    if (figuraSeleccionada === 'Cuadrado') {
        const x = Math.min(inicio.x, final.x);
        const y = Math.min(inicio.y, final.y);
        const ancho = Math.abs(final.x - inicio.x);
        const alto = Math.abs(final.y - inicio.y);
        
        figura = new Cuadrado(x, y, final.x, final.y, ancho, alto, colorLineaSeleccionado, colorRellenoSeleccionado, 3);
        
    } else if (figuraSeleccionada === 'Circulo') {
        const radio = Math.sqrt(Math.pow(final.x - inicio.x, 2) + Math.pow(final.y - inicio.y, 2));
        figura = new Circulo(inicio.x, inicio.y, radio, colorLineaSeleccionado, colorRellenoSeleccionado, 5);
        
    } else if (figuraSeleccionada === 'Corazon') {
        const tamano = Math.max(Math.abs(final.x - inicio.x), Math.abs(final.y - inicio.y)) / 3;
        const posicionYCorregida = inicio.y + (tamano * 0.9);
        
        figura = new Corazon(inicio.x, posicionYCorregida, tamano, colorLineaSeleccionado, colorRellenoSeleccionado, 3);
        
    } else if (figuraSeleccionada === 'Linea') {
        figura = new Linea(inicio.x, inicio.y, final.x, final.y, colorLineaSeleccionado, 5);
        
    } else if (figuraSeleccionada === 'Lapiz') { 
        if (puntosTrazoActual.length > 1) {
            // Guarda el Lapiz como una figura con todos sus puntos para que se redibuje
            figura = new Lapiz(colorLineaSeleccionado, 5, puntosTrazoActual);
        }
        puntosTrazoActual = []; // Limpia el array temporal
        
    } else if (figuraSeleccionada === 'Borrador') {
    
        return;
    }
    
    // Si se creo una figura valida, se agrega al historial
    if (figura) {
        figurasDibujadas.push(figura);
    }
    
    redibujarTodo(); 

});



function registrarPosicionCursor(event) {
    const posicion= {x: event.offsetX, y: event.offsetY};
    return posicion;
}

function obtenerPosicionPuntero(event) {
    if (trazoIniciado){
        console.log("(", event.offsetX, "-", event.offsetY, ")")
    ctx.beginPath();
    ctx.fillStyle = "magenta";
   
    ctx.strokeStyle = "black";
    ctx.arc(event.offsetX, event.offsetY, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    }
}

function iniciar(event) {
    console.log("(", event.offsetX, "-", event.offsetY, ")");
    trazoIniciado = true;
}
function finalizar(event) {
    console.log("(", event.offsetX, "-", event.offsetY, ")");
    trazoIniciado = false;
}