# MAPA ESTRUCTURAL — INGENIERÍA & SAAS INDUSTRIAL
> Documento vivo. Revisión recomendada: cada 30 días o ante cambio de fase.

---

## PRINCIPIO GUÍA

> Jarvis solo puede automatizar lo que ya existe como proceso documentado.
> Construís la empresa una vez, bien. Después la automatizás.

---

## PILARES

### 01 — IDENTIDAD · *Quién sos*
**Estado actual:** Parcialmente sólido  
La razón de existir. Todo lo demás se ancla acá.

| Ítem | Estado |
|------|--------|
| Misión / Visión / Valores | ✅ Listo |
| Propuesta de valor (ingeniería + SaaS) | ✅ Listo |
| Posicionamiento de mercado | 🔶 Parcial |
| Nombre, marca visual, tono de comunicación | 🔶 Parcial |
| Documento fundacional `company.md` | ⬜ Pendiente |

**Por qué importa:** Sin identidad clara, el pricing suena arbitrario, los clientes no entienden por qué elegirte, y vos mismo perdés norte cuando tenés que tomar decisiones difíciles.

---

### 02 — OPERACIONES · *Cómo trabajás*
**Estado actual:** Técnicamente sólido, procesos incompletos  
Los flujos que hacen funcionar la empresa sin depender de tu memoria.

| Ítem | Estado |
|------|--------|
| Estándares técnicos y de código | ✅ Listo |
| Manejo de versiones y repos (Git) | ✅ Listo |
| Flujo de onboarding de proyectos | 🔶 Parcial |
| 40 templates de proyecto | 🔄 En progreso |
| Flujo de QA y entrega | ⬜ Pendiente |
| Gestión de tiempo y prioridades (SoloDev) | ⬜ Pendiente |

**Nota SoloDev:** Definir explícitamente cuántos proyectos podés tener activos en paralelo. Es una decisión estratégica, no de productividad.

---

### 03 — COMERCIAL · *Cómo vendés*
**Estado actual:** ⚠️ Flaco — prioridad alta  
El motor de ingresos. Sin esto sólido, la empresa técnicamente perfecta no escala.

| Ítem | Estado |
|------|--------|
| Pricing: estructura y lógica | 🔶 Parcial |
| Modelo de cotización automatizable | ⬜ Pendiente |
| Pipeline de leads y seguimiento | ⬜ Pendiente |
| Template de propuesta comercial | ⬜ Pendiente |
| Condiciones de contratación base | ⬜ Pendiente |
| Estrategia de adquisición de clientes | ⬜ Pendiente |

**Qué falta definir en pricing:**
- ¿Cobrás por hora, por proyecto, por valor entregado, o híbrido?
- ¿Cómo se diferencia el pricing de ingeniería vs SaaS?
- ¿Tenés mínimos de proyecto?
- ¿Cómo manejás el scope creep?

---

### 04 — LEGAL & ADMIN · *Cómo te protegés*
**Estado actual:** ⚠️ Flaco — riesgo operativo  
El esqueleto legal y financiero. Aburrido pero crítico.

| Ítem | Estado |
|------|--------|
| Estructura legal (persona física / jurídica) | ⬜ Pendiente |
| Contratos base con clientes | ⬜ Pendiente |
| NDA y acuerdos de confidencialidad | ⬜ Pendiente |
| Propiedad intelectual del SaaS | ⬜ Pendiente |
| Facturación y finanzas básicas | ⬜ Pendiente |
| Logística de cobro (local e internacional) | ⬜ Pendiente |

**Atención especial:**
- El SaaS industrial necesita definir desde ya quién posee el IP
- Si tenés clientes internacionales, el esquema de cobro cambia bastante
- Los contratos de ingeniería industrial tienen particularidades de responsabilidad que no son las mismas que software genérico

---

### 05 — PRODUCTO / SAAS · *Lo que construís*
**Estado actual:** En desarrollo activo  
El SaaS como producto independiente con su propio ciclo de vida.

| Ítem | Estado |
|------|--------|
| Concepto y stack definidos | ✅ Listo |
| Roadmap de producto v1.0 | 🔶 Parcial |
| Documentación técnica interna | 🔶 Parcial |
| Modelo de pricing SaaS | ⬜ Pendiente |
| Estrategia go-to-market | ⬜ Pendiente |
| Soporte y SLA definidos | ⬜ Pendiente |

**Consideración:** El SaaS industrial tiene un ciclo de venta diferente al software comercial. Los compradores suelen ser ingenieros de planta o directores de operaciones, no CTO. El lenguaje y los argumentos de venta son distintos.

---

### 06 — JARVIS · *La empresa automatizada*
**Estado actual:** 🔮 Futuro — no tocar hasta que I y II estén cerrados  
El servidor que automatiza todo lo mundano pero vital.

| Módulo | Estado |
|--------|--------|
| Arquitectura del servidor | ⬜ Pendiente |
| Módulo: repos y archivos | ⬜ Pendiente |
| Módulo: cotizaciones | ⬜ Pendiente |
| Módulo: logística y finanzas | ⬜ Pendiente |
| Módulo: aspectos legales | ⬜ Pendiente |
| Integración con contexto empresarial (markdowns) | ⬜ Pendiente |

**Prerequisito real:** Cada módulo de Jarvis es la automatización de un proceso que ya existe documentado. Si el proceso no existe, Jarvis no puede automatizarlo — solo puede inventarlo, que es peor.

---

## FASES

### FASE I — BASES ADMINISTRATIVAS
**Cuándo:** Ahora, en paralelo al trabajo técnico  
**Pilares:** Identidad · Comercial · Legal & Admin  

Cerrar los huecos del lado empresa. Sin esto, crecer crea deuda: deuda legal, deuda de posicionamiento, inconsistencia en precios.

**Acciones concretas:**
1. Completar `company.md` con identidad, posicionamiento y tono
2. Definir el modelo de pricing completo y documentarlo
3. Crear template de propuesta comercial
4. Definir estructura legal mínima viable
5. Crear contrato base con clientes (con asesor legal si es posible)

---

### FASE II — OPERACIONES COMPLETAS
**Cuándo:** Paralelo / inmediatamente después de Fase I  
**Pilares:** Operaciones · Producto  

La maquinaria productiva. Terminar templates, solidificar el SaaS, definir límites operativos como SoloDev.

**Acciones concretas:**
1. Completar las 40 templates de proyecto con el contexto empresarial sólido de Fase I
2. Definir flujo completo de onboarding → entrega → cierre
3. Cerrar roadmap v1.0 del SaaS
4. Definir pricing y SLA del SaaS

---

### FASE III — JARVIS MVP
**Cuándo:** Cuando Fase I y II estén sólidos  
**Pilar:** Jarvis  

Automatizar lo que ya funciona manualmente. Empezar por el módulo con mayor ROI de tiempo (probablemente cotizaciones o repos).

**Secuencia recomendada de módulos:**
1. Repos y archivos (ya tenés la base técnica)
2. Cotizaciones (mayor impacto en tiempo de venta)
3. Finanzas y facturación
4. Logística
5. Legal (el más complejo, requiere revisión humana siempre)

---

## ESTRUCTURA DE ARCHIVOS RECOMENDADA

```
/empresa
  CLAUDE.md                    ← contexto maestro para todas las sesiones
  company.md                   ← identidad, visión, posicionamiento
  /standards
    tech-standards.md          ← ya existente ✅
    git-workflow.md            ← ya existente ✅
    project-lifecycle.md       ← pendiente
  /comercial
    pricing.md                 ← completar
    propuesta-template.md      ← crear
    condiciones-contratacion.md← crear
    pipeline.md                ← crear
  /legal
    estructura-legal.md        ← crear
    contrato-base.md           ← crear con asesor
    nda-template.md            ← crear
  /producto
    saas-roadmap.md            ← completar
    saas-pricing.md            ← crear
    saas-sla.md                ← crear
  /templates
    /[categoria]/              ← 40 templates en progreso
  /jarvis
    arquitectura.md            ← no tocar aún
```

---

## SEÑALES DE QUE ESTÁS LISTO PARA LA SIGUIENTE FASE

**De Fase I a Fase II:**
- [ ] Podés explicar tu propuesta de valor en una oración
- [ ] Tenés un precio para cualquier tipo de proyecto sin dudar
- [ ] Tenés un contrato que te protege ante scope creep y no-pago

**De Fase II a Fase III (Jarvis):**
- [ ] Podés describir el flujo completo de un proyecto de principio a fin, paso a paso
- [ ] Las 40 templates tienen contexto empresarial consistente
- [ ] Sabés exactamente qué hace Jarvis en cada módulo (porque ya lo hacés vos a mano)

---

*Última revisión: Mayo 2026*
