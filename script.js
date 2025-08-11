let numeroSecreto;
let intentos;
let maxNumero = 10;
let sonidoAcierto = new Audio("sonidos/correcto.mp3");
let sonidoError = new Audio("sonidos/error.wav");

function iniciarJuego(){
    numeroSecreto = Math.floor(Math.random() * maxNumero) + 1;
    intentos = 0;
    document.getElementById('mensaje').textContent = '';
    document.getElementById('intentos').textContent = 'Intentos: 0';
    document.getElementById('intento').value = '';
    document.getElementById('rango-texto').textContent = `Estoy pensando en un número del 1 al ${maxNumero}...`;
    document.body.className = '';
}

function cambiarDificultad(){
    maxNumero = parseInt(document.getElementById('dificultad').value, 10);
    iniciarJuego();
}

function darFeedback(tipo){
    // tipo = 'acierto' | 'error'
    document.body.className = tipo === 'acierto' ? 'acierto' : 'error';
    setTimeout(() => { document.body.className = ''; }, 600);
}

function comprobar(){
    const intentoEl = document.getElementById('intento');
    let intento = intentoEl.value.trim();

    if(intento === ''){
        document.getElementById('mensaje').textContent = '⚠️ Ingresa un número.';
        sonidoError.play();
        darFeedback('error');
        return;
    }

    intento = parseInt(intento, 10);
    if(Number.isNaN(intento)){
        document.getElementById('mensaje').textContent = '⚠️ Valor inválido.';
        sonidoError.play(); darFeedback('error');
        return;
    }

    if(intento < 1 || intento > maxNumero){
        document.getElementById('mensaje').textContent = `🔢 Ingresa un número entre 1 y ${maxNumero}.`;
        sonidoError.play(); darFeedback('error');
        return;
    }

    intentos++;
    document.getElementById('intentos').textContent = 'Intentos: ' + intentos;

    if(intento === numeroSecreto){
        document.getElementById('mensaje').textContent = `🎉 ¡Acertaste en ${intentos} intentos!`;
        sonidoAcierto.play();
        darFeedback('acierto');

        // pedir nombre y guardar en ranking (async, silencioso)
        setTimeout(() => {
            const nombre = prompt('Ingresa tu nombre para el ranking:');
            if(nombre && nombre.trim() !== ''){
                fetch('guardar_puntaje.php', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/x-www-form-urlencoded'},
                    body: `jugador=${encodeURIComponent(nombre.trim())}&intentos=${intentos}`
                })
                .catch(err => console.warn('No se pudo guardar puntaje:', err));
            }
            // reiniciar después de guardar/prompt
            iniciarJuego();
        }, 700);

    } else if(intento > numeroSecreto){
        document.getElementById('mensaje').textContent = '📉 Demasiado alto. Intenta un número más bajo.';
        sonidoError.play(); darFeedback('error');
    } else {
        document.getElementById('mensaje').textContent = '📈 Demasiado bajo. Intenta un número más alto.';
        sonidoError.play(); darFeedback('error');
    }
}

// eventos
window.onload = () => {
    iniciarJuego();
    document.getElementById('btnProbar').addEventListener('click', comprobar);
    document.getElementById('intento').addEventListener('keydown', (e) => {
        if(e.key === 'Enter') comprobar();
    });
};