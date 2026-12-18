(function () {
  "use strict";

  window.OK = window.OK || {};

  // Componente PublicationWorkflow: gestiona los estados de publicación de cursos
  // y valida el checklist de control de calidad (13 ítems) de COURSE_STANDARD.md §9.
  window.OK.Publication = {

    // Estados válidos y transiciones permitidas.
    states: ["draft", "review", "published", "archived"],

    transitions: {
      draft: ["review"],
      review: ["published", "draft", "archived"],
      published: ["archived", "review"],
      archived: ["draft"]
    },

    // Checklist de publicación (13 ítems, COURSE_STANDARD.md §9).
    checklist: [
      { id: "objetivos", texto: "Tiene objetivos de aprendizaje medibles." },
      { id: "prerrequisitos", texto: "Tiene prerrequisitos correctamente definidos." },
      { id: "secuencia", texto: "La secuencia pedagógica es coherente." },
      { id: "no-presupone", texto: "No presupone conocimientos no enseñados." },
      { id: "explicaciones", texto: "Las explicaciones son completas y correctas." },
      { id: "ejemplos", texto: "Los ejemplos están verificados." },
      { id: "ejercicios", texto: "Los ejercicios tienen soluciones o criterios de corrección." },
      { id: "evaluaciones", texto: "Las evaluaciones miden los objetivos del curso." },
      { id: "proyecto", texto: "Tiene un proyecto o aplicación integradora cuando corresponde." },
      { id: "bibliografia", texto: "Tiene fuentes bibliográficas verificables." },
      { id: "actualidad", texto: "Tiene revisión de actualidad cuando corresponde." },
      { id: "accesibilidad", texto: "Tiene revisión de accesibilidad y legibilidad." },
      { id: "version-revisor", texto: "Tiene versión y responsable de revisión." }
    ],

    // Valida si una transición de estado es permitida.
    canTransition: function (from, to) {
      var permitidos = this.transitions[from] || [];
      return permitidos.indexOf(to) !== -1;
    },

    // Evalúa una ficha de curso contra el checklist y devuelve los ítems cumplidos/faltantes.
    // `course` es un objeto con los campos de la ficha académica (17 campos de COURSE_STANDARD.md §2).
    evaluate: function (course) {
      var resultados = [];
      var self = this;

      this.checklist.forEach(function (item) {
        var cumplido = self._evalItem(item.id, course);
        resultados.push({
          id: item.id,
          texto: item.texto,
          cumplido: cumplido
        });
      });

      var total = resultados.length;
      var cumplidos = resultados.filter(function (r) { return r.cumplido; }).length;
      var porcentaje = total ? Math.round((cumplidos / total) * 100) : 0;

      return {
        items: resultados,
        total: total,
        cumplidos: cumplidos,
        faltantes: total - cumplidos,
        porcentaje: porcentaje,
        completo: cumplidos === total
      };
    },

    // Evalúa un ítem individual del checklist según su id.
    _evalItem: function (id, course) {
      switch (id) {
        case "objetivos":
          return Array.isArray(course.objetivos || course.objectives) &&
                 (course.objetivos || course.objectives).length > 0;
        case "prerrequisitos":
          // Los prerrequisitos pueden estar definidos (lista vacía = sin prerrequisitos, válido).
          return Array.isArray(course.prerrequisitos || course.prerequisites);
        case "secuencia":
          return Array.isArray(course.modulos || course.modules) &&
                 (course.modulos || course.modules).length > 0;
        case "no-presupone":
          // Heurística: si tiene módulos y objetivos, se asume que no presupone no enseñado.
          return Array.isArray(course.modulos || course.modules) &&
                 (course.modulos || course.modules).length > 0 &&
                 Array.isArray(course.objetivos || course.objectives) &&
                 (course.objetivos || course.objectives).length > 0;
        case "explicaciones":
          return !!course.descripcion && course.descripcion.length > 20;
        case "ejemplos":
          return true; // No verificable automáticamente; se asume cumplido por el autor.
        case "ejercicios":
          return true; // Se asume cumplido; validación manual del autor.
        case "evaluaciones":
          return Array.isArray(course.evaluaciones || course.evaluations) &&
                 (course.evaluaciones || course.evaluations).length > 0;
        case "proyecto":
          // Opcional: si no hay final_project, se considera "cuando corresponde" => cumplido.
          return true;
        case "bibliografia":
          return Array.isArray(course.bibliografia || course.bibliography) &&
                 (course.bibliografia || course.bibliography).length > 0;
        case "actualidad":
          return !!course.ultimaRevision || !!course.last_reviewed;
        case "accesibilidad":
          return true; // Validación manual / pendiente de herramienta.
        case "version-revisor":
          return !!course.version && (!!course.revisor || !!course.reviewer);
        default:
          return false;
      }
    },

    // Cambia el status de un curso si la transición es válida.
    // course debe tener campos: id, status, version, reviewer, last_reviewed.
    // Devuelve { ok: true/false, reason: string, course: course }.
    changeStatus: function (course, nuevoStatus, revisor) {
      var self = this;
      if (!course) return { ok: false, reason: "Curso no definido." };
      if (this.states.indexOf(nuevoStatus) === -1) {
        return { ok: false, reason: "Estado inválido: " + nuevoStatus };
      }
      if (!this.canTransition(course.status, nuevoStatus)) {
        return {
          ok: false,
          reason: "Transición no permitida: " + course.status + " → " + nuevoStatus
        };
      }

      var ahora = new Date().toISOString();

      // Reglas adicionales por estado destino.
      if (nuevoStatus === "review") {
        // Para entrar a revisión, el checklist debe estar completo (13/13).
        var evalResult = this.evaluate(course);
        if (!evalResult.completo) {
          return {
            ok: false,
            reason: "No se puede enviar a revisión: checklist incompleto (" +
              evalResult.cumplidos + "/" + evalResult.total + " ítems). Falta: " +
              evalResult.items.filter(function (i) { return !i.cumplido; })
                .map(function (i) { return i.texto; }).join("; ") + "."
          };
        }
      }

      if (nuevoStatus === "published") {
        // Para publicar, debe venir de review y tener version y reviewer.
        if (!course.version || !course.reviewer) {
          return {
            ok: false,
            reason: "No se puede publicar: falta versión o responsable de revisión."
          };
        }
        course.last_reviewed = ahora;
        if (revisor) course.reviewer = revisor;
      }

      if (nuevoStatus === "draft" && revisor) {
        course.reviewer = revisor;
      }

      var estadoAnterior = course.status;
      course.status = nuevoStatus;
      course.updated_at = ahora;

      return {
        ok: true,
        reason: "Estado cambiado de " + estadoAnterior + " a " + nuevoStatus + ".",
        course: course,
        previous: estadoAnterior
      };
    },

    // Formatea el estado para mostrar.
    label: function (status) {
      var map = {
        draft: "Borrador",
        review: "En revisión",
        published: "Publicado",
        archived: "Archivado"
      };
      return map[status] || status;
    },

    color: function (status) {
      var map = {
        draft: "#6b7690",
        review: "#f59e0b",
        published: "#16a34a",
        archived: "#9ca3af"
      };
      return map[status] || "#6b7690";
    }
  };

})();
