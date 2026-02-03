 // Array per emmagatzemar les tasques
        let tasques = [];
        let filtreActiu = 'totes';

        // Objecte per representar una tasca
        function crearTasca(text) {
            return {
                id: Date.now(),
                text: text,
                completada: false
            };
        }

        // Funció per afegir una tasca
        function afegirTasca() {
            const input = document.getElementById('inputTasca');
            const textTasca = input.value.trim();

            // Validació: no afegir tasques buides
            if (textTasca === '') {
                alert('Escriu una tasca!');
                return;
            }

            // Crear nova tasca i afegir-la a l'array
            const novaTasca = crearTasca(textTasca);
            tasques.push(novaTasca);

            // Netejar l'input
            input.value = '';

            // Actualitzar la vista
            mostrarTasques();
            actualitzarEstadistiques();
        }

        // Funció per mostrar les tasques al DOM
        function mostrarTasques() {
            const llista = document.getElementById('llistaTasques');
            
            // Filtrar tasques segons el filtre actiu
            let tasquesFiltrades = tasques;
            
            if (filtreActiu === 'pendents') {
                tasquesFiltrades = tasques.filter(tasca => !tasca.completada);
            } else if (filtreActiu === 'completades') {
                tasquesFiltrades = tasques.filter(tasca => tasca.completada);
            }

            // Si no hi ha tasques, mostrar missatge
            if (tasquesFiltrades.length === 0) {
                llista.innerHTML = '<li class="missatge-buit">No hi ha tasques en aquesta categoria </li>';
                return;
            }

            // Generar HTML per cada tasca
            let html = '';
            tasquesFiltrades.forEach((tasca) => {
                const classeCompletada = tasca.completada ? 'completada' : '';
                const checked = tasca.completada ? 'checked' : '';
                
                html += `
                    <li class="tasca ${classeCompletada}">
                        <input type="checkbox" class="checkbox" ${checked} 
                               onchange="canviarEstat(${tasca.id})">
                        <span class="text-tasca">${tasca.text}</span>
                        <button class="boto-eliminar" onclick="eliminarTasca(${tasca.id})">
                            X
                        </button>
                    </li>
                `;
            });

            llista.innerHTML = html;
        }

        // Funció per canviar l'estat d'una tasca (completada/pendent)
        function canviarEstat(id) {
            // Buscar la tasca per id
            const tasca = tasques.find(t => t.id === id);
            
            if (tasca) {
                tasca.completada = !tasca.completada;
                mostrarTasques();
                actualitzarEstadistiques();
            }
        }

        // Funció per eliminar una tasca
        function eliminarTasca(id) {
            // Utilitzar filter per crear un nou array sense la tasca eliminada
            tasques = tasques.filter(tasca => tasca.id !== id);
            
            mostrarTasques();
            actualitzarEstadistiques();
        }

        // Funció per eliminar totes les tasques
        function eliminarTotes() {
            if (tasques.length === 0) {
                return;
            }

            // Condicional per confirmar l'acció
            const confirmacio = confirm('Estàs segur que vols eliminar totes les tasques?');
            
            if (confirmacio) {
                tasques = [];
                mostrarTasques();
                actualitzarEstadistiques();
            }
        }

        // Funció per actualitzar les estadístiques
        function actualitzarEstadistiques() {
            const total = tasques.length;
            const completades = tasques.filter(tasca => tasca.completada).length;
            const pendents = total - completades;

            const estadistiques = document.getElementById('estadistiques');
            estadistiques.textContent = `Total: ${total} | Pendents: ${pendents} | Completades: ${completades}`;
        }

        // Funció per filtrar tasques
        function filtrarTasques(tipus) {
            filtreActiu = tipus;
            
            // Actualitzar botons de filtre
            const botonsFiltres = document.querySelectorAll('.boto-filtre');
            botonsFiltres.forEach(boto => {
                boto.classList.remove('actiu');
            });
            
            event.target.classList.add('actiu');
            
            mostrarTasques();
        }

        // Inicialitzar l'aplicació
        mostrarTasques();
        actualitzarEstadistiques();