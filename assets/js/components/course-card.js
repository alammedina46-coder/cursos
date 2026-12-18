(function () {
  "use strict";

  window.OK = window.OK || {};

  // Componente CourseCard: renderiza una tarjeta de curso individual.
  // Ahora incluye botón de favorito y certificado (si el curso está completo).
  window.OK.CourseCard = {
    create: function (course, onClick, options) {
      options = options || {};
      var stats = window.OK.CourseData.courseStats(course);
      var pub = window.OK.Publication;
      var evalResult = null;
      // Solo evaluar checklist si el curso tiene campos académicos
      if (course.objetivos || course.objectives || course.prerrequisitos || course.prerequisites ||
          course.modulos || course.modules || course.evaluaciones || course.evaluations ||
          course.bibliografia || course.bibliography) {
        evalResult = pub.evaluate(course);
      }
      var statusColor = pub.color(course.status);
      var isFav = options.isFavorite === true;
      var onFavToggle = options.onFavoriteToggle;
      var viewMode = options.viewMode || "grid";
      var card = document.createElement("div");
      card.className = "course-card" + (viewMode === "list" ? " list-card" : "");
      card.innerHTML =
        '<div class="favorite-wrapper">' +
        '  <button class="btn-favorite' + (isFav ? ' favorited' : '') +
        '" title="' + (isFav ? 'Quitar de favoritos' : 'Agregar a favoritos') + '">' +
        (isFav ? '★' : '☆') + '</button>' +
        '</div>' +
        '<h2>' + course.titulo + '</h2>' +
        '<div class="subtitulo">' + (course.subtitulo || "") + '</div>' +
        '<div class="status-badge ' + course.status + '">' + pub.label(course.status) + '</div>' +
        '<div class="descripcion">' + (course.descripcion || "") + '</div>' +
        '<div class="checklist-chip">Checklist: ' + (evalResult ? '<strong>' + evalResult.cumplidos + '/' + evalResult.total + '</strong> (' + evalResult.porcentaje + '%)' : 'sin datos') + '</div>' +
        '<div class="progress-bar"><div class="progress-fill" style="width:' +
        (stats.total ? (stats.done / stats.total) * 100 : 0) + '%"></div></div>' +
        '<div class="progress-label">' + stats.done + " / " + stats.total + " lecciones</div>" +
        (stats.total > 0 && stats.done === stats.total
          ? '<div class="certificate-badge">🏆 Certificado disponible</div>'
          : '') +
        (course.htmlDisponible === false
          ? '<div style="font-size:0.75rem; color:var(--text-faint); margin-top:6px;">Contenido en desarrollo</div>'
          : '');
      card.addEventListener("click", function (e) {
        // Si se hizo click en el botón de favorito, no abrir el detalle.
        if (e.target.closest(".btn-favorite")) {
          e.stopPropagation();
          if (onFavToggle) onFavToggle(course.id);
          return;
        }
        onClick(course);
      });
      return card;
    }
  };

})();