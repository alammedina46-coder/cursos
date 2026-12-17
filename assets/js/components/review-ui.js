// ============================================================================
// Open Knowledge - Review UI: Interfaz para recomendaciones de repaso
// ============================================================================

(function () {
  "use strict";

  window.OK = window.OK || {};

  window.OK.ReviewUI = {

    // Abre el modal de recomendaciones de repaso para un curso.
    open: function (course) {
      var recommendations = window.OK.Storage.getReviewRecommendations(course.id, 20);

      var modal = document.getElementById("reviewModal");
      if (!modal) {
        modal = document.createElement("div");
        modal.id = "reviewModal";
        modal.className = "modal";
        modal.innerHTML =
          '<div class="modal-backdrop" id="reviewModalBackdrop"></div>' +
          '<div class="modal-content" id="reviewModalContent"></div>';
        document.body.appendChild(modal);
        document.getElementById("reviewModalBackdrop").addEventListener("click", this.close.bind(this));
        document.getElementById("reviewModalContent").addEventListener("click", function (e) {
          e.stopPropagation();
        });
      }

      if (!recommendations || recommendations.length === 0) {
        var html =
          '<button class="modal-close" id="reviewModalCloseBtn">&times;</button>' +
          '<div class="modal-body">' +
          '  <div class="modal-header" style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:10px;">' +
          '    <div>' +
          '      <h2 style="margin:0 0 6px 0; font-size:1.5rem;">🔄 Repaso recomendado</h2>' +
          '      <div class="modal-meta" style="font-size:0.85rem; color:var(--text-dim); margin-bottom:6px;">' +
          course.titulo +
          '      </div>' +
          '    </div>' +
          '  </div>' +
          '  <div class="review-empty" style="text-align:center; padding:40px; color:var(--text-dim);">' +
          '    <p style="font-size:1.1rem; margin-bottom:16px;">¡No hay lecciones que necesiten repaso!</p>' +
          '    <p style="font-size:0.9rem;">Todas tus lecciones están al día o no has iniciado ninguna aún.</p>' +
          '  </div>' +
          '  <div style="margin-bottom:14px;">' +
          '    <button class="btn-close" id="reviewModalCloseBtn2">Cerrar</button>' +
          '  </div>' +
          '</div>';
        document.getElementById("reviewModalContent").innerHTML = html;
        modal.style.display = "flex";
        document.getElementById("reviewModalCloseBtn").onclick = this.close.bind(this);
        document.getElementById("reviewModalCloseBtn2").onclick = this.close.bind(this);
        return;
      }

      // Ordenar por prioridad descendente
      recommendations.sort(function (a, b) { return b.prioridad - a.prioridad; });

      var prioridadTexto = function (p) {
        var map = { 1: "Alta", 2: "Media-alta", 3: "Media", 4: "Baja" };
        return map[p] || "Baja";
      };

      var prioridadColor = function (p) {
        var map = { 1: "#ef4444", 2: "#f59e0b", 3: "#eab308", 4: "#16a34a" };
        return map[p] || "#6b7690";
      };

      var filas = recommendations.map(function (r, i) {
        return '<tr>' +
          '<td style="font-size:0.8rem; padding:6px; border-bottom:1px solid var(--border);">' + (i + 1) + '</td>' +
          '<td style="font-size:0.85rem; padding:6px; border-bottom:1px solid var(--border);">' + r.titulo + '</td>' +
          '<td style="font-size:0.8rem; padding:6px; border-bottom:1px solid var(--border);">' + r.modulo + '</td>' +
          '<td style="font-size:0.75rem; padding:6px; border-bottom:1px solid var(--border); text-align:center;"><span style="display:inline-block; padding:2px 6px; border-radius:99px; background:' + prioridadColor(r.prioridad) + '15; color:' + prioridadColor(r.prioridad) + '; border:1px solid ' + prioridadColor(r.prioridad) + ';">' + prioridadTexto(r.prioridad) + '</span></td>' +
          '<td style="font-size:0.8rem; padding:6px; border-bottom:1px solid var(--border); color:var(--text-faint);">' + r.razon + '</td>' +
          '<td style="font-size:0.75rem; padding:6px; border-bottom:1px solid var(--border); text-align:center;">' + r.score + '%</td>' +
          '</tr>';
      }).join("");

      var html =
        '<button class="modal-close" id="reviewModalCloseBtn">&times;</button>' +
        '<div class="modal-body">' +
        '  <div class="modal-header" style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:10px;">' +
        '    <div>' +
        '      <h2 style="margin:0 0 6px 0; font-size:1.5rem;">🔄 Repaso recomendado</h2>' +
        '      <div class="modal-meta" style="font-size:0.85rem; color:var(--text-dim); margin-bottom:6px;">' +
          recommendations.length + ' lección(es) con sugerencia de repaso · ' + course.titulo +
          '      </div>' +
        '    </div>' +
        '  </div>' +
        '  <div style="font-size:0.85rem; color:var(--text-dim); margin-bottom:12px; line-height:1.6;">' +
        '    Las lecciones se ordenan por prioridad de repaso. Haz clic en una lección para abrirla y continuar tu estudio.' +
        '  </div>' +
        '  <table style="width:100%; border-collapse:collapse; font-size:0.85rem; margin-bottom:20px;">' +
        '<thead>' +
        '<tr style="background:var(--bg-code);">' +
        '<th style="text-align:left; padding:8px; font-size:0.8rem; color:var(--text-faint); border-bottom:2px solid var(--border);">#</th>' +
        '<th style="text-align:left; padding:8px; font-size:0.8rem; color:var(--text-faint); border-bottom:2px solid var(--border);">Lección</th>' +
        '<th style="text-align:left; padding:8px; font-size:0.8rem; color:var(--text-faint); border-bottom:2px solid var(--border);">Módulo</th>' +
        '<th style="text-align:center; padding:8px; font-size:0.8rem; color:var(--text-faint); border-bottom:2px solid var(--border);">Prioridad</th>' +
        '<th style="text-align:left; padding:8px; font-size:0.8rem; color:var(--text-faint); border-bottom:2px solid var(--border);">Razón</th>' +
        '<th style="text-align:center; padding:8px; font-size:0.8rem; color:var(--text-faint); border-bottom:2px solid var(--border);">Puntuación</th>' +
        '</tr>' +
        '</thead>' +
        '<tbody>' + filas + '</tbody>' +
        '</table>' +
        '  <div style="margin-bottom:14px;">' +
        '    <button class="btn-action btn-open-lesson" id="btnOpenFirstReview" style="background:#10b981; color:#ffffff; border:none;">Abrir primera lección de repaso</button>' +
        '    <button class="btn-close" id="reviewModalCloseBtn2">Cerrar</button>' +
        '  </div>' +
        '</div>';

      document.getElementById("reviewModalContent").innerHTML = html;
      modal.style.display = "flex";

      document.getElementById("reviewModalCloseBtn").onclick = this.close.bind(this);
      document.getElementById("reviewModalCloseBtn2").onclick = this.close.bind(this);

      var btnOpenFirst = document.getElementById("btnOpenFirstReview");
      if (btnOpenFirst && recommendations.length > 0) {
        btnOpenFirst.onclick = function () {
          var primera = recommendations[0];
          this.close();
          var app = window.OK.App;
          if (app) {
            app.openCourse(course);
            // Navegar a la lección recomendada después de un breve delay para que se cargue la vista
            setTimeout(function () {
              // Buscar el índice de la lección en el curso
              var lessons = window.OK.CourseData.flatLessons(course.config);
              var idx = lessons.findIndex(function (l) { return l.leccion.archivo === primera.archivo; });
              if (idx !== -1) {
                app.setLessonIndex(idx);
                app.loadLesson();
              }
            }, 300);
          }
        }.bind(this);
      }

      // ESC para cerrar.
      this._escHandler = function (e) { if (e.key === "Escape") self.close(); };
      document.addEventListener("keydown", this._escHandler);
    },

    close: function () {
      var modal = document.getElementById("reviewModal");
      if (modal) modal.style.display = "none";
      if (this._escHandler) {
        document.removeEventListener("keydown", this._escHandler);
        this._escHandler = null;
      }
    }
  };

})();
