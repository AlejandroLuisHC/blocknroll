# Fuentes locales

- **Feast of Flesh BB**: archivos existentes del proyecto, reservados para marca y firmas fijas. No contienen las vocales acentuadas necesarias para español y catalán.
- **Big Shoulders Display Bold** para titulares en mayúsculas. [WOFF2 original de XO Type Co](https://github.com/xotypeco/big_shoulders/blob/8ba99c9e347396d828b263b8b818269cb99eb27c/Big-Shoulders/fonts/webfonts/BigShouldersDisplay-Bold.woff2). [Licencia OFL](BigShouldersDisplay-OFL.txt).
- **JetBrains Mono Bold** para fechas, horas, tarifas, etiquetas y categorías. [WOFF2 original de JetBrains](https://github.com/JetBrains/JetBrainsMono/blob/19371302b95d218af43299bce79ddbddd0bc364d/fonts/webfonts/JetBrainsMono-Bold.woff2). [Licencia OFL](JetBrainsMono-OFL.txt).
- **Barlow Regular y SemiBold** para párrafos y controles. [Licencia OFL](Barlow-OFL.txt).

Las dos variantes Bold se declaran con peso CSS 700. Ambas incluyen ÁÉÍÓÚ, ÀÈÒ, ÏÜ, ÑÇ, sus minúsculas y el punto volado. Las traducciones conservan la ortografía original.

El HTML precarga Feast of Flesh, Big Shoulders Display y las dos caras de Barlow. Regular y SemiBold se sirven en WOFF2 con los TTF originales como respaldo. JetBrains Mono se solicita al usarse. Todas las fuentes se sirven desde el propio sitio.

Las reservas locales de `src/styles/global/font-fallbacks.css` ajustan ancho, ascendente, descendente e interlineado. Se calcularon con las métricas de estos archivos y el texto publicado en español, catalán e inglés. Arial/Arial Narrow cubren sistemas que las incluyen; Roboto cubre dispositivos Android que permiten resolver esas fuentes locales. Las familias genéricas siguen disponibles si no existen. Las reservas no descargan fuentes adicionales y son aproximaciones para textos nuevos.

La entradilla de portada mide 18.645em en escritorio y 20.34em en móvil. Así conserva el equivalente a 33 y 36 caracteres de Barlow sin depender del ancho del cero en la fuente de reserva.

Para regenerar los WOFF2 de Barlow, ejecuta `python scripts/prepare-fonts.py` con `fonttools[woff]`. El script comprueba la cobertura y el espaciado. Para recalcular las reservas, pasa `--arial-dir` con el directorio de fuentes del sistema y `--roboto` con la [referencia oficial de Roboto](https://github.com/google/fonts/tree/main/ofl/roboto). Las fuentes del sistema se usan localmente en el navegador.
