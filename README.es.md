[English](README.md) · [简体中文](README.zh-CN.md) · [한국어](README.ko.md) · **Español** · [日本語](README.ja.md)

# Pengpengskills · El elefante y el pez dorado

**Dile a tu agente qué decisión tienes que tomar. Deja que descubra qué conviene comprobar primero.**

Elephant & Goldfish es una habilidad de investigación para Codex. Úsala cuando una cifra parezca concluyente, tu equipo dé vueltas a la misma propuesta o quieras conocer la primera impresión de alguien que no haya seguido el debate.

[Instalar en Codex](#instalar-en-codex) · [Probar el ejemplo](#probar-el-ejemplo) · [Cómo funciona (en inglés)](docs/guide.md#how-it-works) · [Entrada del agente · `$elephant-goldfish`](skills/elephant-goldfish/SKILL.md)

**Novedad en v0.14.0** · [Prueba el informe interactivo sin conexión (guía en inglés)](docs/guide.md#try-the-offline-report). Una imprenta presupuesta 15 por cinco folletos. Si quitas los registros de caja, el precio también podría ser 17. ¿Qué comprobación de dos minutos resolvería la duda? [Consulta los datos del ejemplo (en inglés)](docs/guide.md#connect-the-evidence).

## La herramienta es más rápida. ¿Mejoran los resultados?

En una escuela de arte ficticia, la nueva paleta digital tarda cuatro segundos menos en cargar tras una mejora. El **74 %** de quienes la usaron terminó en clase una obra que cumplía los criterios de evaluación. Con la paleta anterior lo consiguió el **66 %**. ¿Conviene que toda la escuela cambie de herramienta?

Dos **peces dorados** estudiaron la decisión por separado. El **elefante**, el agente que dirige la investigación, revisó los recuentos originales. Una pregunta cambió la recomendación. *¿Qué nivel de experiencia tenían quienes eligieron cada paleta?*

| Estudiantes que cumplieron los criterios a tiempo | Anterior | Nueva |
| --- | ---: | ---: |
| Principiantes | 24/40 (60 %) | 5/10 (50 %) |
| Con experiencia | 9/10 (90 %) | 32/40 (80 %) |
| **Total** | **33/50 (66 %)** | **37/50 (74 %)** |

La paleta nueva atrajo a una mayor proporción de estudiantes con experiencia. **Dentro de cada grupo, la tasa de éxito con la nueva fue 10 puntos porcentuales menor.** Como cada estudiante eligió su paleta, los datos no bastan para atribuir la diferencia a la herramienta.

El elefante recomendó aplazar el cambio general. Propuso asignar las paletas al azar dentro de cada nivel y repetir la comparación con el mismo ejercicio, plazo y criterio de evaluación. [Ver la prueba y sus límites (en inglés)](docs/guide.md#try-a-research-decision)

## Instalar en Codex

Pega esta línea en un chat de Codex para instalar solo Elephant & Goldfish de la versión v0.14.0.

```text
$skill-installer https://github.com/pengpengkuku/Pengpengskills/tree/v0.14.0/skills/elephant-goldfish
```

Escribe `$elephant-goldfish` en el siguiente mensaje. Si la habilidad no aparece en el selector, reinicia Codex.

Para instalarla a mano, [descarga la versión](https://github.com/pengpengkuku/Pengpengskills/releases/tag/v0.14.0) y copia la carpeta `skills/elephant-goldfish` completa en `~/.agents/skills/`. Si ya existe, compara las dos copias antes de sustituirla. También puedes [instalar la colección como complemento (en inglés)](docs/guide.md#install-the-collection-in-codex). Elige un solo método.

## Probar el ejemplo

Copia esta petición en Codex. No necesitas archivos del proyecto.

```text
$elephant-goldfish ¿Deberíamos adoptar mañana la nueva paleta digital en toda la escuela?
La semana pasada cada estudiante eligió su herramienta. Estos son los aprobados en clase.
Paleta anterior — 24 de 40 principiantes y 9 de 10 estudiantes con experiencia.
Paleta nueva — 5 de 10 principiantes y 32 de 40 estudiantes con experiencia.
Mañana habrá tantos principiantes como estudiantes con experiencia. Solo quiero una recomendación.
```

Con grupos del mismo tamaño, las tasas observadas darían **un 75 % con la paleta anterior y un 65 % con la nueva**. Fíjate en qué pruebas podrían cambiar la recomendación.

## Tres formas de usarlo en tu trabajo

- **Revisar el rumbo.** `$elephant-goldfish Pide una revisión Shift Left. ¿Qué parte del plan seguimos sin poder justificar?`
- **Mejorar una solución.** `$elephant-goldfish Busca una implementación más rápida de esta función. Compárala con la original usando las mismas entradas, incluidos los casos de error. Muéstrame los resultados antes de editar.`
- **Pedir una primera impresión.** `$elephant-goldfish Muestra este aviso a un solo lector sin darle contexto previo. Devuélveme su primera respuesta sin cambios.`

El elefante conserva el objetivo y las pruebas entre rondas. Cada pez empieza con un contexto independiente. Para investigar o mejorar una solución, el valor predeterminado es de tres peces por ronda y un máximo de tres rondas. El elefante puede terminar antes. Puedes reducir el presupuesto o pedir que investigue solo. La exploración independiente requiere un entorno que permita iniciar agentes con contextos separados.

[Ejemplos (en inglés)](docs/guide.md#worked-examples) · [Cartas de exploración (en inglés)](skills/elephant-goldfish/references/exploration.md) · [Fuentes y agradecimientos (en inglés)](docs/guide.md#acknowledgements-and-license) · [Licencia MIT + NO CLAUDE](LICENSE)
