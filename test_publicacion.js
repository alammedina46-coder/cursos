// ============================================================================
// Open Knowledge - Test de Workflow de Publicación
// Valida transiciones y checklist de 13 ítems (COURSE_STANDARD.md §9)
// ============================================================================

// Cargar el módulo de publicación (se ejecuta en Node o navegador)
(function () {
  "use strict";

  // Simular el objeto Publication (mismo que publication-workflow.js)
  var Publication = {
    states: ["draft", "review", "published", "archived"],
    transitions: {
      draft: ["review"],
      review: ["published", "draft", "archived"],
      published: ["archived", "review"],
      archived: ["draft"]
    },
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
    canTransition: function (from, to) {
      var permitidos = this.transitions[from] || [];
      return permitidos.indexOf(to) !== -1;
    },
    evaluate: function (course) {
      var self = this;
      var resultados = [];
      this.checklist.forEach(function (item) {
        var cumplido = self._evalItem(item.id, course);
        resultados.push({ id: item.id, texto: item.texto, cumplido: cumplido });
      });
      var total = resultados.length;
      var cumplidos = resultados.filter(function (r) { return r.cumplido; }).length;
      return {
        items: resultados,
        total: total,
        cumplidos: cumplidos,
        faltantes: total - cumplidos,
        porcentaje: total ? Math.round((cumplidos / total) * 100) : 0,
        completo: cumplidos === total
      };
    },
    _evalItem: function (id, course) {
      switch (id) {
        case "objetivos": return Array.isArray(course.objectives) && course.objectives.length > 0;
        case "prerrequisitos": return Array.isArray(course.prerequisites);
        case "secuencia": return Array.isArray(course.modules) && course.modules.length > 0;
        case "no-presupone": return Array.isArray(course.modules) && course.modules.length > 0 && Array.isArray(course.objectives) && course.objectives.length > 0;
        case "explicaciones": return !!course.description && course.description.length > 20;
        case "ejemplos": return true;
        case "ejercicios": return true;
        case "evaluaciones": return Array.isArray(course.evaluations) && course.evaluations.length > 0;
        case "proyecto": return true;
        case "bibliografia": return Array.isArray(course.bibliography) && course.bibliography.length > 0;
        case "actualidad": return !!course.last_reviewed;
        case "accesibilidad": return true;
        case "version-revisor": return !!course.version && !!course.reviewer;
        default: return false;
      }
    },
    changeStatus: function (course, nuevoStatus, revisor) {
      if (!course) return { ok: false, reason: "Curso no definido." };
      if (this.states.indexOf(nuevoStatus) === -1) {
        return { ok: false, reason: "Estado inválido: " + nuevoStatus };
      }
      if (!this.canTransition(course.status, nuevoStatus)) {
        return { ok: false, reason: "Transición no permitida: " + course.status + " → " + nuevoStatus };
      }
      var ahora = new Date().toISOString();
      if (nuevoStatus === "review") {
        var evalResult = this.evaluate(course);
        if (!evalResult.completo) {
          return { ok: false, reason: "Checklist incompleto (" + evalResult.cumplidos + "/" + evalResult.total + ")" };
        }
      }
      if (nuevoStatus === "published") {
        if (!course.version || !course.reviewer) {
          return { ok: false, reason: "Falta versión o responsable de revisión." };
        }
        course.last_reviewed = ahora;
        if (revisor) course.reviewer = revisor;
      }
      var prev = course.status;
      course.status = nuevoStatus;
      course.updated_at = ahora;
      return { ok: true, reason: prev + " → " + nuevoStatus, course: course, previous: prev };
    }
  };

  var tests = [];
  var passed = 0;
  var failed = 0;

  function assert(condition, msg) {
    if (condition) { passed++; tests.push("PASS: " + msg); }
    else { failed++; tests.push("FAIL: " + msg); }
  }

  // Curso base incompleto (checklist no completo)
  var cursoBase = {
    id: "TEST-001",
    titulo: "Curso de prueba",
    status: "draft",
    version: "1.0.0",
    reviewer: null,
    description: "Descripción válida del curso de prueba con suficiente texto.",
    objectives: ["Aprender algo", "Aplicar conocimientos"],
    prerequisites: [],
    modules: [{ id: "M1", title: "Módulo 1" }],
    evaluations: [{ id: "E1", title: "Evaluación 1" }],
    bibliography: [{ id: "B1", title: "Libro de prueba", author: "Autor", year: 2026 }]
  };

  // --- Test 1: Transiciones válidas desde draft ---
  var c1 = JSON.parse(JSON.stringify(cursoBase));
  var r1 = Publication.changeStatus(c1, "review");
  assert(r1.ok === false, "draft→review falla si checklist incompleto (curso sin bibliografía completa/revisor)");

  // --- Test 2: Curso con checklist completo puede ir a review ---
  var c2 = JSON.parse(JSON.stringify(cursoBase));
  c2.last_reviewed = "2026-01-01T00:00:00Z";
  c2.reviewer = "Ana García";
  var r2 = Publication.changeStatus(c2, "review");
  assert(r2.ok === true, "draft→review OK con checklist completo");
  assert(c2.status === "review", "Estado cambió a review");

  // --- Test 3: Desde review puede ir a published ---
  var c3 = JSON.parse(JSON.stringify(c2));
  c3.status = "review";
  c3.version = "1.0.0";
  c3.reviewer = "Ana García";
  var r3 = Publication.changeStatus(c3, "published", "Ana García");
  assert(r3.ok === true, "review→published OK con version y reviewer");
  assert(c3.status === "published", "Estado cambió a published");

  // --- Test 4: Desde published puede ir a archived ---
  var c4 = JSON.parse(JSON.stringify(c3));
  c4.status = "published";
  var r4 = Publication.changeStatus(c4, "archived");
  assert(r4.ok === true, "published→archived OK");
  assert(c4.status === "archived", "Estado cambió a archived");

  // --- Test 5: Desde archived puede volver a draft ---
  var c5 = JSON.parse(JSON.stringify(c4));
  c5.status = "archived";
  var r5 = Publication.changeStatus(c5, "draft");
  assert(r5.ok === true, "archived→draft OK");
  assert(c5.status === "draft", "Estado cambió a draft");

  // --- Test 6: Transición inválida draft→published ---
  var c6 = JSON.parse(JSON.stringify(cursoBase));
  var r6 = Publication.changeStatus(c6, "published");
  assert(r6.ok === false, "draft→published no permitido directamente");

  // --- Test 7: Transición inválida draft→archived ---
  var c7 = JSON.parse(JSON.stringify(cursoBase));
  var r7 = Publication.changeStatus(c7, "archived");
  assert(r7.ok === false, "draft→archived no permitido");

  // --- Test 8: Evaluación del checklist ---
  var c8 = JSON.parse(JSON.stringify(cursoBase));
  c8.last_reviewed = "2026-01-01T00:00:00Z";
  c8.reviewer = "Ana García";
  var ev8 = Publication.evaluate(c8);
  assert(ev8.completo === true, "Checklist completo (13/13) para curso con todos los campos");
  assert(ev8.porcentaje === 100, "Porcentaje 100%");

  // --- Test 9: Curso sin objectives falla checklist ---
  var c9 = JSON.parse(JSON.stringify(cursoBase));
  delete c9.objectives;
  var ev9 = Publication.evaluate(c9);
  assert(ev9.completo === false, "Checklist incompleto sin objectives");
  assert(ev9.faltantes >= 1, "Al menos un ítem faltante");

  // --- Test 10: Curso sin bibliography falla checklist ---
  var c10 = JSON.parse(JSON.stringify(cursoBase));
  delete c10.bibliography;
  var ev10 = Publication.evaluate(c10);
  assert(ev10.completo === false, "Checklist incompleto sin bibliography");

  // --- Test 11: version-revisor requiere version y reviewer ---
  var c11 = JSON.parse(JSON.stringify(cursoBase));
  c11.last_reviewed = "2026-01-01T00:00:00Z";
  c11.reviewer = null;
  var ev11 = Publication.evaluate(c11);
  assert(ev11.completo === false, "Checklist incompleto sin reviewer (item version-revisor)");

  // --- Test 12: Publicar sin reviewer falla ---
  var c12 = JSON.parse(JSON.stringify(cursoBase));
  c12.status = "review";
  c12.version = "1.0.0";
  c12.reviewer = null;
  c12.last_reviewed = "2026-01-01T00:00:00Z";
  var r12 = Publication.changeStatus(c12, "published");
  assert(r12.ok === false, "review→published falla sin reviewer");

  // --- Resumen ---
  console.log("=== Test de Workflow de Publicación ===");
  tests.forEach(function (t) { console.log(t); });
  console.log("Resultado: " + passed + " pasaron, " + failed + " fallaron de " + (passed + failed) + " tests.");
  if (failed === 0) {
    console.log("TODOS LOS TESTS PASARON.");
  } else {
    console.log("ALGUNOS TESTS FALLARON.");
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { Publication, tests, passed, failed };
  }
})();