(function () {
  "use strict";

  window.OK = window.OK || {};

  // Componente CourseFilters: barra de búsqueda y filtros por facultad y nivel.
  window.OK.CourseFilters = {

    // Estado de filtros activo.
    state: {
      query: "",
      facultad: "",  // "" = todas
      nivel: "",     // "" = todos
      status: "",    // "" = todos (draft, review, published, archived)
      sort: "titulo" // ordenamiento: "titulo", "facultad", "nivel"
    },

    // Renderiza los controles de filtro y devuelve el elemento contenedor.
    render: function (containerId, onChange, facultyCounts) {
      var container = document.getElementById(containerId || "courseFilters");
      container.innerHTML = "";

      var wrap = document.createElement("div");
      wrap.className = "course-filters";

      // Búsqueda por texto.
      var searchLabel = document.createElement("label");
      searchLabel.textContent = "Buscar cursos";
      searchLabel.style.display = "block";
      searchLabel.style.fontSize = "0.8rem";
      searchLabel.style.color = "var(--text-dim)";
      searchLabel.style.marginBottom = "6px";

      var searchInput = document.createElement("input");
      searchInput.type = "text";
      searchInput.placeholder = "Título, descripción...";
      searchInput.className = "filter-input";
      searchInput.value = this.state.query;
      searchInput.addEventListener("input", function (e) {
        this.state.query = e.target.value.toLowerCase();
        if (onChange) onChange(this.state);
      }.bind(this));

      // Filtro por facultad.
      var facLabel = document.createElement("label");
      facLabel.textContent = "Facultad";
      facLabel.style.display = "block";
      facLabel.style.fontSize = "0.8rem";
      facLabel.style.color = "var(--text-dim)";
      facLabel.style.marginTop = "14px";
      facLabel.style.marginBottom = "6px";

      var facSelect = document.createElement("select");
      facSelect.className = "filter-select";
      var facultades = [
        { valor: "SWE", nombre: "Ingeniería de Software" },
        { valor: "DAT", nombre: "Ciencia de Datos" },
        { valor: "SEC", nombre: "Ciberseguridad" },
        { valor: "MAT", nombre: "Matemáticas" },
        { valor: "CSC", nombre: "Computación" },
        { valor: "IAI", nombre: "Inteligencia Artificial" },
        { valor: "PHY", nombre: "Física" },
        { valor: "CHM", nombre: "Química" },
        { valor: "BIO", nombre: "Biología" },
        { valor: "HLT", nombre: "Ciencias de la Salud" },
        { valor: "BUS", nombre: "Negocios" },
        { valor: "DES", nombre: "Diseño" },
        { valor: "LNG", nombre: "Idiomas" },
        { valor: "HSS", nombre: "Ciencias Sociales" },
        { valor: "HUM", nombre: "Humanidades" },
        { valor: "LRN", nombre: "Aprendizaje" },
        { valor: "ENG", nombre: "Ingeniería" }
      ];
      var opciones = '<option value="">Todas</option>';
      facultades.forEach(function (f) {
        var count = facultyCounts && facultyCounts[f.valor] ? facultyCounts[f.valor] : 0;
        opciones += '<option value="' + f.valor + '">' + f.valor + ' · ' + f.nombre + ' <span class="faculty-count">(' + count + ')</span></option>';
      });
      facSelect.innerHTML = opciones;
      facSelect.value = this.state.facultad;
      facSelect.addEventListener("change", function (e) {
        this.state.facultad = e.target.value;
        if (onChange) onChange(this.state);
      }.bind(this));

      // Filtro por nivel.
      var nivLabel = document.createElement("label");
      nivLabel.textContent = "Nivel académico";
      nivLabel.style.display = "block";
      nivLabel.style.fontSize = "0.8rem";
      nivLabel.style.color = "var(--text-dim)";
      nivLabel.style.marginTop = "14px";
      nivLabel.style.marginBottom = "6px";

      var nivSelect = document.createElement("select");
      nivSelect.className = "filter-select";
      nivSelect.innerHTML =
        '<option value="">Todos</option>' +
        '<option value="L0">L0 · Fundamentos</option>' +
        '<option value="L1">L1 · Básico</option>' +
        '<option value="L2">L2 · Intermedio</option>' +
        '<option value="L3">L3 · Avanzado</option>' +
        '<option value="L4">L4 · Investigación</option>';
      nivSelect.value = this.state.nivel;
      nivSelect.addEventListener("change", function (e) {
        this.state.nivel = e.target.value;
        if (onChange) onChange(this.state);
      }.bind(this));

      // Filtro por estado de publicación.
      var pubLabel = document.createElement("label");
      pubLabel.textContent = "Estado de publicación";
      pubLabel.style.display = "block";
      pubLabel.style.fontSize = "0.8rem";
      pubLabel.style.color = "var(--text-dim)";
      pubLabel.style.marginTop = "14px";
      pubLabel.style.marginBottom = "6px";

      var pubSelect = document.createElement("select");
      pubSelect.className = "filter-select";
      pubSelect.innerHTML =
        '<option value="">Todos</option>' +
        '<option value="draft">Borrador</option>' +
        '<option value="review">En revisión</option>' +
        '<option value="published">Publicado</option>' +
        '<option value="archived">Archivado</option>';
      pubSelect.value = this.state.status;
      pubSelect.addEventListener("change", function (e) {
        this.state.status = e.target.value;
        if (onChange) onChange(this.state);
      }.bind(this));

      // Botón limpiar filtros.
      var clearBtn = document.createElement("button");
      clearBtn.type = "button";
      clearBtn.className = "btn-clear-filters";
      clearBtn.textContent = "Limpiar filtros";
      clearBtn.style.marginTop = "14px";
      clearBtn.style.padding = "6px 12px";
      clearBtn.style.fontSize = "0.8rem";
      clearBtn.style.background = "var(--bg-code)";
      clearBtn.style.border = "1px solid var(--border)";
      clearBtn.style.color = "var(--text-dim)";
      clearBtn.style.borderRadius = "var(--radius-sm)";
      clearBtn.style.cursor = "pointer";
      clearBtn.addEventListener("click", function () {
        this.state.query = "";
        this.state.facultad = "";
        this.state.nivel = "";
        this.state.status = "";
        searchInput.value = "";
        facSelect.value = "";
        nivSelect.value = "";
        pubSelect.value = "";
        if (onChange) onChange(this.state);
      }.bind(this));

      wrap.appendChild(searchLabel);
      wrap.appendChild(searchInput);
      wrap.appendChild(facLabel);
      wrap.appendChild(facSelect);
      wrap.appendChild(nivLabel);
      wrap.appendChild(nivSelect);
      wrap.appendChild(pubLabel);
      wrap.appendChild(pubSelect);
      wrap.appendChild(clearBtn);

      // Selector de ordenamiento.
      var sortLabel = document.createElement("label");
      sortLabel.textContent = "Ordenar por";
      sortLabel.style.display = "block";
      sortLabel.style.fontSize = "0.8rem";
      sortLabel.style.color = "var(--text-dim)";
      sortLabel.style.marginTop = "14px";
      sortLabel.style.marginBottom = "6px";

      var sortSelect = document.createElement("select");
      sortSelect.className = "filter-select";
      sortSelect.innerHTML =
        '<option value="titulo">Título (A-Z)</option>' +
        '<option value="facultad">Facultad</option>' +
        '<option value="nivel">Nivel académico</option>';
      sortSelect.value = this.state.sort;
      sortSelect.addEventListener("change", function (e) {
        this.state.sort = e.target.value;
        if (onChange) onChange(this.state);
      }.bind(this));

      wrap.appendChild(sortLabel);
      wrap.appendChild(sortSelect);
      container.appendChild(wrap);

      return wrap;
    },

    // Filtra una lista de cursos según el estado actual.
    filter: function (courses) {
      var self = this;
      return courses.filter(function (course) {
        var matchQuery = !self.state.query ||
          (course.titulo && course.titulo.toLowerCase().indexOf(self.state.query) !== -1) ||
          (course.descripcion && course.descripcion.toLowerCase().indexOf(self.state.query) !== -1) ||
          (course.subtitulo && course.subtitulo.toLowerCase().indexOf(self.state.query) !== -1);
        var matchFacultad = !self.state.facultad || course.facultad === self.state.facultad;
        var matchNivel = !self.state.nivel || course.nivel === self.state.nivel;
        var matchStatus = !self.state.status || course.status === self.state.status;
        return matchQuery && matchFacultad && matchNivel && matchStatus;
      });

      // Ordenamiento se aplica en app.js antes de paginar.
    }
  };

})();
