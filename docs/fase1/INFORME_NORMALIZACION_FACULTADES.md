# Open Knowledge — Informe de Normalización de Facultades y Departamentos

**Proyecto:** Open Knowledge  
**Fase:** 1 — Normalización Académica  
**Fecha:** 21 de diciembre de 2026  
**Estado:** Entregable completo (Fase 1)  

---

## 1. Resumen ejecutivo

Se auditan las facultades y departamentos presentes en los 767 registros del catálogo. Se identifican **64 facultades** y **73 departamentos**. Todos los departamentos siguen el patrón `<CODIGO_FACULTAD>-<SUFIXO>` o `<CODIGO_FACULTAD>_<SUFIXO>`, por lo que no hay inconsistencias de código de facultad en los departamentos.

Sin embargo, el plan de transformación original (Fase 0) estimaba **15 facultades**, mientras que la realidad muestra **64 facultades**. Esta discrepancia debe corregirse en la documentación de roadmap.

---

## 2. Inventario de facultades (64)

| # | Facultad | Código | Cursos | Departamentos |
|---|----------|--------|--------|---------------|
| 1 | Negocios | BUS | 28 | BUS-GEN |
| 2 | Ciencias de la Computación | CSC | 27 | CSC-ALG, CSC-DAT, CSC-GEN |
| 3 | Inteligencia Artificial | IAI | 27 | IAI-GEN, IAI-NLP |
| 4 | Ingeniería de Software | SWE | 27 | SWE-ARC, SWE-GEN, SWE-PAT |
| 5 | Matemáticas | MAT | 23 | MAT-GEN |
| 6 | Ciberseguridad | SEC | 23 | SEC-GEN |
| 7 | Ciencia e Ingeniería de Datos | DAT | 20 | DAT-GEN, DAT-ML |
| 8 | Diseño y Creatividad | DES | 19 | DES-GEN |
| 9 | Física e Ingeniería | PHY | 19 | PHY-GEN |
| 10 | Salud y Rendimiento | HLT | 16 | HLT-GEN |
| 11 | Humanidades | HUM | 16 | HUM-GEN |
| 12 | Humanidades y Ciencias Sociales | HSS | 15 | HSS-GEN |
| 13 | Derecho | LAW | 10 | LAW-GEN |
| 14 | Educación | EDU | 10 | EDU-GEN |
| 15 | Medio Ambiente | ENV | 10 | ENV-GEN |
| 16 | Arte | ART | 10 | ART-GEN |
| 17 | Gobierno | GOV | 10 | GOV-GEN |
| 18 | Arquitectura | ARCH | 10 | ARCH-GEN |
| 19 | Lingüística | LING | 10 | LING-GEN |
| 20 | Agricultura | AGR | 10 | AGR-GEN |
| 21 | Medicina | MED | 10 | MED-GEN |
| 22 | Gerontología | ELD | 10 | ELD-GEN |
| 23 | Psicología | PSY | 10 | PSY-GEN |
| 24 | Digital | DIG | 10 | DIG-GEN |
| 25 | Civil | CIV | 10 | CIV-GEN |
| 26 | Economía | ECO | 10 | ECO-GEN |
| 27 | Edición | EDI | 10 | EDI-GEN |
| 28 | Museología | MSC | 10 | MSC-GEN |
| 29 | GIS | GIS | 10 | GIS-GEN |
| 30 | Blockchain | BLC | 10 | BLC-GEN |
| 31 | Bioinformática | BIF | 10 | BIF-GEN |
| 32 | Aeronáutica | AER | 10 | AER-GEN |
| 33 | Jurisprudencia | JUR | 10 | JUR-GEN |
| 34 | Marítima | MAR | 10 | MAR-GEN |
| 35 | Realidad Extendida | XR | 10 | XR-GEN |
| 36 | Antropología | ANT | 10 | ANT-GEN |
| 37 | Robótica | ROB | 10 | ROB-GEN |
| 38 | Finanzas | FIN | 10 | FIN-GEN |
| 39 | Energía | ENE | 10 | ENE-GEN |
| 40 | Logística | LOG | 10 | LOG-GEN |
| 41 | Turismo | TUR | 10 | TUR-GEN |
| 42 | Industria | IND | 10 | IND-GEN |
| 43 | Farmacia | FAR | 10 | FAR-GEN |
| 44 | Recreación | REC | 10 | REC-GEN |
| 45 | Francés | FRE | 10 | FRE-GEN |
| 46 | Ventas | VEN | 10 | VEN-GEN |
| 47 | Empresa | EMP | 10 | EMP-GEN |
| 48 | Mercadeo | MKT | 10 | MKT-GEN |
| 49 | Negocios (NEG) | NEG | 10 | NEG-GEN |
| 50 | Comunicación | COM | 10 | COM-GEN |
| 51 | Finanzas (FNE) | FNE | 10 | FNE-GEN |
| 52 | Liderazgo | LDR | 10 | LDR-GEN |
| 53 | Hotelería | HOT | 10 | HOT-GEN |
| 54 | Gastronomía | GAST | 10 | GAST-GEN |
| 55 | Deporte | DEP | 10 | DEP-GEN |
| 56 | Moda | MOD | 10 | MOD-GEN |
| 57 | Peluquería | PEL | 10 | PEL-GEN |
| 58 | Joyería | JOY | 10 | JOY-GEN |
| 59 | Floristería | FLO | 10 | FLO-GEN |
| 60 | Mecánica | MEC | 10 | MEC-GEN |
| 61 | Aprendizaje y Desarrollo | LRN | 7 | LRN-GEN, LRN-PRO |
| 62 | Química | CHM | 7 | CHM-GEN |
| 63 | Biología | BIO | 7 | BIO-GEN |
| 64 | Idiomas y Comunicación | LNG | 6 | LNG-GEN, LNG-ORA, LNG-RED |
| **TOTAL** | — | — | **767** | **73 departamentos** |

---

## 3. Códigos de facultad únicos

```
AER, AGR, ANT, ARCH, ART, BIF, BIO, BLC, BUS, CHM, CIV, COM, CSC, DAT, DEP,
DES, DIG, ECO, EDI, EDU, ELD, EMP, ENE, ENV, FAR, FIN, FLO, FNE, FRE, GAST,
GIS, GOV, HLT, HOT, HSS, HUM, IAI, IND, JOY, JUR, LAW, LDR, LING, LNG, LOG,
LRN, MAR, MAT, MEC, MED, MKT, MOD, MSC, NEG, PEL, PHY, PSY, REC, ROB, SEC,
SWE, TUR, VEN, XR
```

**Cantidad:** 64 códigos únicos.

---

## 4. Departamentos por facultad (verificación de consistencia)

Todos los 73 departamentos siguen el patrón de inicio con el código de su facultad:

| Facultad | Departamentos | ¿Consistente? |
|----------|---------------|---------------|
| BUS | BUS-GEN | ✅ |
| CSC | CSC-ALG, CSC-DAT, CSC-GEN | ✅ |
| IAI | IAI-GEN, IAI-NLP | ✅ |
| SWE | SWE-ARC, SWE-GEN, SWE-PAT | ✅ |
| MAT | MAT-GEN | ✅ |
| SEC | SEC-GEN | ✅ |
| DAT | DAT-GEN, DAT-ML | ✅ |
| DES | DES-GEN | ✅ |
| PHY | PHY-GEN | ✅ |
| HLT | HLT-GEN | ✅ |
| HUM | HUM-GEN | ✅ |
| HSS | HSS-GEN | ✅ |
| LRN | LRN-GEN, LRN-PRO | ✅ |
| CHM | CHM-GEN | ✅ |
| BIO | BIO-GEN | ✅ |
| LNG | LNG-GEN, LNG-ORA, LNG-RED | ✅ |
| (54 facultades más con 1 departamento cada una) | `X-GEN` | ✅ |

**Resultado:** 0 inconsistencias de código de departamento. Todos comienzan con el código de su facultad.

---

## 5. Discrepancia con el plan original

| Concepto | Plan original (Fase 0) | Realidad verificada (Fase 1) | Diferencia |
|----------|------------------------|------------------------------|------------|
| Facultades | 15 | 64 | +49 |
| Cursos especificados (BUS) | 30 | 28 | -2 |
| Cursos totales | ~1,266 | 767 | -499 |

**Acción recomendada:** Actualizar el plan de transformación para reflejar las 64 facultades reales y los 767 cursos verificados.

---

## 6. Recomendaciones de normalización

1. **Documentar las 64 facultades** en el plan de transformación (reemplazar los 15 originales).
2. **Mantener el patrón de departamentos** `<CODIGO>-<SUFIXO>` ya que es consistente en todos los casos.
3. **Revisar facultades con pocos cursos** (6-10 cursos) para determinar si se justifican como facultades independientes o deberían agruparse.
4. **No modificar códigos existentes** sin evaluar impacto en rutas de archivos y enlaces.
