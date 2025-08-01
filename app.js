let listaAmigosRegistrados = [];

/**
 * Agrega un nombre a la lista de listaAmigosRegistrados y actualiza el DOM.
 */
function agregarAmigo() {
    let nombre = document.getElementById('amigo').value.trim();
    let listaAmigos = document.getElementById('listaAmigos');

    if (nombre === '') {
        alert("Por favor, inserte un nombre.");
        return;
    }

    if (listaAmigosRegistrados.includes(nombre)) {
        alert("Este nombre ya ha sido agregado.");
        return;
    }
    
    listaAmigosRegistrados.push(nombre);

    // Actualiza la lista en el DOM.
    let nuevoAmigo = document.createElement('li');
    nuevoAmigo.textContent = nombre;
    listaAmigos.appendChild(nuevoAmigo);

    // Limpia el campo de entrada.
    document.getElementById('amigo').value = '';
}

/**
 * Realiza el sorteo de un solo amigo secreto.
 */
function sortearAmigo() {
    let resultado = document.getElementById('resultado');
    
    if (listaAmigosRegistrados.length === 0) {
        alert("Por favor, agregue al menos un amigo para el sorteo.");
        return;
    }
    
    // Genera un índice aleatorio basado en la longitud del array 'listaAmigosRegistrados'.
    let indiceSorteado = Math.floor(Math.random() * listaAmigosRegistrados.length);
    
    // Obtiene el nombre del amigo en el índice aleatorio.
    let amigoSorteado = listaAmigosRegistrados[indiceSorteado];
    
    // Crea el mensaje para mostrar en pantalla.
    let mensaje = `El amigo secreto sorteado es: ${amigoSorteado}`;

    // Limpia los resultados anteriores y muestra el nuevo mensaje.
    resultado.innerHTML = `<p>${mensaje}</p>`;
    
    // Opcional: Ocultar la lista de listaAmigosRegistrados para solo mostrar el resultado.
    document.getElementById('listaAmigos').style.display = 'none';
}