(function () {
  "use strict";

  window.OK = window.OK || {};

  // Componente App: orquestador principal. Conecta los componentes y gestiona
  // las vistas (home / curso), la carga de configuraciones, filtros, detalle,
  // modo oscuro, favoritos, paginación y certificados.
  window.OK.App = {
    state: {
      courses: [],
      current: null,
      lessonIndex: 0,
      lightMode: false,
      favorites: [],
      page: 1,
      pageSize: 12,
      viewMode: "grid"  // "grid" o "list"
    },
    lastSig: "",

    // Cargar preferencias desde localStorage.
    loadPreferences: function () {
      try {
        var saved = localStorage.getItem("ok_preferences");
        if (saved) {
          var prefs = JSON.parse(saved);
          if (typeof prefs.lightMode === "boolean") this.state.lightMode = prefs.lightMode;
          if (Array.isArray(prefs.favorites)) this.state.favorites = prefs.favorites;
        }
      } catch (e) {
        // Ignorar errores de parseo.
      }
      // Aplicar tema al body.
      if (this.state.lightMode) {
        document.body.classList.add("light-mode");
      } else {
        document.body.classList.remove("light-mode");
      }
    },

    // Guardar preferencias en localStorage.
    savePreferences: function () {
      try {
        localStorage.setItem("ok_preferences", JSON.stringify({
          lightMode: this.state.lightMode,
          favorites: this.state.favorites
        }));
      } catch (e) {
        // Ignorar errores de escritura.
      }
    },

    // Mostrar mensaje de bienvenida solo la primera vez.
    showWelcomeMessage: function () {
      try {
        var shown = localStorage.getItem("ok_welcome_shown");
        if (shown === "1") return;
      } catch (e) {
        // Si falla localStorage, mostrar siempre.
      }
      var el = document.getElementById("welcomeMessage");
      if (el) el.style.display = "block";
    },

    // Cerrar mensaje de bienvenida y marcar como mostrado.
    closeWelcomeMessage: function () {
      var el = document.getElementById("welcomeMessage");
      if (el) el.style.display = "none";
      try {
        localStorage.setItem("ok_welcome_shown", "1");
      } catch (e) { /* ignorar */ }
    },

    // Mostrar toast de certificado cuando se completa un curso.
    showCertificateToast: function (courseTitulo) {
      this.showToast("🏆 ¡Has completado \"" + courseTitulo + "\"! Certificado disponible.", "success");
    },

    // Mostrar toast de despedida al volver a home.
    showGoodbyeToast: function () {
      this.showToast("Hasta luego. Tu progreso está guardado en este navegador.", "info");
    },

    // Alternar modo oscuro/claro.
    toggleTheme: function () {
      this.state.lightMode = !this.state.lightMode;
      if (this.state.lightMode) {
        document.body.classList.add("light-mode");
      } else {
        document.body.classList.remove("light-mode");
      }
      this.savePreferences();
    },

    // Alternar favorito de un curso.
    toggleFavorite: function (courseId) {
      var idx = this.state.favorites.indexOf(courseId);
      if (idx !== -1) {
        this.state.favorites.splice(idx, 1);
      } else {
        this.state.favorites.push(courseId);
      }
      this.savePreferences();
      this.renderHome();
    },

    // Verificar si un curso es favorito.
    isFavorite: function (courseId) {
      return this.state.favorites.indexOf(courseId) !== -1;
    },

    // Mostrar notificación toast.
    showToast: function (mensaje, tipo) {
      tipo = tipo || "info";
      var container = document.getElementById("toastContainer");
      if (!container) {
        container = document.createElement("div");
        container.id = "toastContainer";
        container.className = "toast-container";
        document.body.appendChild(container);
      }
      var toast = document.createElement("div");
      toast.className = "toast " + tipo;
      toast.textContent = mensaje;
      container.appendChild(toast);
      setTimeout(function () {
        toast.style.opacity = "0";
        setTimeout(function () {
          if (toast.parentNode) toast.parentNode.removeChild(toast);
        }, 300);
      }, 3000);
    },

    // Calcular progreso global de todos los cursos.
    getGlobalProgress: function () {
      var totalLecciones = 0;
      var totalCompletadas = 0;
      var self = this;
      this.state.courses.forEach(function (course) {
        if (!course.config) return;
        var lessons = window.OK.CourseData.flatLessons(course.config);
        var prog = window.OK.Storage.get()[course.id] || { lecciones: {} };
        var done = lessons.filter(function (l) {
          var key = window.OK.Storage.lessonKey(course.id, l.leccion.archivo);
          var lessonProg = (prog.lecciones && prog.lecciones[key]) || {};
          return lessonProg.estado === window.OK.MasteryState.MASTERED;
        }).length;
        totalLecciones += lessons.length;
        totalCompletadas += done;
      });
      return { total: totalLecciones, done: totalCompletadas };
    },

    // Renderizar el dashboard de progreso global.
    renderGlobalProgress: function () {
      var prog = this.getGlobalProgress();
      var pct = prog.total ? Math.round((prog.done / prog.total) * 100) : 0;
      var el = document.getElementById("globalProgress");
      if (!el) return;
      el.innerHTML =
        '<span class="progress-label">Progreso general</span>' +
        '<div class="progress-bar"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
        '<span class="progress-value">' + pct + '% (' + prog.done + '/' + prog.total + ' lecciones)</span>';
    },

    // Cambiar página de paginación.
    setPage: function (page) {
      this.state.page = page;
      this.renderHome();
    },

    init: function () {
      if (!window.CURSOS || !window.CURSOS.length) {
        document.getElementById("coursesGrid").innerHTML =
          '<div class="empty-state">No se encontró courses.js.</div>';
        return;
      }

      // Cargar preferencias (tema, favoritos).
      this.loadPreferences();

      // Combinar cursos con HTML (programacion/), cursos L0 y cursos L1-L4 (con HTML generado).
      var l0 = window.CURSOS_L0 || [];
      var l1l4 = window.CURSOS_L1_L4 || [];
      this.state.courses = window.CURSOS.concat(l0).concat(l1l4);
      var self = this;
      var pending = this.state.courses.length;

      this.state.courses.forEach(function (course) {
        var s = document.createElement("script");
        s.src = course.rutaConfig;
        s.onload = function () {
          course.config = window.CURSO_CONFIG;
          if (--pending <= 0) self.renderHome();
        };
        s.onerror = function () {
          course.config = null;
          if (--pending <= 0) self.renderHome();
        };
        document.head.appendChild(s);
      });

      // Toggle de vista (grid/list).
      var btnGrid = document.getElementById("btnViewGrid");
      var btnList = document.getElementById("btnViewList");
      if (btnGrid && btnList) {
        btnGrid.onclick = function () {
          self.state.viewMode = "grid";
          btnGrid.classList.add("active");
          btnList.classList.remove("active");
          self.renderHome();
        };
        btnList.onclick = function () {
          self.state.viewMode = "list";
          btnList.classList.add("active");
          btnGrid.classList.remove("active");
          self.renderHome();
        };
      }

      // Renderizar progreso global.
      self.renderGlobalProgress();

      this.lastSig = JSON.stringify(window.OK.Storage.get());
      var self2 = this;
      setInterval(function () {
        var sig = JSON.stringify(window.OK.Storage.get());
        if (sig !== self2.lastSig) {
          self2.lastSig = sig;
          if (self2.state.current) {
            window.OK.ProgressUI.update(self2.state.current, self2.state.lessonIndex);
          }
          self2.renderGlobalProgress();
        }
      }, 1200);

      document.getElementById("backToHome").onclick = function () {
        self2.goHome();
      };
      document.getElementById("markDoneBtn").onclick = function () {
        self2.toggleComplete();
      };
      document.getElementById("evaluateBtn").onclick = function () {
        if (!self2.state.current || !self2.state.current.config) return;
        var lessons = window.OK.CourseData.flatLessons(self2.state.current.config);
        var lesson = lessons[self2.state.lessonIndex];
        window.OK.EvaluationUI.open(self2.state.current, lesson.leccion, "formative");
      };
      document.getElementById("projectBtn").onclick = function () {
        if (!self2.state.current || !self2.state.current.config) return;
        var lessons = window.OK.CourseData.flatLessons(self2.state.current.config);
        var lesson = lessons[self2.state.lessonIndex];
        window.OK.ProjectUI.open(self2.state.current, lesson.leccion, "Proyecto integrador del curso");
      };
      document.getElementById("reviewBtn").onclick = function () {
        if (!self2.state.current) return;
        window.OK.ReviewUI.open(self2.state.current);
      };

      // Toggle de tema.
      var themeBtn = document.getElementById("themeToggleBtn");
      if (themeBtn) {
        themeBtn.onclick = function () { self2.toggleTheme(); };
        themeBtn.textContent = self2.state.lightMode ? "☀️ Modo claro" : "🌙 Modo oscuro";
      }

      // Calcular conteo de cursos por facultad.
      var facultyCounts = {};
      this.state.courses.forEach(function (c) {
        facultyCounts[c.facultad] = (facultyCounts[c.facultad] || 0) + 1;
      });

      // Renderizar barra de filtros.
      window.OK.CourseFilters.render("courseFilters", function (filtros) {
        self.state.page = 1; // Resetear página al cambiar filtros
        self.renderHome();
      }, facultyCounts);

      // Atajos de teclado.
      document.addEventListener("keydown", function (e) {
        // ESC: cerrar modal de detalle.
        if (e.key === "Escape") {
          var modal = document.getElementById("courseDetailModal");
          if (modal && modal.style.display === "flex") {
            window.OK.CourseDetail.close();
          }
          // ESC: cerrar mensaje de bienvenida.
          var welcome = document.getElementById("welcomeMessage");
          if (welcome && welcome.style.display === "block") {
            window.OK.App.closeWelcomeMessage();
          }
        }
        // Flecha izquierda: lección anterior (en vista de curso).
        if (e.key === "ArrowLeft" && self.state.current && self.state.current.config) {
          e.preventDefault();
          if (self.state.lessonIndex > 0) {
            self.state.lessonIndex--;
            self.loadLesson();
          }
        }
        // Flecha derecha: lección siguiente (en vista de curso).
        if (e.key === "ArrowRight" && self.state.current && self.state.current.config) {
          e.preventDefault();
          var lessons = window.OK.CourseData.flatLessons(self.state.current.config);
          if (self.state.lessonIndex < lessons.length - 1) {
            self.state.lessonIndex++;
            self.loadLesson();
          }
        }
      });

      // Mostrar mensaje de bienvenida (solo primera vez).
      self.showWelcomeMessage();

      // Botón cerrar bienvenida.
      var welcomeClose = document.getElementById("welcomeClose");
      if (welcomeClose) {
        welcomeClose.onclick = function () { self.closeWelcomeMessage(); };
      }

      this.lastSig = JSON.stringify(window.OK.Storage.get());
    },

    renderHome: function () {
      var self = this;
      var filtrados = window.OK.CourseFilters.filter(this.state.courses);

      // Aplicar ordenamiento.
      var sort = this.state.sort || "titulo";
      filtrados.sort(function (a, b) {
        var va = (a[sort] || "").toString().toLowerCase();
        var vb = (b[sort] || "").toString().toLowerCase();
        if (va < vb) return -1;
        if (va > vb) return 1;
        return 0;
      });

      // Aplicar paginación.
      var total = filtrados.length;
      var pageSize = this.state.pageSize;
      var totalPages = Math.ceil(total / pageSize) || 1;
      if (this.state.page > totalPages) this.state.page = totalPages;
      var start = (this.state.page - 1) * pageSize;
      var paginated = filtrados.slice(start, start + pageSize);

      window.OK.CourseGrid.render(paginated, function (course) {
        // Al click en tarjeta: abrir vista de detalle (modal) del curso.
        window.OK.CourseDetail.open(course);
      }, "coursesGrid", {
        page: self.state.page,
        totalPages: totalPages,
        total: total,
        pageSize: pageSize,
        viewMode: self.state.viewMode,
        onPageChange: function (p) { self.setPage(p); },
        isFavorite: function (courseId) { return self.isFavorite(courseId); },
        onFavoriteToggle: function (courseId) { self.toggleFavorite(courseId); }
      });

      // Aplicar clase de vista al grid.
      var gridEl = document.getElementById("coursesGrid");
      if (gridEl) {
        if (self.state.viewMode === "list") {
          gridEl.classList.add("list-view");
        } else {
          gridEl.classList.remove("list-view");
        }
      }

      // Actualizar progreso global.
      self.renderGlobalProgress();

      // Actualizar contador de resultados.
      var countEl = document.getElementById("resultsCount");
      if (countEl) {
        countEl.innerHTML =
          '<strong>' + paginated.length + '</strong> curso' +
          (paginated.length !== 1 ? 's' : '') + ' mostrando de <strong>' +
          total + '</strong> total (página ' + self.state.page + ' de ' + totalPages + ').';
      }

      // Actualizar botón de tema.
      var themeBtn = document.getElementById("themeToggleBtn");
      if (themeBtn) {
        themeBtn.textContent = self.state.lightMode ? "☀️ Modo claro" : "🌙 Modo oscuro";
      }
    },

    openCourse: function (course) {
      this.state.current = course;
      // Cursos sin config (sin lecciones HTML) se muestran como "contenido en desarrollo".
      if (!course.config) {
        document.getElementById("homeView").style.display = "none";
        document.getElementById("courseView").style.display = "flex";
        document.getElementById("courseName").textContent = course.titulo;
        var sidebar = document.getElementById("sidebarLessons");
        sidebar.innerHTML = '<div class="module-title">Estado del curso</div>' +
          '<div class="lesson-item" style="cursor:default; color:var(--text-faint);"><span class="lesson-dot" style="border-color:var(--text-faint);"></span><span class="lesson-num">-</span><span style="font-size:0.9rem;">Contenido de lecciones en desarrollo. Próximamente disponible.</span></div>';
        var main = document.getElementById("lessonPlaceholder");
        if (main) {
          main.innerHTML = '<div class="placeholder"><div style="font-size:1.1rem; margin-bottom:8px;">📚 Contenido en desarrollo</div><div style="font-size:0.9rem; color:var(--text-dim); max-width:400px; text-align:center;">Este curso tiene su ficha académica lista, pero las lecciones interactivas aún no se han publicado. Vuelve pronto para acceder al contenido completo.</div></div>';
        }
        document.getElementById("lessonFrame").style.display = "none";
        return;
      }
      var prog = window.OK.Storage.get()[course.id] || {};
      var lessons = window.OK.CourseData.flatLessons(course.config);
      var idx = 0;
      if (prog.ultima) {
        var found = -1;
        lessons.forEach(function (l, i) {
          if (window.OK.Storage.lessonKey(course.id, l.leccion.archivo) === prog.ultima) found = i;
        });
        if (found !== -1) idx = found;
      }
      this.state.lessonIndex = idx;
      this.showCourseView();
      this.renderCourseView();
      this.loadLesson();
    },

    showCourseView: function () {
      document.getElementById("homeView").style.display = "none";
      document.getElementById("courseView").style.display = "flex";
    },

    goHome: function () {
      document.getElementById("courseView").style.display = "none";
      document.getElementById("homeView").style.display = "flex";
      this.renderHome();
      this.showGoodbyeToast();
    },

    renderCourseView: function () {
      var course = this.state.current;
      document.getElementById("courseName").textContent = course.config.curso;

      var self = this;
      window.OK.LessonSidebar.render(course, function (index) {
        self.state.lessonIndex = index;
        self.loadLesson();
      }, "sidebarLessons");

      window.OK.LessonSidebar.updateDots(course, "sidebarLessons");
      window.OK.ProgressUI.renderMasteryCard(course);
    },

    loadLesson: function () {
      var course = this.state.current;
      var cfgDir = window.OK.CourseData.configDir(course.rutaConfig);
      var lessons = window.OK.CourseData.flatLessons(course.config);
      var lessonPath = cfgDir + "/" + lessons[this.state.lessonIndex].leccion.archivo;
      var relCfg = window.OK.CourseData.relativeCfg(lessonPath, cfgDir);

      window.OK.LessonPlayer.load(course, this.state.lessonIndex,
        "lessonFrame", "lessonPlaceholder", "toolbarLessonTitle",
        function () {
          window.OK.ProgressUI.update(course, this.state.lessonIndex);
        }.bind(this)
      );

      window.OK.LessonSidebar.setActive(this.state.lessonIndex, "sidebarLessons");
    },

    // Navegar a una lección específica desde el sidebar de dominios.
    setLessonIndex: function (index) {
      this.state.lessonIndex = index;
      this.loadLesson();
    },

    toggleComplete: function () {
      var course = this.state.current;
      var self = this;
      var leccionActual = window.OK.CourseData.flatLessons(course.config)[this.state.lessonIndex].leccion;
      var key = window.OK.Storage.lessonKey(course.id, leccionActual.archivo);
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
        // Ya está dominado, volver a no iniciado
        nuevoEstado = window.OK.MasteryState.NOT_STARTED;
      }

      prog.lecciones[key] = prog.lecciones[key] || {};
      prog.lecciones[key].estado = nuevoEstado;
      prog.lecciones[key].ultimaActualizacion = new Date().toISOString();
      prog.ultima = key;
      data[course.id] = prog;
      window.OK.Storage.save(data);

      window.OK.ProgressUI.update(course, self.state.lessonIndex);
      window.OK.ProgressUI.renderMasteryCard(course);

      // Si todas las lecciones están dominadas, mostrar toast de certificado.
      if (window.OK.CourseData.isCourseMastered(course)) {
        self.showCertificateToast(course.titulo);
      }
    },

    // Registrar una evaluación para una lección específica.
    recordEvaluation: function (type, score, total, maxScore, answeredCorrectly, totalQuestions) {
      var course = this.state.current;
      var leccionActual = window.OK.CourseData.flatLessons(course.config)[this.state.lessonIndex].leccion;
      var nuevoEstado = window.OK.Storage.recordEvaluationAttempt(
        course.id, leccionActual.archivo, type, score, total, maxScore, answeredCorrectly, totalQuestions
      );
      window.OK.ProgressUI.update(course, this.state.lessonIndex);
      window.OK.ProgressUI.renderMasteryCard(course);

      var msg = "Evaluación " + type + " registrada: " + Math.round((score / maxScore) * 100) + "%";
      if (nuevoEstado === window.OK.MasteryState.MASTERED) {
        msg += " — ¡Lección dominada!";
        this.showToast(msg, "success");
        if (window.OK.CourseData.isCourseMastered(course)) {
          this.showCertificateToast(course.titulo);
        }
      } else {
        this.showToast(msg, "info");
      }
    },

    // Registrar un proyecto integrador completado.
    recordProject: function (projectId, title, score, maxScore, rubric) {
      var course = this.state.current;
      window.OK.Storage.recordProject(course.id, projectId, title, score, maxScore, rubric);
      window.OK.ProgressUI.renderMasteryCard(course);
      var msg = "Proyecto \"" + title + "\" registrado: " + Math.round((score / maxScore) * 100) + "%";
      this.showToast(msg, "success");
    },

    // Mostrar recomendaciones de repaso para el curso actual.
    showReviewRecommendations: function () {
      var course = this.state.current;
      var recommendations = window.OK.CourseData.getReviewRecommendations(course, 10);
      if (recommendations.length === 0) {
        this.showToast("No hay recomendaciones de repaso. ¡Todo al día!", "success");
        return;
      }
      var lista = recommendations.map(function (r) {
        return "• " + r.leccion.split("::")[1] + " — " + r.razon + " (puntuación: " + Math.round(r.puntuacion * 100) + "%)";
      }).join("\\n");
      this.showToast("Recomendaciones de repaso:\\n" + lista, "info");
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    window.OK.App.init();
  });
})();