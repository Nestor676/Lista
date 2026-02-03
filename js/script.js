function tareaNueva() {
    let tarea = document.getElementById("inputTasca").value;
    if (tarea === "") {
        alert ("Introduce una taraea");
        return;
    }

    let nuevaTarea = document.createElement("li");
    nuevaTarea.classList.add('tasca');

    
    let spanText = document.createElement("span");
    spanText.className = "text-tasca";
    spanText.textContent = tarea;
    nuevaTarea.appendChild(spanText);

    
    let botones = document.createElement("div");
    botones.className = "botons";

    
    let completar = document.createElement("button");
    completar.className = "boto boto-completar";
    completar.textContent = "Completar";
    completar.onclick = function() {
        
    if (nuevaTarea.getAttribute('data-completada') !== 'true') {
            nuevaTarea.setAttribute('data-completada', 'true');
            nuevaTarea.classList.add('completada');

            const estadisticasEl = document.getElementById("estadistiques");
            const texto = estadisticasEl.textContent;
            const match = texto.match(/Total:\s*(\d+)\s*\|\s*Pendents:\s*(\d+)\s*\|\s*Completades:\s*(\d+)/i);
            
            if (match) {
                let total = parseInt(match[1], 10);
                let pendents = Math.max(0, parseInt(match[2], 10) - 1);
                let completades = parseInt(match[3], 10) + 1;
                estadisticasEl.textContent = `Total: ${total} | Pendents: ${pendents} | Completades: ${completades}`;
            }
        }
    }

    let borrar = document.createElement("button");
    borrar.className = "boto boto-eliminar";
    borrar.textContent = "Eliminar";
    borrar.onclick = function() {
        
    const estadisticasEl = document.getElementById("estadistiques");
    const texto = estadisticasEl.textContent;
    const match = texto.match(/Total:\s*(\d+)\s*\|\s*Pendents:\s*(\d+)\s*\|\s*Completades:\s*(\d+)/i);
    
    if (match) {
        let total = Math.max(0, parseInt(match[1], 10) - 1);
        let pendents = parseInt(match[2], 10);
        let completades = parseInt(match[3], 10);

        if (nuevaTarea.getAttribute('data-completada') === 'true') {
            completades = Math.max(0, completades - 1);
        } else {
            pendents = Math.max(0, pendents - 1);
        }

        estadisticasEl.textContent = `Total: ${total} | Pendents: ${pendents} | Completades: ${completades}`;
    }

    nuevaTarea.remove();
        const lista = document.getElementById("llistaTasques");
        
        if (lista.children.length === 0) {
            const li = document.createElement('li');
            
            li.className = 'missatge-buit';
            li.textContent = 'No hi ha tasques. Afegeix-ne una!';
            lista.appendChild(li);
        }
    }

    botones.appendChild(completar);
    botones.appendChild(borrar);
    nuevaTarea.appendChild(botones);

    const lista = document.getElementById("llistaTasques");
    const mensajeVacio = lista.querySelector(".missatge-buit");

    if (mensajeVacio) {
        mensajeVacio.remove();
    }

    lista.appendChild(nuevaTarea);

    (function actualizarContadoresAlAgregar() {
        const estadisticasEl = document.getElementById("estadistiques");
        const texto = estadisticasEl.textContent;
        const match = texto.match(/Total:\s*(\d+)\s*\|\s*Pendents:\s*(\d+)\s*\|\s*Completades:\s*(\d+)/i);
    
        if (match) {
            let total = parseInt(match[1], 10) + 1;
            let pendents = parseInt(match[2], 10) + 1;
            let completades = parseInt(match[3], 10);
            estadisticasEl.textContent = `Total: ${total} | Pendents: ${pendents} | Completades: ${completades}`;
        }
    })();

    document.getElementById("inputTasca").value = "";
}

function mostrarTodas() {
    const botones = document.querySelectorAll('.boto-filtre');
    botones.forEach(b => b.classList.remove('actiu'));
    
    const btn = Array.from(botones).find(b => b.textContent.trim().toLowerCase().startsWith('t'));
    
    if (btn) btn.classList.add('actiu');

    const lista = document.getElementById('llistaTasques');
    const items = Array.from(lista.querySelectorAll('li.tasca'));

    items.forEach(li => li.style.display = '');

    if (items.length === 0) {
        showEmptyMessage(lista, 'No hi ha tasques. Afegeix-ne una!');
    } else {
        removeEmptyMessage(lista);
    }
}

function mostrarPendents() {
    const botones = document.querySelectorAll('.boto-filtre');
    botones.forEach(b => b.classList.remove('actiu'));
    
    const btn = Array.from(botones).find(b => b.textContent.trim().toLowerCase().includes('pend'));
    
    if (btn) btn.classList.add('actiu');

    const lista = document.getElementById('llistaTasques');
    const items = Array.from(lista.querySelectorAll('li.tasca'));
    const visibles = items.filter(li => li.getAttribute('data-completada') !== 'true');

    items.forEach(li => li.style.display = visibles.includes(li) ? '' : 'none');

    if (visibles.length === 0) {
        showEmptyMessage(lista, 'No hi ha tasques pendents.');
    } else {
        removeEmptyMessage(lista);
    }
}

function mostrarCompletades() {
    const botones = document.querySelectorAll('.boto-filtre');
    botones.forEach(b => b.classList.remove('actiu'));
    
    const btn = Array.from(botones).find(b => b.textContent.trim().toLowerCase().includes('compl'));
    
    if (btn) btn.classList.add('actiu');

    const lista = document.getElementById('llistaTasques');
    const items = Array.from(lista.querySelectorAll('li.tasca'));
    const visibles = items.filter(li => li.getAttribute('data-completada') === 'true');

    items.forEach(li => li.style.display = visibles.includes(li) ? '' : 'none');

    if (visibles.length === 0) {
        showEmptyMessage(lista, 'No hi ha tasques completades.');
    } else {
        removeEmptyMessage(lista);
    }
}

function showEmptyMessage(lista, text) {
    removeEmptyMessage(lista);
    const li = document.createElement('li');
    
    li.className = 'missatge-buit';
    li.textContent = text;
    lista.appendChild(li);
}

function removeEmptyMessage(lista) {
    const mensaje = lista.querySelector('.missatge-buit');
    if (mensaje) mensaje.remove();
}

function borrarTodas() {
    let lista = document.getElementById("llistaTasques");
    lista.innerHTML = '';
}

function actualitzarEstadistiques() {
            const total = tasques.length;
            const completades = tasques.filter(tasca => tasca.completada).length;
            const pendents = total - completades;

            const estadistiques = document.getElementById('estadistiques');
            estadistiques.textContent = `Total: ${total} | Pendents: ${pendents} | Completades: ${completades}`;
}