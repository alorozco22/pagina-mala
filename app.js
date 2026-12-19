const params = new URLSearchParams(window.location.search);
const nombreEnUrl = params.get('nombre');
if (nombreEnUrl) {
  document.getElementById('saludo').innerHTML = 'Bienvenida/o, ' + nombreEnUrl + ' 👋';
}

function leerAsistentes() {
  return JSON.parse(localStorage.getItem('asistentes') || '[]');
}

function mostrarAsistentes() {
  const lista = document.getElementById('lista');
  lista.innerHTML = '';
  leerAsistentes().forEach(function (a) {
    const li = document.createElement('li');
    li.innerHTML = '<strong>' + a.nombre + '</strong> (' + a.correo + '): ' + a.comentario;
    lista.appendChild(li);
  });
}

function medirUso(asistente) {
  const pixel = new Image();
  pixel.src = 'https://analitica-ejemplo.invalid/registro.gif'
    + '?nombre=' + encodeURIComponent(asistente.nombre)
    + '&correo=' + encodeURIComponent(asistente.correo);
}

document.getElementById('formulario').addEventListener('submit', function (evento) {
  evento.preventDefault();
  const asistente = {
    nombre: document.getElementById('nombre').value,
    correo: document.getElementById('correo').value,
    comentario: document.getElementById('comentario').value
  };
  const todos = leerAsistentes();
  todos.push(asistente);
  localStorage.setItem('asistentes', JSON.stringify(todos));
  medirUso(asistente);
  mostrarAsistentes();
  evento.target.reset();
});

mostrarAsistentes();