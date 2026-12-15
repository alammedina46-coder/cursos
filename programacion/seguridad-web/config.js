window.CURSO_CONFIG = {
  "curso": "Curso Completo de Seguridad Web",
  "descripcion": "Aprende seguridad de aplicaciones web desde cero hasta nivel laboral: OWASP Top 10, inyecciones, XSS y CSRF, autenticación, hardening, auditoría y pentesting, APIs, cloud y DevSecOps, con proyectos de portafolio.",
  "modulos": [
    {
      "titulo": "Módulo 0 · Entorno del analista de seguridad",
      "lecciones": [
        { "titulo": "Introducción a la seguridad web", "archivo": "lecciones/modulo-0-entorno/00-01-introduccion-seguridad.html" },
        { "titulo": "HTTP, HTTPS y TLS", "archivo": "lecciones/modulo-0-entorno/00-02-http-https-tls.html" },
        { "titulo": "Burp Suite: intercepción y análisis", "archivo": "lecciones/modulo-0-entorno/00-03-burp-suite.html" },
        { "titulo": "OWASP ZAP: escaneo automatizado", "archivo": "lecciones/modulo-0-entorno/00-04-owasp-zap.html" },
        { "titulo": "Entornos de práctica: DVWA, Juice Shop y WebGoat", "archivo": "lecciones/modulo-0-entorno/00-05-entornos-practica.html" },
        { "titulo": "Linux y terminal para seguridad", "archivo": "lecciones/modulo-0-entorno/00-06-linux-terminal.html" },
        { "titulo": "Laboratorio local con Docker", "archivo": "lecciones/modulo-0-entorno/00-07-docker-laboratorio.html" },
        { "titulo": "Ética, legalidad y bug bounty", "archivo": "lecciones/modulo-0-entorno/00-08-etica-legal.html" }
      ]
    },
    {
      "titulo": "Módulo 1 · Fundamentos de seguridad web",
      "lecciones": [
        { "titulo": "OWASP Top 10: panorama general", "archivo": "lecciones/modulo-1-fundamentos/01-01-owasp-top10.html" },
        { "titulo": "Autenticación y sesiones: cookies y JWT", "archivo": "lecciones/modulo-1-fundamentos/01-02-autenticacion-sesiones.html" },
        { "titulo": "Autorización y control de acceso", "archivo": "lecciones/modulo-1-fundamentos/01-03-autorizacion.html" },
        { "titulo": "Criptografía aplicada a la web", "archivo": "lecciones/modulo-1-fundamentos/01-04-criptografia-web.html" },
        { "titulo": "SDLC y threat modeling", "archivo": "lecciones/modulo-1-fundamentos/01-05-sdlc-threat-modeling.html" },
        { "titulo": "OWASP ASVS: estándar de verificación", "archivo": "lecciones/modulo-1-fundamentos/01-06-owasp-asvs.html" }
      ]
    },
    {
      "titulo": "Módulo 2 · Inyección",
      "lecciones": [
        { "titulo": "SQL Injection", "archivo": "lecciones/modulo-2-inyeccion/02-01-sql-injection.html" },
        { "titulo": "Inyección en NoSQL y ORMs", "archivo": "lecciones/modulo-2-inyeccion/02-02-nosql-orm.html" },
        { "titulo": "Command Injection y SSTI", "archivo": "lecciones/modulo-2-inyeccion/02-03-command-injection-ssti.html" },
        { "titulo": "SSRF: peticiones del lado del servidor", "archivo": "lecciones/modulo-2-inyeccion/02-04-ssrf.html" },
        { "titulo": "Mitigación: consultas parametrizadas", "archivo": "lecciones/modulo-2-inyeccion/02-05-mitigacion-parametrizada.html" }
      ]
    },
    {
      "titulo": "Módulo 3 · XSS, CSRF y cliente",
      "lecciones": [
        { "titulo": "XSS: reflejado, almacenado y DOM", "archivo": "lecciones/modulo-3-xss-csrf/03-01-xss-tipos.html" },
        { "titulo": "Mitigación de XSS y Content Security Policy", "archivo": "lecciones/modulo-3-xss-csrf/03-02-mitigacion-xss-csp.html" },
        { "titulo": "CSRF y cookies SameSite", "archivo": "lecciones/modulo-3-xss-csrf/03-03-csrf-samesite.html" },
        { "titulo": "Clickjacking y seguridad de frames", "archivo": "lecciones/modulo-3-xss-csrf/03-04-clickjacking-frames.html" },
        { "titulo": "Headers de seguridad", "archivo": "lecciones/modulo-3-xss-csrf/03-05-headers-seguridad.html" },
        { "titulo": "CORS y restricciones del navegador", "archivo": "lecciones/modulo-3-xss-csrf/03-06-cors-navegador.html" }
      ]
    },
    {
      "titulo": "Módulo 4 · Autenticación y sesiones",
      "lecciones": [
        { "titulo": "Hashing seguro de contraseñas", "archivo": "lecciones/modulo-4-autenticacion/04-01-hashing-contrasenas.html" },
        { "titulo": "MFA y gestión de sesiones", "archivo": "lecciones/modulo-4-autenticacion/04-02-mfa-sesiones.html" },
        { "titulo": "JWT y OAuth 2.0", "archivo": "lecciones/modulo-4-autenticacion/04-03-jwt-oauth2.html" },
        { "titulo": "OIDC, SSO y federación", "archivo": "lecciones/modulo-4-autenticacion/04-04-oidc-sso.html" },
        { "titulo": "Account takeover y reset de contraseñas", "archivo": "lecciones/modulo-4-autenticacion/04-05-account-takeover.html" }
      ]
    },
    {
      "titulo": "Módulo 5 · Hardening",
      "lecciones": [
        { "titulo": "Hardening del servidor web", "archivo": "lecciones/modulo-5-hardening/05-01-hardening-servidor.html" },
        { "titulo": "Configuración segura de frameworks", "archivo": "lecciones/modulo-5-hardening/05-02-frameworks-seguros.html" },
        { "titulo": "Hardening de bases de datos", "archivo": "lecciones/modulo-5-hardening/05-03-hardening-bbdd.html" },
        { "titulo": "Hardening de Docker y contenedores", "archivo": "lecciones/modulo-5-hardening/05-04-hardening-docker.html" },
        { "titulo": "Gestión de secretos y configuración", "archivo": "lecciones/modulo-5-hardening/05-05-secretos.html" }
      ]
    },
    {
      "titulo": "Módulo 6 · Auditoría y pentesting",
      "lecciones": [
        { "titulo": "Metodologías de pentesting", "archivo": "lecciones/modulo-6-auditoria/06-01-metodologias.html" },
        { "titulo": "Reconocimiento y OSINT", "archivo": "lecciones/modulo-6-auditoria/06-02-reconocimiento-osint.html" },
        { "titulo": "Escaneo y enumeración", "archivo": "lecciones/modulo-6-auditoria/06-03-escaneo-enumeracion.html" },
        { "titulo": "Pruebas manuales de la WSTG", "archivo": "lecciones/modulo-6-auditoria/06-04-pruebas-manuales-wstg.html" },
        { "titulo": "SAST, DAST y análisis de dependencias", "archivo": "lecciones/modulo-6-auditoria/06-05-sast-dast-dependencias.html" },
        { "titulo": "Red teaming y reportes de auditoría", "archivo": "lecciones/modulo-6-auditoria/06-06-redteam-reportes.html" }
      ]
    },
    {
      "titulo": "Módulo 7 · APIs y otras superficies",
      "lecciones": [
        { "titulo": "OWASP API Security Top 10", "archivo": "lecciones/modulo-7-apis/07-01-api-top10.html" },
        { "titulo": "Seguridad en APIs REST", "archivo": "lecciones/modulo-7-apis/07-02-api-rest-segura.html" },
        { "titulo": "Deserialización insegura", "archivo": "lecciones/modulo-7-apis/07-03-deserializacion.html" },
        { "titulo": "Vulnerabilidades de lógica de negocio", "archivo": "lecciones/modulo-7-apis/07-04-logica-negocio.html" },
        { "titulo": "WebSockets y superficies modernas", "archivo": "lecciones/modulo-7-apis/07-05-websockets.html" },
        { "titulo": "Supply chain y dependencias", "archivo": "lecciones/modulo-7-apis/07-06-supply-chain.html" }
      ]
    },
    {
      "titulo": "Módulo 8 · Cloud y DevSecOps",
      "lecciones": [
        { "titulo": "Seguridad en la nube: AWS, Azure y GCP", "archivo": "lecciones/modulo-8-cloud-devsecops/08-01-cloud-seguridad.html" },
        { "titulo": "IAM y gestión de permisos", "archivo": "lecciones/modulo-8-cloud-devsecops/08-02-iam-permisos.html" },
        { "titulo": "Secrets en CI/CD y DevSecOps", "archivo": "lecciones/modulo-8-cloud-devsecops/08-03-secrets-cicd.html" },
        { "titulo": "Monitoreo, logging y respuesta a incidentes", "archivo": "lecciones/modulo-8-cloud-devsecops/08-04-monitoreo-incidentes.html" },
        { "titulo": "WAF y mitigaciones de red", "archivo": "lecciones/modulo-8-cloud-devsecops/08-05-waf-red.html" }
      ]
    },
    {
      "titulo": "Módulo 9 · Trabajo real de seguridad",
      "lecciones": [
        { "titulo": "El rol del analista de seguridad", "archivo": "lecciones/modulo-9-trabajo-real/09-01-rol-appsec.html" },
        { "titulo": "Escritura de reportes de auditoría", "archivo": "lecciones/modulo-9-trabajo-real/09-02-reportes-auditoria.html" },
        { "titulo": "Bug bounty y divulgación responsable", "archivo": "lecciones/modulo-9-trabajo-real/09-03-bug-bounty.html" },
        { "titulo": "Cumplimiento: ASVS, PCI-DSS y normativa", "archivo": "lecciones/modulo-9-trabajo-real/09-04-cumplimiento.html" },
        { "titulo": "Entrevistas técnicas de seguridad", "archivo": "lecciones/modulo-9-trabajo-real/09-05-entrevistas-seguridad.html" }
      ]
    },
    {
      "titulo": "Proyectos para tu portafolio",
      "lecciones": [
        { "titulo": "Proyecto 1 · Reconocimiento y análisis inicial", "archivo": "proyectos/p1-reconocimiento.html" },
        { "titulo": "Proyecto 2 · Auditoría de autenticación y sesiones", "archivo": "proyectos/p2-autenticacion-sesiones.html" },
        { "titulo": "Proyecto 3 · Explotación de inyecciones en laboratorio", "archivo": "proyectos/p3-explotacion-inyecciones.html" },
        { "titulo": "Proyecto 4 · Auditoría XSS/CSRF con reporte", "archivo": "proyectos/p4-auditoria-xss-csrf.html" },
        { "titulo": "Proyecto 5 · Hardening de un servidor web", "archivo": "proyectos/p5-hardening-servidor.html" },
        { "titulo": "Proyecto 6 · Auditoría de una API REST", "archivo": "proyectos/p6-auditoria-api.html" },
        { "titulo": "Proyecto 7 · Portafolio y reporte final de auditoría", "archivo": "proyectos/p7-portafolio-reporte.html" }
      ]
    }
  ]
};
