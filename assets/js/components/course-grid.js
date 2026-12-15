(function () {
  "use strict";

  window.OK = window.OK || {};

  // Componente CourseGrid: renderiza la grilla del catálogo de cursos en la vista home.
  // Ahora soporta paginación y favoritos.
  window.OK.CourseGrid = {
    render: function (courses, onOpenCourse, containerId, options) {
      options = options || {};
      var grid = document.getElementById(containerId || "coursesGrid");
      grid.innerHTML = "";
      var shown = 0;
      courses.forEach(function (course) {
        shown++;
        grid.appendChild(window.OK.CourseCard.create(course, onOpenCourse, {
          isFavorite: options.isFavorite ? options.isFavorite(course.id) : false,
          onFavoriteToggle: options.onFavoriteToggle,
          viewMode: options.viewMode || "grid"
        }));
      });
      if (!shown) {
        grid.innerHTML = '<div class="empty-filter-state">No se encontraron cursos con los filtros aplicados.</div>';
      }

      // Renderizar paginación si hay opciones.
      if (options.totalPages && options.totalPages > 1) {
        this.renderPagination(options);
      } else {
        var pagEl = document.getElementById("paginationContainer");
        if (pagEl) pagEl.innerHTML = "";
      }
    },

    renderPagination: function (opts) {
      var container = document.getElementById("paginationContainer");
      if (!container) {
        container = document.createElement("div");
        container.id = "paginationContainer";
        container.className = "pagination";
        // Insertar después del resultsCount.
        var countEl = document.getElementById("resultsCount");
        if (countEl && countEl.parentNode) {
          countEl.parentNode.insertBefore(container, countEl.nextSibling);
        } else {
          document.body.appendChild(container);
        }
      }

      var page = opts.page;
      var totalPages = opts.totalPages;
      var html = "";

      // Botón anterior.
      html += '<button class="pagination-btn" ' +
        (page <= 1 ? 'disabled' : '') +
        ' onclick="window.OK.App.setPage(' + (page - 1) + ')">Anterior</button>';

      // Números de página (mostrar máximo 5 alrededor de la actual).
      var start = Math.max(1, page - 2);
      var end = Math.min(totalPages, page + 2);
      if (start > 1) {
        html += '<button class="pagination-btn" onclick="window.OK.App.setPage(1)">1</button>';
        if (start > 2) html += '<span class="pagination-info">...</span>';
      }
      for (var i = start; i <= end; i++) {
        html += '<button class="pagination-btn' + (i === page ? ' active' : '') +
          '" onclick="window.OK.App.setPage(' + i + ')">' + i + '</button>';
      }
      if (end < totalPages) {
        if (end < totalPages - 1) html += '<span class="pagination-info">...</span>';
        html += '<button class="pagination-btn" onclick="window.OK.App.setPage(' + totalPages + ')">' + totalPages + '</button>';
      }

      // Botón siguiente.
      html += '<button class="pagination-btn" ' +
        (page >= totalPages ? 'disabled' : '') +
        ' onclick="window.OK.App.setPage(' + (page + 1) + ')">Siguiente</button>';

      container.innerHTML = html;
    }
  };

})();