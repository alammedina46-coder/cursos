(function () {
  "use strict";

  var STORAGE_KEY = "progreso_cursos_v2";

  window.OK = window.OK || {};

  // Estados de dominio del estudiante
  window.OK.MasteryState = {
    NOT_STARTED: "not_started",   // No iniciado
    IN_PROGRESS: "in_progress",   // En curso
    PRACTICED: "practiced",       // Practicado (ejercicios hechos)
    MASTERED: "mastered"          // Dominado (evaluación aprobada)
  };

  // Tipos de evaluación
  window.OK.EvaluationType = {
    DIAGNOSTIC: "diagnostica",
    FORMATIVE: "formativa",
    PRACTICAL: "practica",
    INTEGRATIVE: "integradora",
    FINAL: "final"
  };

  // Umbrales de puntuación para considerar una lección como "dominada"
  window.OK.MASTERY_THRESHOLD = 0.7; // 70%

  // Componente Storage v2: persistencia de progreso con estados de dominio y evaluaciones.
  window.OK.Storage = {
    key: STORAGE_KEY,

    get: function () {
      try {
        var data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
        // Migrar datos del formato v1 al v2 si es necesario
        return this._migrateV1ToV2(data);
      } catch (e) {
        return {};
      }
    },

    save: function (data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    },

    lessonKey: function (courseId, file) {
      return courseId + "::" + file;
    },

    // Migrar datos del formato v1 (solo completadas) a v2 (con estados de dominio)
    _migrateV1ToV2: function (data) {
      var migrated = {};
      var changed = false;
      for (var courseId in data) {
        if (!data.hasOwnProperty(courseId)) continue;
        var courseData = data[courseId];
        var v2Course = { lecciones: {}, evaluaciones: [], proyectos: [] };

        if (courseData.completadas && Array.isArray(courseData.completadas)) {
          courseData.completadas.forEach(function (key) {
            v2Course.lecciones[key] = {
              estado: window.OK.MasteryState.MASTERED,
              completadoEn: null,
              intentos: 1,
              puntuacion: null
            };
          });
          changed = true;
        }

        if (courseData.ultima) {
          v2Course.ultima = courseData.ultima;
        }

        // Preservar otros campos si existen
        if (courseData.lecciones && typeof courseData.lecciones === "object") {
          v2Course.lecciones = courseData.lecciones;
        }
        if (courseData.evaluaciones && Array.isArray(courseData.evaluaciones)) {
          v2Course.evaluaciones = courseData.evaluaciones;
        }
        if (courseData.proyectos && Array.isArray(courseData.proyectos)) {
          v2Course.proyectos = courseData.proyectos;
        }

        migrated[courseId] = v2Course;
      }
      if (changed) {
        this.save(migrated);
      }
      return migrated;
    },

    // Obtener el estado de dominio de una lección específica
    getLessonMastery: function (courseId, lessonFile) {
      var data = this.get();
      var courseData = data[courseId];
      if (!courseData || !courseData.lecciones) return window.OK.MasteryState.NOT_STARTED;
      var key = this.lessonKey(courseId, lessonFile);
      var lesson = courseData.lecciones[key];
      return lesson ? lesson.estado : window.OK.MasteryState.NOT_STARTED;
    },

    // Obtener puntuación de una lección
    getLessonScore: function (courseId, lessonFile) {
      var data = this.get();
      var courseData = data[courseId];
      if (!courseData || !courseData.lecciones) return null;
      var key = this.lessonKey(courseId, lessonFile);
      var lesson = courseData.lecciones[key];
      return lesson ? lesson.puntuacion : null;
    },

    // Registrar intento de evaluación en una lección
    recordEvaluationAttempt: function (courseId, lessonFile, type, score, total, maxScore, answeredCorrectly, totalQuestions) {
      var data = this.get();
      if (!data[courseId]) {
        data[courseId] = { lecciones: {}, evaluaciones: [], proyectos: [] };
      }
      if (!data[courseId].lecciones) {
        data[courseId].lecciones = {};
      }
      var key = this.lessonKey(courseId, lessonFile);
      if (!data[courseId].lecciones[key]) {
        data[courseId].lecciones[key] = {
          estado: window.OK.MasteryState.NOT_STARTED,
          intentos: 0,
          puntuacion: null,
          historial: []
        };
      }

      var lesson = data[courseId].lecciones[key];
      lesson.intentos = (lesson.intentos || 0) + 1;
      lesson.puntuacion = score;
      lesson.ultimoIntento = new Date().toISOString();

      // Agregar al historial de intentos
      if (!lesson.historial) lesson.historial = [];
      lesson.historial.push({
        tipo: type,
        puntuacion: score,
        total: total,
        maxScore: maxScore,
        porcentaje: maxScore > 0 ? (score / maxScore) * 100 : 0,
        fecha: new Date().toISOString(),
        respondidasCorrectamente: answeredCorrectly,
        totalPreguntas: totalQuestions
      });

      // Determinar nuevo estado de dominio
      var porcentaje = maxScore > 0 ? score / maxScore : 0;
      if (porcentaje >= window.OK.MASTERY_THRESHOLD) {
        lesson.estado = window.OK.MasteryState.MASTERED;
      } else if (porcentaje > 0) {
        lesson.estado = window.OK.MasteryState.PRACTICED;
      } else {
        lesson.estado = lesson.estado === window.OK.MasteryState.NOT_STARTED
          ? window.OK.MasteryState.IN_PROGRESS
          : lesson.estado;
      }

      // Registrar evaluación global
      data[courseId].evaluaciones.push({
        curso: courseId,
        leccion: lessonFile,
        tipo: type,
        puntuacion: score,
        total: total,
        maxScore: maxScore,
        porcentaje: maxScore > 0 ? (score / maxScore) * 100 : 0,
        fecha: new Date().toISOString()
      });

      data[courseId].ultima = key;
      this.save(data);
      return lesson.estado;
    },

    // Marcar lección como practicada (ejercicios hechos, sin evaluación aún)
    markPracticed: function (courseId, lessonFile) {
      var data = this.get();
      if (!data[courseId]) {
        data[courseId] = { lecciones: {}, evaluaciones: [], proyectos: [] };
      }
      if (!data[courseId].lecciones) {
        data[courseId].lecciones = {};
      }
      var key = this.lessonKey(courseId, lessonFile);
      if (!data[courseId].lecciones[key]) {
        data[courseId].lecciones[key] = {
          estado: window.OK.MasteryState.NOT_STARTED,
          intentos: 0,
          puntuacion: null,
          historial: []
        };
      }
      if (data[courseId].lecciones[key].estado === window.OK.MasteryState.NOT_STARTED) {
        data[courseId].lecciones[key].estado = window.OK.MasteryState.PRACTICED;
      }
      data[courseId].ultima = key;
      this.save(data);
    },

    // Marcar lección como iniciada
    markInProgress: function (courseId, lessonFile) {
      var data = this.get();
      if (!data[courseId]) {
        data[courseId] = { lecciones: {}, evaluaciones: [], proyectos: [] };
      }
      if (!data[courseId].lecciones) {
        data[courseId].lecciones = {};
      }
      var key = this.lessonKey(courseId, lessonFile);
      if (!data[courseId].lecciones[key]) {
        data[courseId].lecciones[key] = {
          estado: window.OK.MasteryState.NOT_STARTED,
          intentos: 0,
          puntuacion: null,
          historial: []
        };
      }
      if (data[courseId].lecciones[key].estado === window.OK.MasteryState.NOT_STARTED) {
        data[courseId].lecciones[key].estado = window.OK.MasteryState.IN_PROGRESS;
      }
      data[courseId].ultima = key;
      this.save(data);
    },

    // Registrar proyecto completado
    recordProject: function (courseId, projectId, title, score, maxScore, rubric) {
      var data = this.get();
      if (!data[courseId]) {
        data[courseId] = { lecciones: {}, evaluaciones: [], proyectos: [] };
      }
      if (!data[courseId].proyectos) {
        data[courseId].proyectos = [];
      }
      data[courseId].proyectos.push({
        id: projectId,
        titulo: title,
        puntuacion: score,
        maxScore: maxScore,
        porcentaje: maxScore > 0 ? (score / maxScore) * 100 : 0,
        rúbrica: rubric || [],
        fecha: new Date().toISOString()
      });
      this.save(data);
    },

    // Obtener estadísticas completas de un curso
    getCourseStats: function (courseId) {
      var data = this.get();
      var courseData = data[courseId];
      if (!courseData) {
        return { total: 0, notStarted: 0, inProgress: 0, practiced: 0, mastered: 0, evaluations: 0, projects: 0 };
      }
      var lecciones = courseData.lecciones || {};
      var keys = Object.keys(lecciones);
      var stats = { total: keys.length, notStarted: 0, inProgress: 0, practiced: 0, mastered: 0 };
      keys.forEach(function (k) {
        var est = lecciones[k].estado;
        if (est === window.OK.MasteryState.NOT_STARTED) stats.notStarted++;
        else if (est === window.OK.MasteryState.IN_PROGRESS) stats.inProgress++;
        else if (est === window.OK.MasteryState.PRACTICED) stats.practiced++;
        else if (est === window.OK.MasteryState.MASTERED) stats.mastered++;
      });
      stats.evaluations = (courseData.evaluaciones || []).length;
      stats.projects = (courseData.proyectos || []).length;
      return stats;
    },

    // Obtener recomendaciones de repaso (lecciones con puntuación baja o sin dominar)
    getReviewRecommendations: function (courseId, limit) {
      var data = this.get();
      var courseData = data[courseId];
      if (!courseData || !courseData.lecciones) return [];
      var recommendations = [];
      var keys = Object.keys(courseData.lecciones);
      keys.forEach(function (key) {
        var lesson = courseData.lecciones[key];
        var score = lesson.puntuacion || 0;
        var estado = lesson.estado;
        var prioridad = 0;
        var razon = "";

        if (estado === window.OK.MasteryState.NOT_STARTED) {
          prioridad = 1;
          razon = "Lección no iniciada";
        } else if (estado === window.OK.MasteryState.IN_PROGRESS) {
          prioridad = 2;
          razon = "Lección en progreso";
        } else if (estado === window.OK.MasteryState.PRACTICED) {
          prioridad = 3;
          razon = "Ejercicios completados, pendiente evaluación";
        } else if (estado === window.OK.MasteryState.MASTERED) {
          // Verificar si necesita repaso (puntuación baja en intento reciente)
          if (score < window.OK.MASTERY_THRESHOLD * 100) {
            prioridad = 4;
            razon = "Dominado pero puntuación baja (" + Math.round(score) + "%)";
          }
        }

        if (prioridad > 0) {
          recommendations.push({
            leccion: key,
            estado: estado,
            puntuacion: score,
            prioridad: prioridad,
            razon: razon,
            intentos: lesson.intentos || 0
          });
        }
      });

      // Ordenar por prioridad (más alta primero)
      recommendations.sort(function (a, b) { return b.prioridad - a.prioridad; });

      if (limit) return recommendations.slice(0, limit);
      return recommendations;
    },

    // Verificar si un curso está completamente dominado
    isCourseMastered: function (courseId, totalLessons) {
      var stats = this.getCourseStats(courseId);
      return stats.mastered === totalLessons && totalLessons > 0;
    }
  };

})();
