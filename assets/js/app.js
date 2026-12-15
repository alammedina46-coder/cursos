(function () {
  "use strict";

  var STORAGE_KEY = "progreso_cursos_v1";

  var state = {
    courses: [],
    current: null,
    lessonIndex: 0
  };

  var lastSig = "";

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

  function lessonNum(file, moduleIndex) {
    var base = file.split("/").pop().replace(/\.html$/, "");
    var p = base.match(/^p(\d)/);
    if (p) return "P" + p[1];
    var m = base.match(/^(\d+)-(\d+)/);
    if (m) return m[1] + "." + m[2];
    return (moduleIndex + 1) + ".";
  }

  function relativeCfg(fromFile, toDir) {
    var from = fromFile.split("/");
    from.pop();
    var to = toDir.split("/");
    var i = 0;
    while (i < from.length && i < to.length && from[i] === to[i]) i++;
    var ups = from.length - i;
    var downs = to.slice(i);
    return (ups ? new Array(ups + 1).join("../") : "") + downs.join("/");
  }

  function configDir(configPath) {
    var parts = configPath.split("/");
    parts.pop();
    return parts.join("/");
  }

  function courseStats(course) {
    if (!course.config) return { total: 0, done: 0 };
    var lessons = flatLessons(course.config);
    var prog = getProgress()[course.id] || { completadas: [] };
    var done = lessons.filter(function (l) {
      return prog.completadas.indexOf(lessonKey(course.id, l.leccion.archivo)) !== -1;
    }).length;
    return { total: lessons.length, done: done };
  }

  function openCourse(course) {
    state.current = course;
    var prog = getProgress()[course.id] || {};
    var lessons = flatLessons(course.config);
    var idx = 0;
    if (prog.ultima) {
      var found = -1;
      lessons.forEach(function (l, i) {
        if (lessonKey(course.id, l.leccion.archivo) === prog.ultima) found = i;
      });
      if (found !== -1) idx = found;
    }
    state.lessonIndex = idx;
    renderCourseView();
    loadLesson();
  }

  function renderCourseView() {
    var course = state.current;
    document.getElementById("homeView").style.display = "none";
    document.getElementById("courseView").style.display = "flex";

    document.getElementById("courseName").textContent = course.config.curso;

    var cfgDir = configDir(course.rutaConfig);
    var sidebar = document.getElementById("sidebarLessons");
    sidebar.innerHTML = "";
    var lessons = flatLessons(course.config);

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
        num.textContent = lessonNum(les.archivo, mi);
        var dot = document.createElement("span");
        dot.className = "lesson-dot";
        var label = document.createElement("span");
        label.textContent = les.titulo;
        label.style.flex = "1";
        item.appendChild(num);
        item.appendChild(dot);
        item.appendChild(label);
        item.addEventListener("click", function () {
          state.lessonIndex = Number(this.dataset.index);
          loadLesson();
        });
        sidebar.appendChild(item);
      });
    });

    document.getElementById("backToHome").onclick = function () {
      document.getElementById("courseView").style.display = "none";
      document.getElementById("homeView").style.display = "flex";
      renderHome();
    };

    document.getElementById("markDoneBtn").onclick = function () {
      toggleComplete();
    };
  }

  function loadLesson() {
    var course = state.current;
    var lessons = flatLessons(course.config);
    var lesson = lessons[state.lessonIndex].leccion;
    var cfgDir = configDir(course.rutaConfig);
    var lessonPath = cfgDir + "/" + lesson.archivo;
    var relCfg = relativeCfg(lessonPath, cfgDir);

    var frame = document.getElementById("lessonFrame");
    frame.src = lessonPath + "?curso=" + encodeURIComponent(course.id) +
      "&idx=" + state.lessonIndex + "&cfg=" + encodeURIComponent(relCfg);

    document.getElementById("lessonPlaceholder").style.display = "none";
    document.getElementById("toolbarLessonTitle").textContent =
      (state.lessonIndex + 1) + " · " + lesson.titulo;

    var items = document.querySelectorAll("#sidebarLessons .lesson-item");
    items.forEach(function (el) {
      el.classList.toggle("active", Number(el.dataset.index) === state.lessonIndex);
    });

    updateProgressUi();
  }

  function updateProgressUi() {
    var course = state.current;
    var prog = getProgress()[course.id] || { completadas: [] };
    var lessons = flatLessons(course.config);
    var done = lessons.filter(function (l) {
      return prog.completadas.indexOf(lessonKey(course.id, l.leccion.archivo)) !== -1;
    }).length;

    var bar = document.getElementById("sidebarProgressBar");
    if (bar) bar.style.width = (lessons.length ? (done / lessons.length) * 100 : 0) + "%";
    var label = document.getElementById("sidebarProgressLabel");
    if (label) label.textContent = done + " de " + lessons.length + " lecciones completadas";

    document.querySelectorAll("#sidebarLessons .lesson-item").forEach(function (el) {
      var idx = Number(el.dataset.index);
      var l = lessons[idx];
      if (!l) return;
      var isDone = prog.completadas.indexOf(lessonKey(course.id, l.leccion.archivo)) !== -1;
      var dot = el.querySelector(".lesson-dot");
      if (dot) dot.classList.toggle("done", isDone);
    });

    var current = lessons[state.lessonIndex].leccion;
    var isDone = prog.completadas.indexOf(lessonKey(course.id, current.archivo)) !== -1;
    var btn = document.getElementById("markDoneBtn");
    btn.classList.toggle("completed", isDone);
    btn.textContent = isDone ? "Completada" : "Marcar como completada";
  }

  function toggleComplete() {
    var course = state.current;
    var lessons = flatLessons(course.config);
    var lesson = lessons[state.lessonIndex].leccion;
    var key = lessonKey(course.id, lesson.archivo);
    var data = getProgress();
    var prog = data[course.id] || { completadas: [], ultima: key };
    var i = prog.completadas.indexOf(key);
    if (i === -1) {
      prog.completadas.push(key);
    } else {
      prog.completadas.splice(i, 1);
    }
    prog.ultima = key;
    data[course.id] = prog;
    saveProgress(data);
    updateProgressUi();
  }

  function renderHome() {
    var grid = document.getElementById("coursesGrid");
    grid.innerHTML = "";
    var shown = 0;
    state.courses.forEach(function (course) {
      if (!course.config) return;
      shown++;
      var stats = courseStats(course);
      var card = document.createElement("div");
      card.className = "course-card";
      card.innerHTML =
        '<h2>' + course.titulo + '</h2>' +
        '<div class="subtitulo">' + (course.subtitulo || "") + '</div>' +
        '<div class="descripcion">' + (course.descripcion || "") + '</div>' +
        '<div class="progress-bar"><div class="progress-fill" style="width:' +
        (stats.total ? (stats.done / stats.total) * 100 : 0) + '%"></div></div>' +
        '<div class="progress-label">' + stats.done + " / " + stats.total + " lecciones</div>";
      card.addEventListener("click", function () { openCourse(course); });
      grid.appendChild(card);
    });
    if (!shown) {
      grid.innerHTML = '<div class="empty-state">No hay cursos todavía. Agrega uno a courses.js.</div>';
    }
  }

  function init() {
    if (!window.CURSOS || !window.CURSOS.length) {
      document.getElementById("coursesGrid").innerHTML =
        '<div class="empty-state">No se encontró courses.js.</div>';
      return;
    }
    state.courses = window.CURSOS;
    var pending = state.courses.length;
    state.courses.forEach(function (course) {
      var s = document.createElement("script");
      s.src = course.rutaConfig;
      s.onload = function () {
        course.config = window.CURSO_CONFIG;
        if (--pending <= 0) renderHome();
      };
      s.onerror = function () {
        course.config = null;
        if (--pending <= 0) renderHome();
      };
      document.head.appendChild(s);
    });

    lastSig = JSON.stringify(getProgress());
    setInterval(function () {
      var sig = JSON.stringify(getProgress());
      if (sig !== lastSig) {
        lastSig = sig;
        if (state.current) updateProgressUi();
      }
    }, 1200);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
