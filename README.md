# COEM — Sistema de Gestión Hospitalaria
**Front-end estático · HTML5 + CSS3 (Vanilla)**

---

## 🚀 Cómo abrir

1. Descarga/descomprime el proyecto.
2. Abre `index.html` en tu navegador.
3. En la pantalla de login, selecciona un rol del dropdown o haz clic en uno de los accesos rápidos.

> No requiere servidor ni dependencias. Funciona con "Open with Live Server" en VS Code o simplemente abriendo el archivo directamente.

---

## 📁 Estructura del proyecto

```
coem/
├── index.html                          ← Login / selector de rol
├── assets/
│   ├── css/
│   │   └── global.css                  ← Sistema de diseño completo (tokens, componentes, layout)
│   └── js/
│       └── app.js                      ← Interacciones UI (nav, modales, reloj)
└── pages/
    ├── perfil.html
    ├── cambiar_contrasena.html
    │
    ├── consultas_agenda.html
    ├── consultas_detalle.html
    ├── consultas_agendar.html
    ├── consultas_modificar.html
    ├── consultas_reprogramar.html
    ├── consultas_cancelar.html
    ├── consultas_asignar_medico.html
    ├── consultas_buscar_paciente.html
    │
    ├── cirugias_agenda.html
    ├── cirugias_detalle.html
    ├── cirugias_agendar.html
    ├── cirugias_modificar.html
    ├── cirugias_reprogramar.html
    ├── cirugias_cancelar.html
    ├── cirugias_asignar_cirujano.html
    ├── cirugias_asignar_quirofano.html
    ├── quirofanos_disponibilidad.html
    │
    ├── extracciones_agenda.html
    ├── extracciones_agendar.html
    ├── extracciones_modificar.html
    ├── extracciones_cancelar.html
    ├── extracciones_registrar_realizada.html
    ├── extracciones_registrar_resultado.html
    ├── pacientes_consultar.html
    │
    ├── monitor_quirofanos_panel.html    ← Solo lectura, reloj en tiempo real
    │
    ├── directivo_dashboard.html
    ├── directivo_reportes.html
    └── directivo_estadisticas.html
```

---

## 🎭 Selector de rol

En `index.html` hay dos mecanismos de selección de rol:

1. **Dropdown selector** → redirige al módulo principal del rol seleccionado.
2. **Cards de acceso rápido** → atajos directos por rol.

No existe autenticación real. El rol se simula visualmente (nombre/avatar en el header, restricciones de solo lectura en el panel de monitor).

---

## 🎨 Diseño

- **Paleta**: Azul institucional (`#12336b`, `#1a4b8c`) + Verde teal de acento (`#0e9f8e`).
- **Tipografía**: `DM Sans` (texto/UI) + `Playfair Display` (títulos) + `DM Mono` (folios/IDs).
- **Layout**: CSS Grid `sidebar + header + main`. Sidebar colapsable en tablet.
- **Componentes**: badges de estado, tablas con hover, formularios con foco accesible, timeline, gráficas CSS puras, barras de progreso, tarjetas de quirófano.

---

## 🔌 Conectar backend

Cada formulario y acción tiene un comentario `<!-- TODO: endpoint ... -->` indicando el endpoint REST sugerido.

Ejemplos:
```html
<!-- TODO: POST /api/consultas -->
<!-- TODO: PATCH /api/consultas/{id}/cancelar -->
<!-- TODO: GET /api/pacientes?q={query} -->
```

Para conectar:
1. Reemplaza los `<button>` con `fetch()` o `axios`.
2. Las rutas HTML pasan a ser vistas de un SPA (React/Vue) o se mantienen con server-side rendering.
3. El CSS y la estructura HTML son reutilizables sin cambios.

---

## 📋 Módulos implementados

| Módulo | Páginas | Roles con acceso |
|--------|---------|-----------------|
| Autenticación | login, perfil, cambiar contraseña | Todos |
| Consultas | 8 páginas | Administrativo, Méd. Consultante, Méd. Cirujano |
| Cirugías | 9 páginas | Administrativo, Méd. Cirujano |
| Banco de Sangre | 7 páginas | Administrativo, Méd. Banco de Sangre |
| Monitoreo | 1 panel (solo lectura) | Monitor de Quirófano |
| Directivo | 3 páginas | Directivo |

**Total: 30 páginas HTML**
