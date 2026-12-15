(function () {
  "use strict";

  window.OK = window.OK || {};

  // Componente ProgressUI: barra de progreso, etiqueta, puntos de leccion y boton de completado.
  window.OK.ProgressUI = {
    update: function (course, lessonIndex, barId, labelId, markDoneBtnId, containerId) {
      var prog = window.OK.Storage.get()[course.id] || { completadas: [] };
      var lessons = window.OK.CourseData.flatLessons(course.config);
      var done = lessons.filter(function (l) {
        return prog.completadas.indexOf(window.OK.Storage.lessonKey(course.id, l.leccion.archivo)) !== -1;
      }).length;

      var bar = document.getElementById(barId || "sidebarProgressBar");
      if (bar) bar.style.width = (lessons.length ? (done / lessons.length) * 100 : 0) + "%";
      var label = document.getElementById(labelId || "sidebarProgressLabel");
      if (label) label.textContent = done + " de " + lessons.length + " lecciones completadas";

      window.OK.LessonSidebar.updateDots(course, containerId || "sidebarLessons");

      var current = lessons[lessonIndex].leccion;
      var isDone = prog.completadas.indexOf(window.OK.Storage.lessonKey(course.id, current.archivo)) !== -1;
      var btn = document.getElementById(markDoneBtnId || "markDoneBtn");
      if (btn) {
        btn.classList.toggle("completed", isDone);
        btn.textContent = isDone ? "Completada" : "Marcar como completada";
      }
    }
  };

})();
