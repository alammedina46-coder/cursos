(function () {
  "use strict";

  window.OK = window.OK || {};

  // Componente ProgressUI v2: barra de progreso, etiqueta, puntos de leccion, estados de dominio y evaluaciones.
  window.OK.ProgressUI = {
    // Colores por estado de dominio
    MASTERY_COLORS: {
      not_started: "#cbd5e1",    // gris
      in_progress: "#3b82f6",    // azul
      practiced: "#f59e0b",      // amber
      mastered: "#10b981"        // verde
    },

    // Actualizar barra de progreso, etiqueta, puntos de leccion y boton de completado.
    update: function (course, lessonIndex, barId, labelId, markDoneBtnId, containerId) {
      var prog = window.OK.Storage.get()[course.id] || { lecciones: {} };
      var lessons = window.OK.CourseData.flatLessons(course.config);

      // Contar lecciones por estado de dominio
      var counts = { not_started: 0, in_progress: 0, practiced: 0, mastered: 0 };
      lessons.forEach(function (l) {
        var key = window.OK.Storage.lessonKey(course.id, l.leccion.archivo);
        var est = (prog.lecciones && prog.lecciones[key]) ? prog.lecciones[key].estado : "not_started";
        counts[est] = (counts[est] || 0) + 1;
      });

      var done = counts.mastered;
      var bar = document.getElementById(barId || "sidebarProgressBar");
      if (bar) bar.style.width = (lessons.length ? (done / lessons.length) * 100 : 0) + "%";
      var label = document.getElementById(labelId || "sidebarProgressLabel");
      if (label) {
        label.textContent =
          done + " de " + lessons.length + " lecciones dominadas (" +
          Math.round((done / lessons.length) * 100) + "%)";
      }

      window.OK.LessonSidebar.updateDots(course, containerId || "sidebarLessons");

      var current = lessons[lessonIndex].leccion;
      var key = window.OK.Storage.lessonKey(course.id, current.archivo);
      var lessonProg = (prog.lecciones && prog.lecciones[key]) || {};
      var isDone = lessonProg.estado === window.OK.MasteryState.MASTERED;
      var btn = document.getElementById(markDoneBtnId || "markDoneBtn");
      if (btn) {
        btn.classList.toggle("completed", isDone);
        btn.classList.remove("btn-not-started", "btn-in-progress", "btn-practiced", "btn-mastered");
        btn.classList.add("btn-" + (lessonProg.estado || "not_started"));
        btn.textContent = isDone ? "Dominada ✓" : window.OK.MasteryState[lessonProg.estado.toUpperCase()] || "Marcar como completada";
        btn.style.backgroundColor = window.OK.ProgressUI.MASTERY_COLORS[lessonProg.estado || "not_started"];
      }

      // Mostrar indicador de evaluación si existe
      var evalInfo = document.getElementById("lessonEvalInfo");
      if (evalInfo) {
        var score = window.OK.Storage.getLessonScore(course.id, current.archivo);
        if (score !== null && score !== undefined) {
          evalInfo.textContent = "Última puntuación: " + Math.round(score * 100) + "%";
          evalInfo.style.display = "inline";
        } else {
          evalInfo.style.display = "none";
        }
      }
    },

    // Renderizar puntos de lección en el sidebar con colores de dominio.
    renderDots: function (course, containerId) {
      var sidebar = document.getElementById(containerId || "sidebarLessons");
      if (!sidebar) return;
      var prog = window.OK.Storage.get()[course.id] || { lecciones: {} };
      var lessons = window.OK.CourseData.flatLessons(course.config);

      var dotsHtml = "";
      lessons.forEach(function (l, i) {
        var key = window.OK.Storage.lessonKey(course.id, l.leccion.archivo);
        var lessonProg = (prog.lecciones && prog.lecciones[key]) || {};
        var estado = lessonProg.estado || "not_started";
        var color = window.OK.ProgressUI.MASTERY_COLORS[estado];
        var titulo = l.leccion.titulo || "Lección";
        dotsHtml +=
          '<div class="lesson-item" data-index="' + i + '" style="cursor:pointer;">' +
          '<span class="lesson-dot" style="background-color:' + color + ';"></span>' +
          '<span class="lesson-num">' + (i + 1) + '</span>' +
          '<span style="font-size:0.85rem;">' + titulo + '</span>' +
          '</div>';
      });
      sidebar.innerHTML = dotsHtml;

      // Agregar eventos de clic a los puntos
      var items = sidebar.querySelectorAll(".lesson-item");
      items.forEach(function (item, i) {
        item.onclick = function () {
          if (typeof window.OK.App.setLessonIndex === "function") {
            window.OK.App.setLessonIndex(i);
          }
        };
      });
    },

    // Mostrar estadísticas de dominio en una tarjeta
    renderMasteryCard: function (course, containerId) {
      var container = document.getElementById(containerId || "masteryCard");
      if (!container) return;
      var stats = window.OK.CourseData.courseStats(course);
      var pct = window.OK.CourseData.masteryPercentage(course);
      var isMastered = window.OK.CourseData.isCourseMastered(course);

      container.innerHTML =
        '<div class="mastery-card">' +
        '<div class="mastery-header">' +
        '<span class="mastery-title">Estado de dominio</span>' +
        (isMastered ? '<span class="mastery-badge mastered">Curso dominado</span>' : '') +
        '</div>' +
        '<div class="mastery-stats">' +
        '<div class="stat"><span class="stat-value">' + stats.mastered + '</span><span class="stat-label">Dominadas</span></div>' +
        '<div class="stat"><span class="stat-value">' + stats.practiced + '</span><span class="stat-label">Practicadas</span></div>' +
        '<div class="stat"><span class="stat-value">' + stats.inProgress + '</span><span class="stat-label">En curso</span></div>' +
        '<div class="stat"><span class="stat-value">' + stats.notStarted + '</span><span class="stat-label">No iniciadas</span></div>' +
        '</div>' +
        '<div class="mastery-progress">' +
        '<div class="progress-bar"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
        '<span class="progress-value">' + pct + '% de dominio</span>' +
        '</div>' +
        '<div class="mastery-eval">' +
        '<span class="eval-count">Evaluaciones: ' + stats.evaluations + ' | Proyectos: ' + stats.projects + '</span>' +
        '</div>' +
        '</div>';
    }

  };

})();
