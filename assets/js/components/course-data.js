(function () {
  "use strict";

  window.OK = window.OK || {};

  // Componente CourseData: utilidades de estructura de cursos (config, módulos, lecciones, estadísticas).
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

    // Estadisticas de progreso de un curso: total y lecciones completadas.
    courseStats: function (course) {
      if (!course.config) return { total: 0, done: 0 };
      var lessons = this.flatLessons(course.config);
      var prog = window.OK.Storage.get()[course.id] || { completadas: [] };
      var done = lessons.filter(function (l) {
        return prog.completadas.indexOf(window.OK.Storage.lessonKey(course.id, l.leccion.archivo)) !== -1;
      }).length;
      return { total: lessons.length, done: done };
    }
  };

})();
