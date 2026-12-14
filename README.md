# Sillar Expediciones — Demo de agencia de turismo

Demo de SumaqCodeStudio para agencias de turismo de Arequipa. **Negocio ficticio.**

## Qué tiene
- Tours con ilustración propia, duración, dificultad, altura, qué incluye y precio por persona.
- Filtros: En la ciudad · Full day · Varios días · Aventura.
- **Próximas salidas**: los próximos 7 días con los tours que salen y cupos (de ejemplo).
- **Reserva**: tour, fecha, personas (+/−), idioma, hotel de recojo y total estimado con adelanto del 30 %. Se envía armada por WhatsApp.
- Consejos para la altura (soroche) y lista para la mochila.
- Preguntas frecuentes, ubicación con mapa de Google, indicador Abierto/Cerrado.

## Cómo personalizarla
Todo se cambia en `config/site-config.js`:
- `tours`: nombre, texto, precio, duración, altura, nivel (1–3), qué incluye y la ilustración (`art`).
- `departures`: qué días de la semana sale cada tour (0 = domingo).
- Contacto, dirección, horarios, redes y mensajes de WhatsApp.

Las ilustraciones son SVG propios (sin fotos de terceros). Para usar fotos reales del cliente, cambia la función `art()` de `js/catalog.js` por una etiqueta `<img>`.
