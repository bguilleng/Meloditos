# Auditoría parcial — 2026-11-30

SHA base: 5c5ce1d48e19039515c6b99ff307365f72a83eb7.

La tabla de intentos interpolaba el nombre introducido en el formulario mediante innerHTML. Un nombre con etiquetas se interpretaba como HTML al registrar un intento en modo maestro. Se crean ahora celdas y se asigna textContent a todos sus valores, conservando las cinco filas más recientes y su orden.

Verificación: node --check app.js y node tests/recent-log.test.cjs. La prueba ejecuta updateUI con un DOM simulado que rechaza HTML no vacío; comprueba nombres y resultados con etiquetas, cinco filas, orden inverso y unión de notas. No sustituye pruebas en navegador.

Pendientes: pruebas interactivas de audio, juego y exportación CSV; revisión completa del resto del programa. La auditoría no se considera completa y no se habilita integración automática.
