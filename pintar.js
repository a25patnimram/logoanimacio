var canva = document.getElementById("myCanvas");
var pol = canva.getContext("2d");

const margen = 15;
const diametro = 80;
const altura = 245;
const radio = diametro/2;



function circulo1(){
    pol.fillStyle="#00ADEF";    
    pol.beginPath();
    pol.arc(margen + radio, margen + radio, radio, 0, Math.PI*2);
    pol.fill(); 
}

function cuadrado1(){
    pol.fillStyle="#000000";
    pol.beginPath();
    pol.rect(margen, margen*2+diametro, diametro, altura-(margen+diametro));
    pol.fill();
}

function cuadrado2(){
    pol.fillStyle="#000000";
    pol.beginPath();
    pol.rect(margen*2+diametro, margen, diametro, altura);
    pol.fill();
}

function cuadrado3(){
    pol.fillStyle="#000000";
    pol.beginPath();
    pol.rect(margen*3+diametro*2, margen, diametro, altura-(margen+diametro));
    pol.fill();
}

function circulo2(x, y){
    pol.fillStyle="#00ADEF";
    pol.beginPath();
    pol.arc(x, y, radio, 0, Math.PI*2);
    pol.fill();
}

function dibujarTodo(x, y) {
    pol.clearRect(0, 0, canva.width, canva.height);

    
    circulo1();
    cuadrado3();
    cuadrado2();
    circulo2(x, y);
    cuadrado1();
}

function pintarRatoli(event) {
    const rect = canva.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    dibujarTodo(x, y);
}

dibujarTodo(245, 220);