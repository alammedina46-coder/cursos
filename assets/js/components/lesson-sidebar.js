(function () {
  "use strict";

  window.OK = window.OK || {};

  // Componente LessonSidebar: renderiza la lista de modulos y lecciones de la barra lateral.
  window.OK.LessonSidebar = {

    render: function (course, onSelectLesson, containerId) {
      var sidebar = document.getElementById(containerId || "sidebarLessons");
      sidebar.innerHTML = "";
      var lessons = window.OK.CourseData.flatLessons(course.config);

      course.config.modulos.forEach(function (mod, mi) {
        var title = document.createElement("div");
        title.className = "module-title";
        title.textContent = mod.titulo;
        sidebar.appendChild(title);

        mod.lecciones.forEach(function (les) {
          var flatIndex = -1;
          for (var i = 0; i < lessons.length; i++) {
            if (lessons[i].leccion === les) { flatIndex = i; break; }
          }
          var item = document.createElement("div");
          item.className = "lesson-item";
          item.dataset.index = String(flatIndex);

          var num = document.createElement("span");
          num.className = "lesson-num";
          num.textContent = window.OK.CourseData.lessonNum(les.archivo, mi);

          var dot = document.createElement("span");
          dot.className = "lesson-dot";

          var label = document.createElement("span");
          label.textContent = les.titulo;
          label.style.flex = "1";

          item.appendChild(num);
          item.appendChild(dot);
          item.appendChild(label);

          item.addEventListener("click", function () {
            onSelectLesson(Number(this.dataset.index));
          });
          sidebar.appendChild(item);
        });
      });

      return lessons;
    },

    setActive: function (index, containerId) {
      var sidebar = document.getElementById(containerId || "sidebarLessons");
      var items = sidebar.querySelectorAll(".lesson-item");
      items.forEach(function (el) {
        el.classList.toggle("active", Number(el.dataset.index) === index);
      });
    },

    updateDots: function (course, containerId) {
      var sidebar = document.getElementById(containerId || "sidebarLessons");
      var lessons = window.OK.CourseData.flatLessons(course.config);
      var prog = window.OK.Storage.get()[course.id] || { lecciones: {} };
      sidebar.querySelectorAll(".lesson-item").forEach(function (el) {
        var idx = Number(el.dataset.index);
        var l = lessons[idx];
        if (!l) return;
        var key = window.OK.Storage.lessonKey(course.id, l.leccion.archivo);
        var lessonProg = (prog.lecciones && prog.lecciones[key]) || {};
        var isDone = lessonProg.estado === window.OK.MasteryState.MASTERED;
        var dot = el.querySelector(".lesson-dot");
        if (dot) dot.classList.toggle("done", isDone);
      });
    }
  };

})();
