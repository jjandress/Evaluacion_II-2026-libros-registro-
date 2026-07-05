function renderTabla() {
    const tbody = document.querySelector("#tbody");
    tbody.innerHTML = "";
    libros.forEach(function(l){
        const fila = document.createElement("tr");
        fila.innerHTML = `
            <td>${l.titulo}</td>
            <td>${l.tapaDura}</td>
            <td>${l.categoria}</td>
        `;

        if (l.categoria === "Ficción") {
            fila.classList.add("bg-ficcion");
        }   else if (l.categoria === "No ficción") {
            fila.classList.add("bg-no-ficcion");
        }   else if (l.categoria === "Fantasía") {
            fila.classList.add("bg-fantasia");
        }

        tbody.appendChild(fila);
    });
}

function contadorLibro() {

    const ficcion =  document.querySelector("#ficcion");
    const NoFiccion = document.querySelector("#noFiccion");
    const fantasia = document.querySelector("#fantasia");
    const total = document.querySelector("#total");

    let cFiccion = 0;
    let cNoFiccion = 0;
    let cFantasia = 0;


    libros.forEach(function(l){
        if (l.categoria === "Ficción") {
            cFiccion++;
        }   else if (l.categoria === "No ficción") {
            cNoFiccion++;
        }   else if (l.categoria === "Fantasía") {
            cFantasia++;
        }
    });

    ficcion.innerHTML = cFiccion;
    NoFiccion.innerHTML = cNoFiccion;
    fantasia.innerHTML = cFantasia;
    total.innerHTML = libros.length;
}

const libros = [];
const formulario = document.querySelector("#formulario");

formulario.addEventListener("submit", function(evento){
    evento.preventDefault();

    const tituloLibro = formulario.titulo.value;
    let tapaDuraLibro = formulario.tapadura.value;
    let categoriaLibro = formulario.categoria.value;

    if (tituloLibro.trim() === "") {
        const errorTitulo = document.querySelector("#errorti");
        errorTitulo.innerHTML = "Escriba un titulo de libro.";
        setTimeout(() => {
            errorTitulo.innerHTML = "";
        }, 2000);
        return
    }

    if (tapaDuraLibro !== "1" && tapaDuraLibro !== "0") {
        const errorTapa = document.querySelector("#errortd");
        errorTapa.innerHTML = "Selecciones un tipo de tapa";
        setTimeout(() => {
            errorTapa.innerHTML = "";
        }, 2000);
        return
    }

    if (categoriaLibro === "0") {
        const errorCategoria = document.querySelector("#errorc");
        errorCategoria.innerHTML = "Seleccione una categoria."
        setTimeout(() => {
            errorCategoria.innerHTML = "";
        }, 2000);
        return
    }

    if (tapaDuraLibro === "1") {
        tapaDuraLibro = "Sí";
    }   else if (tapaDuraLibro === "0") {
        tapaDuraLibro = "No"
    }

    if (categoriaLibro === "1") {
        categoriaLibro = "Ficción";
    }   else if (categoriaLibro === "2") {
        categoriaLibro = "No ficción"
    }   else if (categoriaLibro === "3") {
        categoriaLibro = "Fantasía"
    }

    const libro = {
        titulo: tituloLibro,
        tapaDura: tapaDuraLibro,
        categoria: categoriaLibro
    }

    libros.push(libro);

    console.log("Libros", libros);

    alert("Libro agregado correctamente!");
    console.log("Hice click!");

    renderTabla();
    contadorLibro();
    formulario.reset();
});