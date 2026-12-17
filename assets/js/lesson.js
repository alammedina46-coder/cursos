(function () {
  "use strict";

  var STORAGE_KEY = "progreso_cursos_v2";

  function getParams() {
    var p = {};
    var q = location.search.replace(/^\?/, "");
    if (!q) return p;
    q.split("&").forEach(function (kv) {
      var parts = kv.split("=");
      if (parts.length === 2) p[decodeURIComponent(parts[0])] = decodeURIComponent(parts[1]);
    });
    return p;
  }

  function getProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch (e) {
      return {};
    }
  }

  function saveProgress(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function flatLessons(config) {
    var out = [];
    config.modulos.forEach(function (mod, mi) {
      mod.lecciones.forEach(function (les) {
        out.push({ modulo: mi, leccion: les });
      });
    });
    return out;
  }

  function lessonKey(courseId, file) {
    return courseId + "::" + file;
  }

  function queryFor(idx, selfPath, targetCfg) {
    return "?curso=" + encodeURIComponent(state.curso) +
      "&idx=" + idx +
      "&cfg=" + encodeURIComponent(targetCfg) +
      "&self=" + encodeURIComponent(selfPath);
  }

  function cfgFor(archivo) {
    var parts = archivo.split("/");
    parts.pop();
    return parts.length ? new Array(parts.length + 1).join("../") : "";
  }

  var state = getParams();

  function hideNav() {
    var doneBtn = document.getElementById("markDone");
    if (doneBtn) doneBtn.style.display = "none";
    var nav = document.querySelector(".lesson-nav");
    if (nav) nav.style.display = "none";
    document.title = "Curso · (sin progreso)";
  }

  function render(config) {
    var lessons = flatLessons(config);
    var idx = Number(state.idx) || 0;
    var current = lessons[idx];
    if (!current) {
      hideNav();
      return;
    }

    document.title = current.leccion.titulo + " · " + config.curso;
    var tag = document.querySelector(".lesson-tag");
    if (tag && config.modulos[current.modulo]) {
      tag.textContent = config.modulos[current.modulo].titulo;
    }

    var prevBtn = document.getElementById("prevLesson");
    var nextBtn = document.getElementById("nextLesson");

    if (idx > 0) {
      var prevLesson = lessons[idx - 1].leccion;
      var prevSelf = prevLesson.archivo;
      prevBtn.href = state.cfg + "/" + prevSelf + queryFor(idx - 1, prevSelf, cfgFor(prevSelf));
    } else {
      prevBtn.setAttribute("disabled", "true");
    }

    if (idx < lessons.length - 1) {
      var nextLesson = lessons[idx + 1].leccion;
      var nextSelf = nextLesson.archivo;
      nextBtn.href = state.cfg + "/" + nextSelf + queryFor(idx + 1, nextSelf, cfgFor(nextSelf));
    } else {
      nextBtn.setAttribute("disabled", "true");
    }

    var doneBtn = document.getElementById("markDone");
    if (doneBtn) {
      var file = state.self || current.leccion.archivo;
      var key = lessonKey(state.curso, file);
      function refreshBtn() {
        var prog = getProgress()[state.curso] || { lecciones: {} };
        var lessonProg = prog.lecciones && prog.lecciones[key];
        var estado = lessonProg ? lessonProg.estado : "not_started";
        var isDone = estado === "mastered";
        doneBtn.textContent = isDone ? "Dominada ✓" : "Marcar como completada";
        doneBtn.classList.toggle("completed", isDone);
        doneBtn.classList.remove("btn-not-started", "btn-in-progress", "btn-practiced", "btn-mastered");
        doneBtn.classList.add("btn-" + estado);
        doneBtn.style.backgroundColor = estado === "not_started" ? "#cbd5e1" :
                                        estado === "in_progress" ? "#3b82f6" :
                                        estado === "practiced" ? "#f59e0b" : "#10b981";
      }
      refreshBtn();
      doneBtn.addEventListener("click", function () {
        var data = getProgress();
        var prog = data[state.curso] || { lecciones: {}, evaluaciones: [], proyectos: [] };
        var lessonProg = prog.lecciones[key] || { estado: "not_started" };

        var nuevoEstado;
        if (lessonProg.estado === "not_started") {
          nuevoEstado = "in_progress";
        } else if (lessonProg.estado === "in_progress") {
          nuevoEstado = "practiced";
        } else if (lessonProg.estado === "practiced") {
          nuevoEstado = "mastered";
        } else {
          nuevoEstado = "not_started";
        }

        prog.lecciones[key] = prog.lecciones[key] || {};
        prog.lecciones[key].estado = nuevoEstado;
        prog.lecciones[key].ultimaActualizacion = new Date().toISOString();
        data[state.curso] = prog;
        saveProgress(data);
        refreshBtn();
      });
    }
  }

  function init() {
    var cfgUrl = state.cfg || "";
    var s = document.createElement("script");
    s.src = cfgUrl + "/config.js";
    s.onload = function () {
      if (window.CURSO_CONFIG) render(window.CURSO_CONFIG);
      else hideNav();
    };
    s.onerror = hideNav;
    document.head.appendChild(s);
  }

  if (state.curso && state.cfg) {
    init();
  } else {
    var topbar = document.querySelector(".lesson-topbar");
    var tag = document.querySelector(".lesson-tag");
    if (topbar) topbar.style.display = "none";
    if (tag) tag.textContent = "";
    var msg = document.createElement("div");
    msg.style.cssText = "text-align:center;padding:40px;color:#6b7690;";
    msg.textContent = "Abre este curso desde index.html para ver el progreso y la navegación.";
    var content = document.querySelector(".lesson-content");
    if (content) content.prepend(msg);
  }
})();
