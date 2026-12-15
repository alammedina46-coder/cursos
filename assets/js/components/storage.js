(function () {
  "use strict";

  var STORAGE_KEY = "progreso_cursos_v1";

  window.OK = window.OK || {};

  // Componente Storage: persistencia de progreso en localStorage.
  window.OK.Storage = {
    key: STORAGE_KEY,

    get: function () {
      try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
      } catch (e) {
        return {};
      }
    },

    save: function (data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    },

    lessonKey: function (courseId, file) {
      return courseId + "::" + file;
    }
  };

})();
