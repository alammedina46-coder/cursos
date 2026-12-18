(function () {
  "use strict";

  window.OK = window.OK || {};

  // Componente CourseData v2: utilidades de estructura de cursos (config, módulos, lecciones, estadísticas de dominio, evaluaciones).
  window.OK.CourseData = {

    // Aplana modulos > lecciones en una lista ordenada [{modulo, leccion}].
    flatLessons: function (config) {
      var out = [];
      config.modulos.forEach(function (mod, mi) {
        mod.lecciones.forEach(function (les) {
          out.push({ modulo: mi, leccion: les });
        });
      });
      return out;
    },

    // Numero de leccion a partir del nombre de archivo (00-01 -> 00.01, p1 -> P1).
    lessonNum: function (file, moduleIndex) {
      var base = file.split("/").pop().replace(/\.html$/, "");
      var p = base.match(/^p(\d)/);
      if (p) return "P" + p[1];
      var m = base.match(/^(\d+)-(\d+)/);
      if (m) return m[1] + "." + m[2];
      return (moduleIndex + 1) + ".";
    },

    // Ruta relativa desde un archivo de leccion hasta el directorio del config.
    relativeCfg: function (fromFile, toDir) {
      var from = fromFile.split("/");
      from.pop();
      var to = toDir.split("/");
      var i = 0;
      while (i < from.length && i < to.length && from[i] === to[i]) i++;
      var ups = from.length - i;
      var downs = to.slice(i);
      return (ups ? new Array(ups + 1).join("../") : "") + downs.join("/");
    },

    // Directorio que contiene el config.js de un curso.
    configDir: function (configPath) {
      var parts = configPath.split("/");
      parts.pop();
      return parts.join("/");
    },

    // Estadísticas de progreso de un curso con estados de dominio.
    courseStats: function (course) {
      if (!course.config) return { total: 0, notStarted: 0, inProgress: 0, practiced: 0, mastered: 0, evaluations: 0, projects: 0 };
      var lessons = this.flatLessons(course.config);
      var prog = window.OK.Storage.get()[course.id] || { lecciones: {} };
      var stats = { total: lessons.length, done: 0, notStarted: 0, inProgress: 0, practiced: 0, mastered: 0, evaluations: 0, projects: 0 };
      lessons.forEach(function (l) {
        var key = window.OK.Storage.lessonKey(course.id, l.leccion.archivo);
        var est = (prog.lecciones && prog.lecciones[key]) ? prog.lecciones[key].estado : window.OK.MasteryState.NOT_STARTED;
        if (est === window.OK.MasteryState.NOT_STARTED) stats.notStarted++;
        else { stats.done++; if (est === window.OK.MasteryState.IN_PROGRESS) stats.inProgress++; else if (est === window.OK.MasteryState.PRACTICED) stats.practiced++; else if (est === window.OK.MasteryState.MASTERED) stats.mastered++; }
      });
      stats.evaluations = (prog.evaluaciones || []).length;
      stats.projects = (prog.proyectos || []).length;
      return stats;
    },

    // Verificar si un curso está completamente dominado (todas las lecciones en estado MASTERED).
    isCourseMastered: function (course) {
      var stats = this.courseStats(course);
      return stats.mastered === stats.total && stats.total > 0;
    },

    // Obtener recomendaciones de repaso para un curso.
    getReviewRecommendations: function (course, limit) {
      return window.OK.Storage.getReviewRecommendations(course.id, limit);
    },

    // Calcular porcentaje de dominio del curso (0-100).
    masteryPercentage: function (course) {
      var stats = this.courseStats(course);
      if (stats.total === 0) return 0;
      // ponderar: mastered=100, practiced=75, in_progress=50, not_started=0
      var weighted =
        stats.mastered * 100 +
        stats.practiced * 75 +
        stats.inProgress * 50 +
        stats.notStarted * 0;
      return Math.round(weighted / stats.total);
    },

    // Obtener el estado de dominio de una lección específica dentro de un curso.
    getLessonMastery: function (course, lessonFile) {
      return window.OK.Storage.getLessonMastery(course.id, lessonFile);
    },

    // Obtener puntuación de una lección.
    getLessonScore: function (course, lessonFile) {
      return window.OK.Storage.getLessonScore(course.id, lessonFile);
    }

  };

})();
