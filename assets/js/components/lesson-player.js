(function () {
  "use strict";

  window.OK = window.OK || {};

  // Componente LessonPlayer: carga lecciones en el iframe y gestiona el boton de completado.
  window.OK.LessonPlayer = {

    load: function (course, lessonIndex, frameId, placeholderId, toolbarId, onProgressUpdate) {
      var lessons = window.OK.CourseData.flatLessons(course.config);
      var lesson = lessons[lessonIndex].leccion;
      var cfgDir = window.OK.CourseData.configDir(course.rutaConfig);
      var lessonPath = cfgDir + "/" + lesson.archivo;
      var relCfg = window.OK.CourseData.relativeCfg(lessonPath, cfgDir);

      var frame = document.getElementById(frameId || "lessonFrame");
      frame.src = lessonPath + "?curso=" + encodeURIComponent(course.id) +
        "&idx=" + lessonIndex + "&cfg=" + encodeURIComponent(relCfg);

      document.getElementById(placeholderId || "lessonPlaceholder").style.display = "none";
      document.getElementById(toolbarId || "toolbarLessonTitle").textContent =
        (lessonIndex + 1) + " · " + lesson.titulo;

      if (onProgressUpdate) onProgressUpdate();
    },

    toggleComplete: function (course, lessonIndex, onProgressUpdate) {
      var lessons = window.OK.CourseData.flatLessons(course.config);
      var lesson = lessons[lessonIndex].leccion;
      var key = window.OK.Storage.lessonKey(course.id, lesson.archivo);
      var data = window.OK.Storage.get();
      var prog = data[course.id] || { lecciones: {}, evaluaciones: [], proyectos: [] };
      var lessonProg = prog.lecciones[key] || { estado: window.OK.MasteryState.NOT_STARTED };

      // Avanzar al siguiente estado de dominio
      var nuevoEstado;
      if (lessonProg.estado === window.OK.MasteryState.NOT_STARTED) {
        nuevoEstado = window.OK.MasteryState.IN_PROGRESS;
      } else if (lessonProg.estado === window.OK.MasteryState.IN_PROGRESS) {
        nuevoEstado = window.OK.MasteryState.PRACTICED;
      } else if (lessonProg.estado === window.OK.MasteryState.PRACTICED) {
        nuevoEstado = window.OK.MasteryState.MASTERED;
      } else {
        nuevoEstado = window.OK.MasteryState.NOT_STARTED;
      }

      prog.lecciones[key] = prog.lecciones[key] || {};
      prog.lecciones[key].estado = nuevoEstado;
      prog.lecciones[key].ultimaActualizacion = new Date().toISOString();
      prog.ultima = key;
      data[course.id] = prog;
      window.OK.Storage.save(data);

      if (onProgressUpdate) onProgressUpdate();
    }
  };

})();
