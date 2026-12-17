(function () {
  "use strict";

  window.OK = window.OK || {};

  // Componente EvaluationUI: modal para realizar evaluaciones de lecciones
  // con preguntas, scoring automático y feedback visual.
  window.OK.EvaluationUI = {

    // Estado del modal actual
    current: null, // { course, lesson, type, questions, onComplete }

    // Abre el modal de evaluación para una lección y tipo dados.
    open: function (course, lesson, type) {
      var self = this;

      // Generar preguntas según el tipo de evaluación
      var questions = this.generateQuestions(lesson, type);

      var modal = document.getElementById("evaluationModal");
      if (!modal) {
        modal = document.createElement("div");
        modal.id = "evaluationModal";
        modal.className = "modal";
        modal.innerHTML =
          '<div class="modal-backdrop" id="evalModalBackdrop"></div>' +
          '<div class="modal-content" id="evalModalContent"></div>';
        document.body.appendChild(modal);
        document.getElementById("evalModalBackdrop").addEventListener("click", this.close.bind(this));
        document.getElementById("evalModalContent").addEventListener("click", function (e) {
          e.stopPropagation();
        });
      }

      var tipoNombre = {
        diagnostic: "Diagnóstica",
        formative: "Formativa",
        practical: "Práctica",
        integrative: "Integradora",
        final: "Final"
      }[type] || type;

      var html =
        '<button class="modal-close" id="evalModalCloseBtn">&times;</button>' +
        '<div class="modal-body evaluation-modal">' +
        '  <div class="modal-header" style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:10px;">' +
        '    <div>' +
        '      <h2 style="margin:0 0 6px 0; font-size:1.5rem;">Evaluación: ' + tipoNombre + '</h2>' +
        '      <div class="modal-meta" style="font-size:0.85rem; color:var(--text-dim); margin-bottom:6px;">' +
        '        <span style="display:inline-block; padding:2px 8px; border-radius:99px; background:var(--bg-code); border:1px solid var(--border); margin-right:8px;">' +
        course.titulo + '</span>' +
        '        <span style="display:inline-block; padding:2px 8px; border-radius:99px; background:var(--bg-code); border:1px solid var(--border); margin-right:8px;">' +
        lesson.titulo + '</span>' +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        '  <div style="font-size:0.9rem; color:var(--text-dim); margin-bottom:16px; line-height:1.6;">' +
        '    Responde las siguientes preguntas para evaluar tu comprensión de esta lección.' +
        '  </div>' +
        '  <form id="evaluationForm">' +
        this.renderQuestions(questions) +
        '  </form>' +
        '  <div style="margin-top:20px; display:flex; gap:10px; justify-content:flex-end;">' +
        '    <button class="btn-close" type="button" id="evalCancelBtn">Cancelar</button>' +
        '    <button class="btn-action btn-submit" type="submit" id="evalSubmitBtn">Enviar evaluación</button>' +
        '  </div>' +
        '  <div id="evalResult" style="margin-top:16px; padding:14px; border-radius:var(--radius-sm); display:none;"></div>' +
        '</div>';

      document.getElementById("evalModalContent").innerHTML = html;
      modal.style.display = "flex";

      this.current = { course: course, lesson: lesson, type: type, questions: questions };

      document.getElementById("evalModalCloseBtn").onclick = this.close.bind(this);
      document.getElementById("evalCancelBtn").onclick = this.close.bind(this);
      document.getElementById("evaluationForm").onsubmit = function (e) {
        e.preventDefault();
        self.submit();
      };

      // ESC para cerrar.
      this._escHandler = function (e) { if (e.key === "Escape") self.close(); };
      document.addEventListener("keydown", this._escHandler);
    },

    // Genera preguntas de ejemplo según el tipo de evaluación.
    generateQuestions: function (lesson, type) {
      var numQuestions = type === "final" ? 5 : 3;
      var questions = [];
      for (var i = 0; i < numQuestions; i++) {
        questions.push({
          id: "q" + (i + 1),
          texto: "Pregunta " + (i + 1) + " sobre: " + lesson.titulo,
          tipo: "opcion_multiple",
          opciones: [
            { texto: "Opción A", correcta: i === 0 },
            { texto: "Opción B", correcta: false },
            { texto: "Opción C", correcta: false },
            { texto: "Opción D", correcta: false }
          ],
          explicacion: "La respuesta correcta es la Opción A. Esta es una explicación de ejemplo que debería ser reemplazada con contenido académico específico de la lección."
        });
      }
      return questions;
    },

    // Renderiza las preguntas del formulario.
    renderQuestions: function (questions) {
      var html = "";
      questions.forEach(function (q, qi) {
        html += '<div style="margin-bottom:20px; padding:14px; background:var(--bg-code); border:1px solid var(--border); border-radius:var(--radius-sm);">';
        html += '<div style="font-weight:600; margin-bottom:8px; color:var(--text);">' + (qi + 1) + ". " + q.texto + '</div>';
        q.opciones.forEach(function (op, oi) {
          var id = "eval_" + q.id + "_" + oi;
          html += '<label style="display:block; margin:6px 0; cursor:pointer; font-size:0.9rem;">';
          html += '<input type="radio" name="' + q.id + '" id="' + id + '" value="' + oi + '" style="margin-right:8px;">';
          html += op.texto;
          html += '</label>';
        });
        html += '</div>';
      });
      return html;
    },

    // Procesa el envío del formulario de evaluación.
    submit: function () {
      if (!this.current) return;

      var self = this;
      var score = 0;
      var maxScore = this.current.questions.length;
      var answeredCorrectly = 0;
      var totalQuestions = this.current.questions.length;

      this.current.questions.forEach(function (q) {
        var selected = document.querySelector('input[name="' + q.id + '"]:checked');
        if (selected) {
          var opIndex = parseInt(selected.value, 10);
          if (q.opciones[opIndex].correcta) {
            score++;
            answeredCorrectly++;
          }
        }
      });

      var pct = Math.round((score / maxScore) * 100);
      var passed = pct >= 70;

      // Mostrar resultado
      var resultEl = document.getElementById("evalResult");
      resultEl.style.display = "block";
      resultEl.style.background = passed ? "var(--ok-bg)" : "var(--bg-warn)";
      resultEl.style.border = "1px solid " + (passed ? "var(--ok-border)" : "var(--warn-border)");
      resultEl.style.color = passed ? "var(--ok-text)" : "var(--warn-text)";
      resultEl.innerHTML =
        '<h3 style="margin:0 0 8px 0; font-size:1.1rem;">Resultado: ' + pct + '% (' + score + '/' + maxScore + ')</h3>' +
        '<p style="margin:0; font-size:0.9rem;">' + (passed ? "¡Evaluación aprobada!" : "Sigue practicando. Puedes intentar nuevamente.") + '</p>';

      // Ocultar formulario y botones
      document.getElementById("evaluationForm").style.display = "none";
      document.getElementById("evalCancelBtn").style.display = "none";
      document.getElementById("evalSubmitBtn").style.display = "none";

      // Botón para registrar y cerrar
      var btnRegistrar = document.createElement("button");
      btnRegistrar.className = "btn-action btn-submit";
      btnRegistrar.textContent = passed ? "Registrar y cerrar" : "Cerrar";
      btnRegistrar.onclick = function () {
        // Registrar la evaluación en el storage si está aprobada o si se quiere registrar el intento
        var app = window.OK.App;
        if (app && app.recordEvaluation) {
          app.recordEvaluation(
            self.current.type,
            score,
            totalQuestions,
            maxScore,
            answeredCorrectly,
            totalQuestions
          );
        }
        self.close();
      };
      var btnContainer = document.createElement("div");
      btnContainer.style.marginTop = "16px";
      btnContainer.style.display = "flex";
      btnContainer.style.gap = "10px";
      btnContainer.style.justifyContent = "flex-end";
      btnContainer.appendChild(btnRegistrar);
      document.getElementById("evalModalContent").appendChild(btnContainer);
    },

    close: function () {
      var modal = document.getElementById("evaluationModal");
      if (modal) modal.style.display = "none";
      if (this._escHandler) {
        document.removeEventListener("keydown", this._escHandler);
        this._escHandler = null;
      }
      this.current = null;
    }
  };

})();