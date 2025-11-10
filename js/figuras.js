class Figura {
    constructor(posicionX, posicionY, colorLinea, colorRelleno, grosorLinea) {
        this.colorLinea = colorLinea;
        this.colorRelleno = colorRelleno;
        this.grosorLinea = grosorLinea;
        this.posicionX = posicionX;
        this.posicionY = posicionY;
    }
}

export class Cuadrado extends Figura {

    constructor(posicionX, posicionY, finX,finY, ancho, alto, colorLinea, colorRelleno, grosorLinea) {
        super(posicionX, posicionY, colorLinea, colorRelleno, grosorLinea);
        this.ancho = ancho;
        this.alto = alto;
        this.finX= finX;
        this.finY= finY;
    }
    
    dibujar(ctx) {
        ctx.beginPath();
        ctx.strokeStyle = this.colorLinea;
        ctx.fillStyle = this.colorRelleno;
        ctx.lineWidth = this.grosorLinea;

        ctx.fillRect(this.posicionX, this.posicionY, this.ancho, this.alto);
        ctx.strokeRect(this.posicionX, this.posicionY, this.ancho, this.alto);
    }
}

export class Circulo extends Figura {

    constructor(posicionX, posicionY, radio, colorLinea, colorRelleno, grosorLinea) {
        super(posicionX, posicionY, colorLinea, colorRelleno, grosorLinea);
        this.radio = radio;
    }
    
    dibujar(ctx) {
        ctx.beginPath();
        ctx.strokeStyle = this.colorLinea;
        ctx.fillStyle = this.colorRelleno;
        ctx.lineWidth = this.grosorLinea;
        
        ctx.arc(this.posicionX, this.posicionY, this.radio, 0, 2 * Math.PI);
        ctx.fill();
        ctx.stroke();
    }
}

export class Linea extends Figura {

    constructor(posicionX, posicionY, puntoFinalX, puntoFinalY, colorLinea, grosorLinea) {
        super(posicionX, posicionY, colorLinea, null, grosorLinea);
        this.puntoFinalX = puntoFinalX;
        this.puntoFinalY = puntoFinalY;
    }
    
    dibujar(ctx) {
        ctx.beginPath();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.strokeStyle = this.colorLinea;
        ctx.lineWidth = this.grosorLinea;
        
        ctx.moveTo(this.posicionX, this.posicionY);
        ctx.lineTo(this.puntoFinalX, this.puntoFinalY);
        ctx.stroke();
    }
}

export class Corazon extends Figura {

    constructor(posicionX, posicionY, tamano, colorLinea, colorRelleno, grosorLinea) {
        super(posicionX, posicionY, colorLinea, colorRelleno, grosorLinea);
        this.tamano = tamano;
    }
    
    dibujar(ctx) {
        ctx.beginPath();
        ctx.strokeStyle = this.colorLinea;
        ctx.fillStyle = this.colorRelleno;
        ctx.lineWidth = this.grosorLinea;

        const x = this.posicionX;
        const y = this.posicionY;
        const s = this.tamano; 
        
        ctx.moveTo(x, y); // El pico inferior

        
        ctx.bezierCurveTo(
            x + 0.5 * s, y - 0.5 * s,
            x + 1.5 * s, y - 1.5 * s, 
            x + 0.0 * s, y - 1.0 * s 
        );
        
        // Mitad izquierda del corazón
        ctx.bezierCurveTo(
            x - 1.5 * s, y - 1.5 * s,
            x - 0.5 * s, y - 0.5 * s,
            x, y
        );
        
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    }
}


export class Imagen extends Figura {

    constructor(imgElement, x, y, width, height) {
        super(x, y, 'black', null, 1);
        this.imgElement = imgElement;
        this.width = width;
        this.height = height;
    }

    dibujar(ctx) {
        // La imagen se dibuja usando las coordenadas y dimensiones del arrastre
        ctx.drawImage(this.imgElement, this.posicionX, this.posicionY, this.width, this.height);
    }
}


export class Lapiz {
    constructor(colorLinea, grosorLinea, puntos) {
        this.colorLinea = colorLinea;
        this.grosorLinea = grosorLinea;
        this.puntos = puntos || []; 
    }

    dibujar(ctx) {
        if (this.puntos.length < 1) return;

        ctx.beginPath();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.strokeStyle = this.colorLinea;
        ctx.lineWidth = this.grosorLinea;

        ctx.moveTo(this.puntos[0].x, this.puntos[0].y);
        
        
        for (let i = 1; i < this.puntos.length; i++) {
            ctx.lineTo(this.puntos[i].x, this.puntos[i].y);
        }

        ctx.stroke();
    }
}