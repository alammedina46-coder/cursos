(function () {
  "use strict";

  window.OK = window.OK || {};

  // Componente CourseDetail: vista de detalle (modal) de un curso con info completa
  // e integración con el workflow de publicación (estados + checklist de 13 ítems).
  window.OK.CourseDetail = {

    // Nombres de facultad legibles.
    facultadNombre: function (codigo) {
      var map = {
        SWE: "Ingeniería de Software",
        DAT: "Ciencia de Datos",
        SEC: "Ciberseguridad",
        MAT: "Matemáticas",
        CSC: "Computación",
        IAI: "Inteligencia Artificial",
        PHY: "Física",
        CHM: "Química",
        BIO: "Biología",
        HLT: "Ciencias de la Salud",
        BUS: "Negocios",
        DES: "Diseño",
        LNG: "Idiomas",
        HSS: "Ciencias Sociales",
        HUM: "Humanidades",
        LRN: "Aprendizaje",
        ENG: "Ingeniería"
      };
      return map[codigo] || codigo;
    },

    // Nivel legible.
    nivelNombre: function (codigo) {
      var map = {
        L0: "Fundamentos",
        L1: "Básico",
        L2: "Intermedio",
        L3: "Avanzado",
        L4: "Investigación"
      };
      return map[codigo] || codigo;
    },

    // Estado de publicación legible con color.
    estadoHtml: function (status) {
      var map = {
        draft: { texto: "Borrador", color: "#6b7690" },
        review: { texto: "En revisión", color: "#f59e0b" },
        published: { texto: "Publicado", color: "#16a34a" },
        archived: { texto: "Archivado", color: "#9ca3af" }
      };
      var m = map[status] || { texto: status, color: "#6b7690" };
      return '<span style="display:inline-block; padding:2px 8px; border-radius:99px; background:' +
        m.color + '15; border:1px solid ' + m.color + '; color:' + m.color + '; font-size:0.78rem; font-weight:600;">' +
        m.texto + '</span>';
    },

    // Abre el modal de detalle de un curso.
    open: function (course) {
      var stats = window.OK.CourseData.courseStats(course);
      var pub = window.OK.Publication;
      var evalResult = pub.evaluate(course);

      var modal = document.getElementById("courseDetailModal");
      if (!modal) {
        modal = document.createElement("div");
        modal.id = "courseDetailModal";
        modal.className = "modal";
        modal.innerHTML =
          '<div class="modal-backdrop" id="modalBackdrop"></div>' +
          '<div class="modal-content" id="modalContent"></div>';
        document.body.appendChild(modal);
        document.getElementById("modalBackdrop").addEventListener("click", this.close.bind(this));
        document.getElementById("modalContent").addEventListener("click", function (e) {
          e.stopPropagation();
        });
      }

      var progresoTexto = stats.total
        ? stats.mastered + " dominadas · " + stats.practiced + " practicadas · " + stats.inProgress + " en curso · " + stats.notStarted + " no iniciadas"
        : "Sin lecciones cargadas (contenido en desarrollo)";

      // Info de dominio del curso.
      var masteryHtml = "";
      if (stats.total) {
        var pct = window.OK.CourseData.masteryPercentage(course);
        var isMastered = window.OK.CourseData.isCourseMastered(course);
        masteryHtml =
          '  <div style="margin-bottom:14px; padding:14px; background:var(--bg-code); border:1px solid var(--border); border-radius:var(--radius-sm);">' +
          '    <div style="font-size:0.8rem; color:var(--text-faint); text-transform:uppercase; letter-spacing:1px; margin-bottom:8px;">Estado de dominio del curso</div>' +
          '    <div style="font-size:1.2rem; font-weight:700; color:var(--text); margin-bottom:4px;">' + pct + '% dominio</div>' +
          '    <div style="font-size:0.8rem; color:var(--text-dim);">' +
          stats.mastered + ' de ' + stats.total + ' lecciones dominadas' +
          (isMastered ? ' <span style="color:#16a34a; font-weight:600;">✓ Curso dominado</span>' : '') +
          '    </div>' +
          '  </div>';
      }

      // Ítems faltantes del checklist.
      var faltantesHtml = evalResult.items
        .filter(function (i) { return !i.cumplido; })
        .map(function (i) { return '<li style="color:#9aa5bd; font-size:0.85rem; margin:4px 0;">' + i.texto + '</li>'; })
        .join("") || '<li style="color:#16a34a; font-size:0.85rem; margin:4px 0;">Ninguno. Checklist completo.</li>';

      // Ficha académica completa cuando no hay config HTML (cursos L0 sin lecciones).
      // O resumen de módulos/lecciones cuando sí hay config.
      var fichaHtml = "";
      if (!course.config) {
        fichaHtml =
          '  <div style="margin-bottom:16px; padding:14px; background:var(--bg-code); border:1px solid var(--border); border-radius:var(--radius-sm);">' +
          '    <div style="font-size:0.8rem; color:var(--text-faint); text-transform:uppercase; letter-spacing:1px; margin-bottom:8px;">Estado del curso</div>' +
          '    <div style="font-size:0.85rem; color:var(--text-dim); line-height:1.6; margin-bottom:8px;"><strong>Descripción:</strong> ' + (course.descripcion || "Sin descripción.") + '</div>' +
          '    <div style="font-size:0.85rem; color:var(--text-dim); margin-bottom:4px;"><strong>Nivel:</strong> ' + this.nivelNombre(course.nivel) + ' · <strong>ID:</strong> ' + (course.cursoId || course.id) + ' · <strong>Facultad:</strong> ' + this.facultadNombre(course.facultad) + '</div>' +
          '    <div style="font-size:0.85rem; color:var(--text-dim);"><strong>Este curso se está preparando.</strong> Su ficha académica está lista, pero las lecciones interactivas aún no se han publicado. Vuelve pronto para acceder al contenido completo.</div>' +
          '  </div>';
      } else {
        var stats = window.OK.CourseData.courseStats(course);
        var flat = window.OK.CourseData.flatLessons(course.config);
        var modulosHtml = course.config.modulos.map(function (mod, mi) {
          var lesHtml = mod.lecciones.map(function (les, li) {
            var key = window.OK.Storage.lessonKey(course.id, les.archivo);
            var prog = window.OK.Storage.getLessonMastery(course.id, key);
            var masteryState = prog ? prog.state : "not_started";
            var dotColorMap = {
              "not_started": "var(--border)",
              "in_progress": "var(--mastery-in-progress)",
              "practiced": "var(--mastery-practiced)",
              "mastered": "var(--mastery-mastered)"
            };
            var dotColor = dotColorMap[masteryState] || "var(--border)";
            var dotTitle = {
              "not_started": "No iniciada",
              "in_progress": "En curso",
              "practiced": "Practicada",
              "mastered": "Dominada"
            }[masteryState] || "No iniciada";
            return '<li style="font-size:0.8rem; margin:3px 0; color:var(--text-dim);"><span class="lesson-dot" style="display:inline-block;width:6px;height:6px;border-radius:50%;background:' + dotColor + ';margin-right:6px;" title="' + dotTitle + '"></span>' + les.titulo + '</li>';
          }).join("");
          return '<div style="margin-bottom:8px;"><div style="font-size:0.85rem; font-weight:600; color:var(--text); margin-bottom:4px;">' + mod.titulo + ' (' + mod.lecciones.length + ' lecciones)</div><ul style="list-style:none;padding:0;margin:0;margin-left:14px;font-size:0.78rem;color:var(--text-faint);">' + lesHtml + '</ul></div>';
        }).join("");
        fichaHtml =
          '  <div style="margin-bottom:16px; padding:14px; background:var(--bg-code); border:1px solid var(--border); border-radius:var(--radius-sm);">' +
          '    <div style="font-size:0.8rem; color:var(--text-faint); text-transform:uppercase; letter-spacing:1px; margin-bottom:8px;">Contenido del curso (' + flat.length + ' lecciones, ' + stats.mastered + ' dominadas)</div>' +
          '    <div style="font-size:0.85rem; color:var(--text-dim); margin-bottom:8px;"><strong>Nivel:</strong> ' + this.nivelNombre(course.nivel) + ' · <strong>ID:</strong> ' + (course.cursoId || course.id) + ' · <strong>Facultad:</strong> ' + this.facultadNombre(course.facultad) + '</div>' +
          '    <div style="max-height:300px; overflow-y:auto;">' + modulosHtml + '</div>' +
          '  </div>';
      }

      // Botones de transición según estado actual.
      var transiciones = [];
      var self = this;
      if (pub.canTransition(course.status, "review")) {
        transiciones.push('<button class="btn-action btn-review" id="btnReview" style="background:' + pub.color("review") + '20; color:' + pub.color("review") + '; border:1px solid ' + pub.color("review") + ';">Enviar a revisión</button>');
      }
      if (pub.canTransition(course.status, "published")) {
        transiciones.push('<button class="btn-action btn-publish" id="btnPublish" style="background:' + pub.color("published") + '20; color:' + pub.color("published") + '; border:1px solid ' + pub.color("published") + ';">Publicar</button>');
      }
      if (pub.canTransition(course.status, "draft")) {
        transiciones.push('<button class="btn-action btn-draft" id="btnDraft" style="background:' + pub.color("draft") + '20; color:' + pub.color("draft") + '; border:1px solid ' + pub.color("draft") + ';">Volver a borrador</button>');
      }
      if (pub.canTransition(course.status, "archived")) {
        transiciones.push('<button class="btn-action btn-archive" id="btnArchive" style="background:' + pub.color("archived") + '20; color:' + pub.color("archived") + '; border:1px solid ' + pub.color("archived") + ';">Archivar</button>');
      }

      var html =
        '<button class="modal-close" id="modalCloseBtn">&times;</button>' +
        '<div class="modal-body">' +
        '  <div class="modal-header" style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:10px;">' +
        '    <div>' +
        '      <h2 style="margin:0 0 6px 0; font-size:1.5rem;">' + course.titulo + '</h2>' +
        '      <div class="modal-meta" style="font-size:0.85rem; color:var(--text-dim); margin-bottom:6px;">' +
        '        <span style="display:inline-block; padding:2px 8px; border-radius:99px; background:var(--bg-code); border:1px solid var(--border); margin-right:8px;">' +
        this.facultadNombre(course.facultad) + '</span>' +
        '        <span style="display:inline-block; padding:2px 8px; border-radius:99px; background:var(--bg-code); border:1px solid var(--border); margin-right:8px;">' +
        this.nivelNombre(course.nivel) + '</span>' +
        '        <span style="display:inline-block; padding:2px 8px; border-radius:99px; background:var(--bg-code); border:1px solid var(--border); margin-right:8px;">ID: ' + (course.cursoId || course.id) + '</span>' +
        '        <span style="display:inline-block; padding:2px 8px; border-radius:99px; background:var(--bg-code); border:1px solid var(--border); margin-right:8px;">' + this.estadoHtml(course.status) + '</span>' +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        '  <div class="modal-desc" style="font-size:0.95rem; color:var(--text-dim); margin-bottom:16px; line-height:1.6;">' +
        course.descripcion + '</div>' +
        '  <div class="modal-stats" style="font-size:0.85rem; color:var(--text-faint); margin-bottom:16px; border-bottom:1px solid var(--border); padding-bottom:10px;">' +
        progresoTexto + ' · Checklist de publicación: ' + evalResult.cumplidos + '/' + evalResult.total + ' (' + evalResult.porcentaje + '%)' +
        '  </div>' +
        masteryHtml +
        fichaHtml +
        '  <div style="margin-bottom:14px;">' +
        '    <div style="font-size:0.8rem; color:var(--text-faint); text-transform:uppercase; letter-spacing:1px; margin-bottom:6px;">Checklist de publicación (13 ítems)</div>' +
        '    <ul style="list-style:none; padding:0; margin:0; max-height:200px; overflow-y:auto; font-size:0.85rem; color:var(--text-dim);">' +
        faltantesHtml +
        '    </ul>' +
        '  </div>' +
        (transiciones.length ? (
          '  <div class="modal-actions" style="display:flex; gap:10px; flex-wrap:wrap;">' +
          transiciones.join("") +
          '    <button class="btn-enter" id="modalEnterBtn" style="flex:none;">Entrar al curso</button>' +
          '    <button class="btn-close" id="modalCloseBtn2">Cerrar</button>' +
          '  </div>'
        ) : (
          '  <div class="modal-actions" style="display:flex; gap:10px; flex-wrap:wrap;">' +
          '    <button class="btn-enter" id="modalEnterBtn" style="flex:none;">Entrar al curso</button>' +
          '    <button class="btn-close" id="modalCloseBtn2">Cerrar</button>' +
          '  </div>'
        )) +
        '</div>';

      document.getElementById("modalContent").innerHTML = html;
      modal.style.display = "flex";

      document.getElementById("modalCloseBtn").onclick = this.close.bind(this);
      document.getElementById("modalCloseBtn2").onclick = this.close.bind(this);
      document.getElementById("modalEnterBtn").onclick = function () {
        this.close();
        var app = window.OK.App;
        if (app) app.openCourse(course);
      }.bind(this);

      // Si no hay config, deshabilitar "Entrar al curso" y mostrar aviso.
      if (!course.config) {
        var enterBtn = document.getElementById("modalEnterBtn");
        if (enterBtn) {
          enterBtn.disabled = true;
          enterBtn.style.opacity = "0.5";
          enterBtn.style.cursor = "default";
          enterBtn.title = "Contenido en desarrollo";
        }
      }

      // Botones de transición de publicación.
      var btnReview = document.getElementById("btnReview");
      if (btnReview) btnReview.onclick = function () {
        var res = pub.changeStatus(course, "review");
        if (res.ok) {
          alert("Curso enviado a revisión: " + res.reason);
          this.open(course); // re-render con nuevo estado
        } else {
          alert(res.reason);
        }
      }.bind(this);

      var btnPublish = document.getElementById("btnPublish");
      if (btnPublish) btnPublish.onclick = function () {
        var revisor = prompt("Nombre del responsable de revisión:");
        if (revisor === null) return;
        if (revisor.trim() === "") { alert("Debe indicar un responsable."); return; }
        course.reviewer = revisor.trim();
        var res = pub.changeStatus(course, "published", course.reviewer);
        if (res.ok) {
          alert("Curso publicado: " + res.reason);
          this.open(course);
        } else {
          alert(res.reason);
        }
      }.bind(this);

      var btnDraft = document.getElementById("btnDraft");
      if (btnDraft) btnDraft.onclick = function () {
        var res = pub.changeStatus(course, "draft");
        if (res.ok) {
          alert("Curso vuelto a borrador: " + res.reason);
          this.open(course);
        } else {
          alert(res.reason);
        }
      }.bind(this);

      var btnArchive = document.getElementById("btnArchive");
      if (btnArchive) btnArchive.onclick = function () {
        var res = pub.changeStatus(course, "archived");
        if (res.ok) {
          alert("Curso archivado: " + res.reason);
          this.close();
        } else {
          alert(res.reason);
        }
      }.bind(this);

      // ESC para cerrar.
      this._escHandler = function (e) { if (e.key === "Escape") self.close(); };
      document.addEventListener("keydown", this._escHandler);
    },

    close: function () {
      var modal = document.getElementById("courseDetailModal");
      if (modal) modal.style.display = "none";
      if (this._escHandler) {
        document.removeEventListener("keydown", this._escHandler);
        this._escHandler = null;
      }
    }
  };

})();
