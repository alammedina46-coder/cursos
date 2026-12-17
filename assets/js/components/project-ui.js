// ============================================================================
// Open Knowledge - Proyecto UI: Interfaz para proyectos integradores con rúbrica
// ============================================================================

(function () {
  "use strict";

  window.OK = window.OK || {};

  window.OK.ProjectUI = {

    // Abre el modal de proyecto integrador para una lección específica.
    open: function (course, lesson, proyectoTitulo) {
      var modal = document.getElementById("projectModal");
      if (!modal) {
        modal = document.createElement("div");
        modal.id = "projectModal";
        modal.className = "modal";
        modal.innerHTML =
          '<div class="modal-backdrop" id="projectModalBackdrop"></div>' +
          '<div class="modal-content" id="projectModalContent"></div>';
        document.body.appendChild(modal);
        document.getElementById("projectModalBackdrop").addEventListener("click", this.close.bind(this));
        document.getElementById("projectModalContent").addEventListener("click", function (e) {
          e.stopPropagation();
        });
      }

      var rubrica = this.generarRubrica(proyectoTitulo);

      var html =
        '<button class="modal-close" id="projectModalCloseBtn">&times;</button>' +
        '<div class="modal-body">' +
        '  <div class="modal-header" style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:10px;">' +
        '    <div>' +
        '      <h2 style="margin:0 0 6px 0; font-size:1.5rem;">📋 Proyecto Integrador</h2>' +
        '      <div class="modal-meta" style="font-size:0.85rem; color:var(--text-dim); margin-bottom:6px;">' +
        '        <span style="display:inline-block; padding:2px 8px; border-radius:99px; background:var(--bg-code); border:1px solid var(--border); margin-right:8px;">' +
        course.titulo + '</span>' +
        '        <span style="display:inline-block; padding:2px 8px; border-radius:99px; background:var(--bg-code); border:1px solid var(--border); margin-right:8px;">' +
        (proyectoTitulo || "Proyecto del curso") + '</span>' +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        '  <div class="project-description" style="font-size:0.95rem; color:var(--text-dim); margin-bottom:16px; line-height:1.6;">' +
        '    <p><strong>Descripción:</strong> Desarrolla el proyecto integrador aplicando los conocimientos adquiridos en este curso. Este proyecto es necesario para alcanzar el estado de <em>Dominado</em> en la lección.</p>' +
        '  </div>' +
        '  <div class="project-rubrica" style="margin-bottom:20px;">' +
        '    <div style="font-size:0.8rem; color:var(--text-faint); text-transform:uppercase; letter-spacing:1px; margin-bottom:8px;">Rúbrica de evaluación</div>' +
        rubrica +
        '  </div>' +
        '  <div class="project-inputs" style="margin-bottom:20px;">' +
        '    <div style="font-size:0.8rem; color:var(--text-faint); text-transform:uppercase; letter-spacing:1px; margin-bottom:8px;">Entrega del proyecto</div>' +
        '    <div style="margin-bottom:10px;">' +
        '      <label style="display:block; font-size:0.85rem; color:var(--text); margin-bottom:4px;">Título del proyecto:</label>' +
        '      <input type="text" id="projectTitleInput" placeholder="Ej: Mi proyecto integrador" style="width:100%; padding:8px; border:1px solid var(--border); border-radius:var(--radius-sm); font-size:0.9rem;">' +
        '    </div>' +
        '    <div style="margin-bottom:10px;">' +
        '      <label style="display:block; font-size:0.85rem; color:var(--text); margin-bottom:4px;">Descripción / evidencias:</label>' +
        '      <textarea id="projectDescInput" rows="4" placeholder="Describe qué desarrollaste, qué aprendiste y qué desafíos superaste" style="width:100%; padding:8px; border:1px solid var(--border); border-radius:var(--radius-sm); font-size:0.9rem;"></textarea>' +
        '    </div>' +
        '    <div style="margin-bottom:10px;">' +
        '      <label style="display:block; font-size:0.85rem; color:var(--text); margin-bottom:4px;">Puntuación autoevaluada (0-100):</label>' +
        '      <input type="number" id="projectScoreInput" min="0" max="100" value="0" style="width:120px; padding:8px; border:1px solid var(--border); border-radius:var(--radius-sm); font-size:0.9rem;">' +
        '    </div>' +
        '  </div>' +
        '  <div style="margin-bottom:14px;">' +
        '    <button class="btn-action btn-save-project" id="btnSaveProject" style="background:#10b981; color:#ffffff; border:none;">Guardar proyecto</button>' +
        '    <button class="btn-close" id="projectModalCloseBtn2">Cerrar</button>' +
        '  </div>' +
        '</div>';

      document.getElementById("projectModalContent").innerHTML = html;
      modal.style.display = "flex";

      document.getElementById("projectModalCloseBtn").onclick = this.close.bind(this);
      document.getElementById("projectModalCloseBtn2").onclick = this.close.bind(this);

      document.getElementById("btnSaveProject").onclick = function () {
        var title = document.getElementById("projectTitleInput").value.trim();
        var desc = document.getElementById("projectDescInput").value.trim();
        var score = parseInt(document.getElementById("projectScoreInput").value, 10) || 0;

        if (!title) {
          alert("Debe indicar un título para el proyecto.");
          return;
        }
        if (!desc) {
          alert("Debe describir el proyecto y sus evidencias.");
          return;
        }
        if (score < 0 || score > 100) {
          alert("La puntuación debe estar entre 0 y 100.");
          return;
        }

        var res = window.OK.Storage.recordProject(course.id, lesson.archivo, title, desc, score);
        if (res.ok) {
          alert("Proyecto guardado: " + res.reason);
          this.close();
          // Re-renderizar el modal del curso para mostrar el proyecto registrado
          var app = window.OK.App;
          if (app && app.renderCourseView) {
            app.renderCourseView(course);
          }
        } else {
          alert("Error: " + res.reason);
        }
      }.bind(this);

      // ESC para cerrar.
      this._escHandler = function (e) { if (e.key === "Escape") self.close(); };
      document.addEventListener("keydown", this._escHandler);
    },

    close: function () {
      var modal = document.getElementById("projectModal");
      if (modal) modal.style.display = "none";
      if (this._escHandler) {
        document.removeEventListener("keydown", this._escHandler);
        this._escHandler = null;
      }
    },

    // Genera una rúbrica HTML según el tipo de proyecto.
    generarRubrica: function (proyectoTitulo) {
      var criterios = [
        { nombre: "Comprensión del problema", descripcion: "Identifica claramente el problema a resolver y su relevancia.", peso: 25 },
        { nombre: "Diseño y planificación", descripcion: "Presenta un plan de trabajo estructurado y realista.", peso: 25 },
        { nombre: "Implementación técnica", descripcion: "Aplica correctamente los conceptos y herramientas del curso.", peso: 30 },
        { nombre: "Resultados y conclusiones", descripcion: "Presenta resultados concretos y reflexiona sobre el aprendizaje.", peso: 20 }
      ];

      var filas = criterios.map(function (c, i) {
        return '<tr>' +
          '<td style="font-size:0.85rem; padding:6px; border-bottom:1px solid var(--border);"><strong>' + (i + 1) + '. ' + c.nombre + '</strong></td>' +
          '<td style="font-size:0.8rem; color:var(--text-faint); padding:6px; border-bottom:1px solid var(--border);">' + c.descripcion + '</td>' +
          '<td style="font-size:0.8rem; padding:6px; border-bottom:1px solid var(--border); text-align:center;">' + c.peso + '%</td>' +
          '</tr>';
      }).join("");

      return '<table style="width:100%; border-collapse:collapse; font-size:0.85rem; margin-bottom:10px;">' +
        '<thead>' +
        '<tr style="background:var(--bg-code);">' +
        '<th style="text-align:left; padding:8px; font-size:0.8rem; color:var(--text-faint); border-bottom:2px solid var(--border);">Criterio</th>' +
        '<th style="text-align:left; padding:8px; font-size:0.8rem; color:var(--text-faint); border-bottom:2px solid var(--border);">Descripción</th>' +
        '<th style="text-align:center; padding:8px; font-size:0.8rem; color:var(--text-faint); border-bottom:2px solid var(--border);">Peso</th>' +
        '</tr>' +
        '</thead>' +
        '<tbody>' + filas + '</tbody>' +
        '<tfoot>' +
        '<tr>' +
        '<td colspan="2" style="font-size:0.8rem; color:var(--text-faint); padding:6px; border-top:2px solid var(--border);"><strong>Puntuación mínima para aprobar: 70%</strong></td>' +
        '<td style="font-size:0.8rem; padding:6px; border-top:2px solid var(--border); text-align:center;"><strong>100%</strong></td>' +
        '</tr>' +
        '</tfoot>' +
        '</table>';
      }
  };

})();
