

/* 🟦🟧🟫🟦🟧🟫 PREFORMATED 🟦🟧🟫🟦🟧🟫 */
/* 🟦🟧🟫🟦🟧🟫 PREFORMATED 🟦🟧🟫🟦🟧🟫 */
/* 🟦🟧🟫🟦🟧🟫 PREFORMATED 🟦🟧🟫🟦🟧🟫 */
/* EVITA EL PRIMER Y ÚLTIMO SALTO DE LIENA EN LOS ELEMENTOS QUE TENGAN EL ATRIBUTO [PRE0]... 
y TAMBIEN SUS ELEMENTOS ANIDADOS.  Tambien elmina los espacios en blanco antes y después de las etiquetas <hr> e <img>: */
(function() {
  function procesarEspacios() {
    // Definimos la lista de selectores sobre los que queremos actuar (incluyendo [pre0] y el resto)
    const selectorCompleto = "pre, img, code, [pre0], [prex], [pre_dest], [pre_cita], [pre_x]";

    // 1. Aplicar estilos de texto para evitar cortes de palabras y justificar el texto
    const todosLosElementos = document.querySelectorAll(selectorCompleto);
    todosLosElementos.forEach(el => {
      // Respeta saltos de línea y espacios en blanco pero permite ajuste natural
      el.style.whiteSpace = "pre-wrap";
      // Evita que las palabras se rompan de forma forzada a mitad de sílaba
      el.style.wordBreak = "normal";
      el.style.overflowWrap = "break-word";
      // Justifica el texto en los elementos seleccionados
      el.style.textAlign = "justify";
    });

    // 2. Procesa elementos individuales en orden inverso (lógica de img, hr, etc.)
    const elementos = Array.from(
      document.querySelectorAll(selectorCompleto)
    ).reverse();

    elementos.forEach(el => {
      let htmlLimpio = el.innerHTML.trim();
      // Elimina espacios o saltos previos a etiquetas <hr> o <img>
      htmlLimpio = htmlLimpio.replace(/(?:\r?\n|\s)+(?=<hr\b|<img\b)/gi, "");
      // Elimina espacios o saltos posteriores a etiquetas <hr> o <img>
      htmlLimpio = htmlLimpio.replace(/(<hr\b[^>]*>|<img\b[^>]*>)(?:\r?\n|\s)+/gi, "$1");
      el.innerHTML = htmlLimpio;
    });

    // 3. Elimina los espacios y saltos de línea vacíos entre bloques div consecutivos dentro de <pre>
    const contenedoresPre = document.querySelectorAll("pre");
    contenedoresPre.forEach(pre => {
      let htmlPre = pre.innerHTML;
      
      // Elimina espacios entre etiquetas de cierre y apertura (><)
      htmlPre = htmlPre.replace(/>\s+</g, '><');
      
      // Elimina el salto de línea sobrante justo DESPUÉS de un </div> cuando sigue texto suelto
      htmlPre = htmlPre.replace(/(<\/div>)\s*[\r\n]+\s*/gi, '$1');

      pre.innerHTML = htmlPre;
    });

    // 4. Elimina el salto de línea inicial justo después de la etiqueta de apertura en elementos [pre_x], [pre0] o similares
    const elementosPreX = document.querySelectorAll("[pre_x], [pre0]");
    elementosPreX.forEach(el => {
      el.innerHTML = el.innerHTML.replace(/^\s*[\r\n]+/, "");
    });
  }

  // Comprueba el estado de carga del documento para ejecutar la función en el momento adecuado
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", procesarEspacios);
  } else {
    procesarEspacios();
  }
})();






/* 🟧🟥🟧🟥🟧🟥 SUMMARY "SMR9" - SUMMARY "SMR9" 🟧🟥🟧🟥🟧🟥 */
/* 🟧🟥🟧🟥🟧🟥 SUMMARY "SMR9" - SUMMARY "SMR9" 🟧🟥🟧🟥🟧🟥 */
/* 🟧🟥🟧🟥🟧🟥 SUMMARY "SMR9" - SUMMARY "SMR9" 🟧🟥🟧🟥🟧🟥 */

// ETIQUETA SUMMARY CON "smr9" EN BORDE INFERIOR DCHO y CONTRACCIÓN C. CLIC/TAP
function initSmr9Labels() {

    document.querySelectorAll("summary[smr9]").forEach(summary => {

        const details = summary.parentElement;
        if (!details || details.querySelector(".smr9-label")) return;

        const label = document.createElement("div");
        label.className = "smr9-label";
        label.textContent = "▲ " + summary.textContent.trim();

        label.onclick = function(e) {

            e.preventDefault();
            e.stopPropagation();

            const wasOpen = details.open;
            const start = details.offsetHeight;

            if (wasOpen) {

                details.style.height = start + "px";
                details.style.overflow = "hidden";

                requestAnimationFrame(() => {

                    details.open = false;

                    const end = summary.offsetHeight;

                    details.style.height = start + "px";

                    requestAnimationFrame(() => {
                        details.style.height = end + "px";
                    });

                });

            } else {

                details.open = true;

                const end = details.scrollHeight;

                details.style.height = summary.offsetHeight + "px";
                details.style.overflow = "hidden";

                requestAnimationFrame(() => {
                    details.style.height = end + "px";
                });

            }

            const onEnd = () => {

                details.style.height = "";
                details.style.overflow = "";

                if (wasOpen) {
                    summary.scrollIntoView({
                        behavior: "instant",
                        block: "start"
                    });
                }

                details.removeEventListener("transitionend", onEnd);
            };

            details.addEventListener("transitionend", onEnd);

        };

        details.appendChild(label);

    });

}

document.readyState === "complete"
    ? initSmr9Labels()
    : window.addEventListener("load", initSmr9Labels);

/* 🟧🟥🟧🟥🟧🟥 FINAL: SUMMARY "SMR9" - SUMMARY "SMR9" 🟧🟥🟧🟥🟧🟥 */
/* 🟧🟥🟧🟥🟧🟥 FINAL: SUMMARY "SMR9" - SUMMARY "SMR9" 🟧🟥🟧🟥🟧🟥 */
/* 🟧🟥🟧🟥🟧🟥 FINAL: SUMMARY "SMR9" - SUMMARY "SMR9" 🟧🟥🟧🟥🟧🟥 */

