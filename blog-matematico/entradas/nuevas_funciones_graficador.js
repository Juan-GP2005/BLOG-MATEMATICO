contenidoEntrada = `
<style>
    /* Estilos propios de esta entrada: las matrices se dibujan con tablas HTML */
    .mx-entrada > h2:first-child { margin-top: 0; }

    /* Fila de matrices y signos; si no caben, bajan al siguiente renglón */
    .mx-flujo { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; margin: 16px 0; }

    /* Una matriz = tabla con corchetes a los lados */
    .mx-m { display: inline-table; border-collapse: separate; border-spacing: 0; margin: 0;
            border-left: 3px solid #8a1c22; border-right: 3px solid #8a1c22; border-radius: 8px; }
    .mx-m td { padding: 4px 10px; text-align: center; min-width: 1.5em;
               font-family: Georgia, 'Times New Roman', serif; font-size: 19px; line-height: 1.3; }
    .mx-expr td { font-size: 16px; padding: 4px 8px; }
    .mx-aum td { font-size: 18px; padding: 3px 7px; }
    .mx-barras { border-radius: 0; }

    /* Colores: rosa = renglón, ámbar = columna o pivote, verde = resultado */
    .mx-m td.mx-f { background-color: #fbe3e1; }
    .mx-m td.mx-c { background-color: #ffe6b0; }
    .mx-m td.mx-r { background-color: #d6efdc; }
    .mx-m td.mx-pv { background-color: #ffe6b0; font-weight: bold; }
    .mx-m td.mx-sep { border-left: 2px dashed #8a1c22; }

    .mx-op, .mx-etq { font-family: Georgia, 'Times New Roman', serif; color: #8a1c22; font-weight: bold; }
    .mx-op { font-size: 24px; }
    .mx-etq { font-size: 20px; }

    /* Cuadros de aviso */
    .mx-regla, .mx-ojo { padding: 12px 16px; margin: 16px 0; border-radius: 0 6px 6px 0; }
    .mx-regla { background-color: #fbe3e1; border-left: 4px solid #b3202a; }
    .mx-ojo { background-color: #fff3d6; border-left: 4px solid #d99a00; }
    .mx-regla p, .mx-ojo p { margin: 0 0 0.5em; }
    .mx-regla p:last-child, .mx-ojo p:last-child { margin-bottom: 0; }

    /* Tarjetas para pasos y cálculos: 3 por renglón en pantallas grandes, 1 en el celular */
    .mx-cuadricula { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; margin: 16px 0; }
    .mx-tarjeta { background-color: #fbf3f1; border: 1px solid #e3c7c5; border-radius: 6px; padding: 12px 14px; overflow-x: auto; }
    .mx-tarjeta p { margin: 0 0 8px; }
    .mx-tarjeta p.mx-titulo { font-weight: bold; color: #8a1c22; }
    .mx-calc { font-family: Georgia, 'Times New Roman', serif; font-size: 17px; }

    /* Enlace con forma de botón para abrir el graficador */
    .mx-boton { display: inline-block; background-color: #8a1c22; color: #fff4f2; text-decoration: none;
                font-weight: bold; padding: 8px 16px; border-radius: 4px; }
    .mx-boton:hover, .mx-boton:focus-visible { background-color: #b3202a; color: #fff4f2; }

    /* Bloque de código para la consola del navegador */
    .mx-codigo { background-color: #2a1416; color: #fff4f2; padding: 12px 14px; border-radius: 6px; margin: 12px 0;
                 font-family: Consolas, monospace; font-size: 15px; line-height: 1.5; overflow-x: auto; }

    /* Plano cartesiano (SVG) */
    .mx-plano { display: block; width: 100%; max-width: 300px; height: auto; margin: 16px auto; }

    /* Tablas de resumen */
    .mx-scroll { overflow-x: auto; margin: 16px 0; }
    .mx-tabla { border-collapse: collapse; width: 100%; font-size: 16px; line-height: 1.5; }
    .mx-tabla > tbody > tr > th, .mx-tabla > tbody > tr > td { border: 1px solid #e3c7c5; padding: 8px 10px; text-align: left; vertical-align: top; }
    .mx-tabla > tbody > tr > th { background-color: #8a1c22; color: #fff4f2; }

    @media (max-width: 640px) {
        .mx-m td { padding: 3px 6px; font-size: 17px; }
        .mx-expr td { font-size: 14px; padding: 3px 5px; }
        .mx-aum td { font-size: 16px; padding: 3px 5px; }
        .mx-op { font-size: 20px; }
        .mx-flujo { gap: 8px 8px; }
    }
</style>

<section class="mx-entrada">
    <!-- Encabezado principal de la entrada -->
    <h2>Nuevas funciones del graficador</h2>
    <p>El graficador de matrices ya puede <strong>transformar un punto con una matriz 2 × 2</strong>, <strong>calcular determinantes</strong>, <strong>resolver sistemas con Gauss-Jordan</strong> y <strong>calcular la inversa</strong> de una matriz. En esta entrada se explica cada función con un ejemplo paso a paso y se indica cómo probarla. Si quieres repasar primero la teoría, está en <a href="entrada.html?id=operaciones-matrices">Cómo resolver operaciones con matrices</a>.</p>
    <p><a class="mx-boton" href="graficador.html" target="_blank" rel="noopener">Abrir el graficador</a></p>
    <hr>

    <!-- ========================================== -->
    <!-- ANTES DE EMPEZAR: cargar una matriz        -->
    <!-- ========================================== -->
    <h2>Antes de empezar: cargar una matriz</h2>
    <p>En el graficador cada número de la matriz es un pixel (0 = negro, 255 = blanco). Para probar los ejemplos de esta entrada:</p>
    <ol>
        <li><strong>Abre el graficador</strong> con el botón de arriba (se abre en otra pestaña para que puedas seguir leyendo).</li>
        <li><strong>Despliega «Editor de texto»</strong> y pega la matriz: un renglón por línea y los números separados por espacios.</li>
        <li><strong>Pulsa «Cargar matriz del editor».</strong> La primera matriz se carga en A y la segunda en B.</li>
        <li><strong>Elige la operación</strong> en la sección «Operaciones», en el panel de la matriz A.</li>
    </ol>
    <div class="mx-ojo">
        <p><strong>Ojo:</strong> solo caben dos matrices. Si ya tienes cargadas A y B, pulsa «Poner A en blanco» o cierra la pestaña B con la ×.</p>
        <p>Los valores menores que 0 o mayores que 255 se dibujan como negro o blanco, pero las operaciones usan el número real. Marca «Valores» para ver los números dentro de cada pixel (en matrices pequeñas).</p>
    </div>
    <hr>

    <!-- ========================================== -->
    <!-- SECCIÓN 1: Transformar un punto            -->
    <!-- ========================================== -->
    <h2>1. Transformar un punto con una matriz 2 × 2</h2>

    <p>Un punto (x, y) se escribe como una columna y se multiplica por la matriz T, renglón por columna. El resultado es el punto transformado (x′, y′):</p>
    <div class="mx-regla">
        <p><strong>Regla:</strong> x′ = T<sub>11</sub> · x + T<sub>12</sub> · y &nbsp;&nbsp;y&nbsp;&nbsp; y′ = T<sub>21</sub> · x + T<sub>22</sub> · y</p>
    </div>

    <h3>Procedimiento</h3>
    <p>1. <strong>Escribir la matriz T y el punto (x, y) como columna.</strong></p>
    <p>2. <strong>Calcular x′</strong> multiplicando el renglón 1 de T por la columna (x, y).</p>
    <p>3. <strong>Calcular y′</strong> multiplicando el renglón 2 de T por la columna (x, y).</p>

    <h3>Ejemplo</h3>
    <p><strong>Transformar el punto</strong> (2, 1) con T = (0 −1 ; 1 0)</p>
    <div class="mx-flujo">
        <table class="mx-m"><tr><td>0</td><td>−1</td></tr><tr><td>1</td><td>0</td></tr></table>
        <span class="mx-op">·</span>
        <table class="mx-m"><tr><td>2</td></tr><tr><td>1</td></tr></table>
        <span class="mx-op">=</span>
        <table class="mx-m mx-expr"><tr><td>0·2 + (−1)·1</td></tr><tr><td>1·2 + 0·1</td></tr></table>
        <span class="mx-op">=</span>
        <table class="mx-m"><tr><td class="mx-r">−1</td></tr><tr><td class="mx-r">2</td></tr></table>
    </div>
    <p><strong>Resultado</strong>: el punto (2, 1) pasa a (−1, 2). Esta matriz <strong>gira los puntos 90° en sentido contrario a las manecillas del reloj</strong>, como se ve en el plano:</p>

    <svg class="mx-plano" viewBox="0 0 260 260" role="img" aria-label="Plano cartesiano: el punto (2, 1) gira 90 grados y llega a (−1, 2)">
        <defs>
            <marker id="mx-punta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#b3202a"></path>
            </marker>
        </defs>
        <!-- Cuadrícula: una línea por unidad -->
        <g stroke="#e3c7c5" stroke-width="1">
            <line x1="10" y1="10" x2="10" y2="250"></line><line x1="50" y1="10" x2="50" y2="250"></line>
            <line x1="90" y1="10" x2="90" y2="250"></line><line x1="170" y1="10" x2="170" y2="250"></line>
            <line x1="210" y1="10" x2="210" y2="250"></line><line x1="250" y1="10" x2="250" y2="250"></line>
            <line x1="10" y1="10" x2="250" y2="10"></line><line x1="10" y1="50" x2="250" y2="50"></line>
            <line x1="10" y1="90" x2="250" y2="90"></line><line x1="10" y1="170" x2="250" y2="170"></line>
            <line x1="10" y1="210" x2="250" y2="210"></line><line x1="10" y1="250" x2="250" y2="250"></line>
        </g>
        <!-- Ejes -->
        <g stroke="#8a1c22" stroke-width="2">
            <line x1="10" y1="130" x2="250" y2="130"></line>
            <line x1="130" y1="10" x2="130" y2="250"></line>
        </g>
        <g font-family="Georgia, serif" font-size="12" fill="#6b4a4c">
            <text x="252" y="124" text-anchor="end">x</text>
            <text x="136" y="20">y</text>
            <text x="90" y="145" text-anchor="middle">−1</text>
            <text x="170" y="145" text-anchor="middle">1</text>
            <text x="210" y="145" text-anchor="middle">2</text>
            <text x="124" y="94" text-anchor="end">1</text>
            <text x="124" y="54" text-anchor="end">2</text>
        </g>
        <!-- Vectores desde el origen hasta P (2, 1) y P' (−1, 2) -->
        <line x1="130" y1="130" x2="210" y2="90" stroke="#8a1c22" stroke-width="3"></line>
        <line x1="130" y1="130" x2="90" y2="50" stroke="#b3202a" stroke-width="3"></line>
        <!-- Giro de 90 grados -->
        <path d="M 210 90 A 89.44 89.44 0 0 0 90 50" fill="none" stroke="#b3202a" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#mx-punta)"></path>
        <circle cx="210" cy="90" r="5" fill="#8a1c22"></circle>
        <circle cx="90" cy="50" r="5" fill="#b3202a"></circle>
        <g font-family="Georgia, serif" font-size="12" font-weight="bold">
            <text x="214" y="108" fill="#8a1c22">P(2, 1)</text>
            <text x="82" y="66" text-anchor="end" fill="#b3202a">P′(−1, 2)</text>
            <text x="162" y="32" text-anchor="middle" fill="#b3202a">90°</text>
        </g>
    </svg>

    <p>Otras matrices 2 × 2 producen otros efectos. Con el mismo punto (2, 1):</p>
    <div class="mx-scroll">
        <table class="mx-tabla">
            <tr><th>Matriz T</th><th>Efecto</th><th>(2, 1) pasa a</th><th>|T|</th></tr>
            <tr>
                <td><table class="mx-m mx-expr"><tr><td>2</td><td>0</td></tr><tr><td>0</td><td>2</td></tr></table></td>
                <td>Amplía al doble</td><td>(4, 2)</td><td>4</td>
            </tr>
            <tr>
                <td><table class="mx-m mx-expr"><tr><td>1</td><td>0</td></tr><tr><td>0</td><td>−1</td></tr></table></td>
                <td>Refleja respecto al eje x</td><td>(2, −1)</td><td>−1</td>
            </tr>
            <tr>
                <td><table class="mx-m mx-expr"><tr><td>0</td><td>−1</td></tr><tr><td>1</td><td>0</td></tr></table></td>
                <td>Gira 90° (antihorario)</td><td>(−1, 2)</td><td>1</td>
            </tr>
            <tr>
                <td><table class="mx-m mx-expr"><tr><td>1</td><td>1</td></tr><tr><td>0</td><td>1</td></tr></table></td>
                <td>Inclina horizontalmente (cizalla)</td><td>(3, 1)</td><td>1</td>
            </tr>
        </table>
    </div>
    <p><strong>Observación</strong>: la última columna ya usa el determinante, que se explica en la siguiente sección. |T| dice por cuánto se multiplica el área de las figuras (la ampliación al doble multiplica el área por 4). Si es negativo, la figura se refleja.</p>

    <h3>Pruébalo en el graficador</h3>
    <p>La función <strong>transformar(x, y, T)</strong> todavía no tiene botón en la página; se prueba desde la consola del navegador. Abre el <a href="graficador.html" target="_blank" rel="noopener">graficador</a>, presiona <strong>F12</strong>, entra a la pestaña <strong>Consola</strong>, escribe estas líneas y presiona Enter:</p>
<pre class="mx-codigo">transformar(2, 1, [[0, -1], [1, 0]])
// regresa [-1, 2]

transformar(2, 1, [[1, 0], [0, -1]])
// regresa [2, -1]</pre>
    <hr>

    <!-- ========================================== -->
    <!-- SECCIÓN 2: Determinantes                   -->
    <!-- ========================================== -->
    <h2>2. Calcular determinantes</h2>

    <p>El determinante |A| es un número que solo existe para matrices <strong>cuadradas</strong>. En una matriz 2 × 2 es el producto de la diagonal principal menos el producto de la otra diagonal: |A| = a · d − b · c. En las matrices más grandes se calcula por cofactores.</p>

    <h3>Procedimiento</h3>
    <p>1. <strong>Verificar que la matriz sea cuadrada.</strong></p>
    <p>2. <strong>Si es 2 × 2</strong>, calcular a · d − b · c.</p>
    <p>3. <strong>Si es más grande</strong>, recorrer el primer renglón: cada elemento se multiplica por el determinante de su menor y por el signo + − + − … y se suman los resultados.</p>

    <h3>Ejemplo</h3>
    <p><strong>Calcular</strong> |A| de A = (3 2 ; 1 4)</p>
    <div class="mx-flujo">
        <span class="mx-etq">|A| =</span>
        <table class="mx-m mx-barras">
            <tr><td class="mx-f">3</td><td class="mx-c">2</td></tr>
            <tr><td class="mx-c">1</td><td class="mx-f">4</td></tr>
        </table>
        <span class="mx-op">=</span>
        <span class="mx-calc">3 · 4 − 2 · 1 = 12 − 2 = <strong>10</strong></span>
    </div>

    <h3>Pruébalo en el graficador</h3>
    <ol>
        <li>En el <a href="graficador.html" target="_blank" rel="noopener">graficador</a>, pega en el «Editor de texto» esta matriz y pulsa «Cargar matriz del editor»:
<pre class="mx-codigo">3 2
1 4</pre></li>
        <li>En «Operaciones», panel «Matriz A», pulsa el enlace <strong>Determinante</strong>.</li>
        <li>A la derecha del enlace aparece <strong>= 10</strong> y el mensaje de arriba dice «|A| = 10». El determinante es un número, así que no crea pestaña de resultado.</li>
    </ol>
    <p><strong>Para una matriz de 3 × 3</strong>, prueba con la del ejemplo de la entrada anterior. Debe dar <strong>1</strong>:</p>
<pre class="mx-codigo">1 2 3
0 1 4
5 6 0</pre>

    <div class="mx-ojo">
        <p><strong>Avisos del graficador:</strong></p>
        <p>Si la matriz no es cuadrada, responde «El determinante solo existe para matrices cuadradas».</p>
        <p>Si es cuadrada pero de más de 8 × 8, avisa que el cálculo por cofactores necesitaría tantas multiplicaciones que congelaría el navegador. Por eso el límite es 8 × 8.</p>
    </div>
    <hr>

    <!-- ========================================== -->
    <!-- SECCIÓN 3: Gauss-Jordan                    -->
    <!-- ========================================== -->
    <h2>3. Resolver sistemas con Gauss-Jordan</h2>

    <p>La función <strong>gaussJordan</strong> recibe la <strong>matriz aumentada</strong> del sistema y regresa la solución como una lista [x, y, …]. Para cada columna convierte el pivote en 1 (dividiendo su renglón) y hace ceros arriba y abajo de él; si el pivote es 0, intercambia renglones.</p>

    <h3>Procedimiento</h3>
    <p>1. <strong>Escribir la matriz aumentada</strong> [A | B].</p>
    <p>2. <strong>Dividir el renglón del pivote entre el pivote</strong> para obtener un 1.</p>
    <p>3. <strong>Restar múltiplos de ese renglón a los demás</strong> para hacer ceros en la columna.</p>
    <p>4. <strong>Repetir con la siguiente columna</strong> y leer la solución en la última columna.</p>

    <h3>Ejemplo</h3>
    <p><strong>Resolver el sistema</strong>:</p>
    <div class="mx-calc">
        <p>2x + y = 5<br>x − y = 1</p>
    </div>

    <div class="mx-cuadricula">
        <div class="mx-tarjeta">
            <p class="mx-titulo">Matriz aumentada</p>
            <table class="mx-m mx-aum">
                <tr><td>2</td><td>1</td><td class="mx-sep">5</td></tr>
                <tr><td>1</td><td>−1</td><td class="mx-sep">1</td></tr>
            </table>
        </div>
        <div class="mx-tarjeta">
            <p class="mx-titulo">Paso 1: pivote a 1</p>
            <p class="mx-calc">R<sub>1</sub> → R<sub>1</sub> ÷ 2</p>
            <table class="mx-m mx-aum">
                <tr><td class="mx-pv">1</td><td>1/2</td><td class="mx-sep">5/2</td></tr>
                <tr><td>1</td><td>−1</td><td class="mx-sep">1</td></tr>
            </table>
        </div>
        <div class="mx-tarjeta">
            <p class="mx-titulo">Paso 2: cero debajo del pivote</p>
            <p class="mx-calc">R<sub>2</sub> → R<sub>2</sub> − R<sub>1</sub></p>
            <table class="mx-m mx-aum">
                <tr><td class="mx-pv">1</td><td>1/2</td><td class="mx-sep">5/2</td></tr>
                <tr><td>0</td><td>−3/2</td><td class="mx-sep">−3/2</td></tr>
            </table>
        </div>
        <div class="mx-tarjeta">
            <p class="mx-titulo">Paso 3: segundo pivote a 1</p>
            <p class="mx-calc">R<sub>2</sub> → R<sub>2</sub> ÷ (−3/2)</p>
            <table class="mx-m mx-aum">
                <tr><td>1</td><td>1/2</td><td class="mx-sep">5/2</td></tr>
                <tr><td>0</td><td class="mx-pv">1</td><td class="mx-sep">1</td></tr>
            </table>
        </div>
        <div class="mx-tarjeta">
            <p class="mx-titulo">Paso 4: cero arriba del pivote</p>
            <p class="mx-calc">R<sub>1</sub> → R<sub>1</sub> − (1/2)R<sub>2</sub></p>
            <table class="mx-m mx-aum">
                <tr><td>1</td><td>0</td><td class="mx-sep mx-r">2</td></tr>
                <tr><td>0</td><td class="mx-pv">1</td><td class="mx-sep mx-r">1</td></tr>
            </table>
        </div>
    </div>
    <p><strong>Resultado</strong>: x = 2 y y = 1.</p>
    <p><strong>Comprobación</strong>: 2(2) + 1 = 5 y 2 − 1 = 1. Las dos ecuaciones se cumplen.</p>

    <h3>Pruébalo en el graficador</h3>
    <p>Igual que la transformación, <strong>gaussJordan</strong> se prueba desde la consola (F12) del <a href="graficador.html" target="_blank" rel="noopener">graficador</a>. Se escribe la matriz aumentada, un renglón por cada ecuación:</p>
<pre class="mx-codigo">gaussJordan([[2, 1, 5], [1, -1, 1]])
// regresa [2, 1]   (x = 2, y = 1)</pre>
    <div class="mx-ojo">
        <p><strong>Cuando no hay solución única:</strong> con gaussJordan([[1, 2, 3], [2, 4, 6]]) la segunda ecuación es el doble de la primera, así que en la columna 2 no se encuentra pivote y la función lanza el error «El sistema no tiene solución única: no hay pivote en la columna 2».</p>
    </div>
    <hr>

    <!-- ========================================== -->
    <!-- SECCIÓN 4: Inversa                         -->
    <!-- ========================================== -->
    <h2>4. Calcular la inversa de una matriz</h2>

    <p>La inversa A<sup>−1</sup> se calcula con Gauss-Jordan sobre la matriz [A | I]: se hacen las operaciones entre renglones hasta que la parte izquierda se convierte en la identidad I. Lo que queda a la derecha es A<sup>−1</sup>. Solo existe si A es cuadrada y |A| ≠ 0; si en alguna columna no se puede encontrar pivote, el determinante es 0 y no hay inversa.</p>

    <h3>Procedimiento</h3>
    <p>1. <strong>Armar [A | I]</strong>, con la identidad del mismo tamaño a la derecha.</p>
    <p>2. <strong>Aplicar Gauss-Jordan</strong> columna por columna (pivote a 1 y ceros arriba y abajo).</p>
    <p>3. <strong>Leer A<sup>−1</sup> en la mitad derecha.</strong></p>

    <h3>Ejemplo</h3>
    <p><strong>Calcular la inversa de</strong> A = (2 1 ; 5 3). Su determinante es 2·3 − 1·5 = 1, así que sí existe.</p>

    <div class="mx-cuadricula">
        <div class="mx-tarjeta">
            <p class="mx-titulo">Matriz [A | I]</p>
            <table class="mx-m mx-aum">
                <tr><td>2</td><td>1</td><td class="mx-sep">1</td><td>0</td></tr>
                <tr><td>5</td><td>3</td><td class="mx-sep">0</td><td>1</td></tr>
            </table>
        </div>
        <div class="mx-tarjeta">
            <p class="mx-titulo">Paso 1: pivote a 1</p>
            <p class="mx-calc">R<sub>1</sub> → R<sub>1</sub> ÷ 2</p>
            <table class="mx-m mx-aum">
                <tr><td class="mx-pv">1</td><td>1/2</td><td class="mx-sep">1/2</td><td>0</td></tr>
                <tr><td>5</td><td>3</td><td class="mx-sep">0</td><td>1</td></tr>
            </table>
        </div>
        <div class="mx-tarjeta">
            <p class="mx-titulo">Paso 2: cero debajo del pivote</p>
            <p class="mx-calc">R<sub>2</sub> → R<sub>2</sub> − 5R<sub>1</sub></p>
            <table class="mx-m mx-aum">
                <tr><td class="mx-pv">1</td><td>1/2</td><td class="mx-sep">1/2</td><td>0</td></tr>
                <tr><td>0</td><td>1/2</td><td class="mx-sep">−5/2</td><td>1</td></tr>
            </table>
        </div>
        <div class="mx-tarjeta">
            <p class="mx-titulo">Paso 3: segundo pivote a 1</p>
            <p class="mx-calc">R<sub>2</sub> → R<sub>2</sub> · 2</p>
            <table class="mx-m mx-aum">
                <tr><td>1</td><td>1/2</td><td class="mx-sep">1/2</td><td>0</td></tr>
                <tr><td>0</td><td class="mx-pv">1</td><td class="mx-sep">−5</td><td>2</td></tr>
            </table>
        </div>
        <div class="mx-tarjeta">
            <p class="mx-titulo">Paso 4: cero arriba del pivote</p>
            <p class="mx-calc">R<sub>1</sub> → R<sub>1</sub> − (1/2)R<sub>2</sub></p>
            <table class="mx-m mx-aum">
                <tr><td>1</td><td>0</td><td class="mx-sep mx-r">3</td><td class="mx-r">−1</td></tr>
                <tr><td>0</td><td class="mx-pv">1</td><td class="mx-sep mx-r">−5</td><td class="mx-r">2</td></tr>
            </table>
        </div>
    </div>

    <div class="mx-flujo">
        <span class="mx-etq">A<sup>−1</sup> =</span>
        <table class="mx-m"><tr><td>3</td><td>−1</td></tr><tr><td>−5</td><td>2</td></tr></table>
    </div>
    <p><strong>Comprobación con A · A<sup>−1</sup> = I</strong>: 2·3 + 1·(−5) = 1; 2·(−1) + 1·2 = 0; 5·3 + 3·(−5) = 0; 5·(−1) + 3·2 = 1. El resultado es la identidad.</p>

    <h3>Pruébalo en el graficador</h3>
    <ol>
        <li>En el <a href="graficador.html" target="_blank" rel="noopener">graficador</a>, carga esta matriz con el «Editor de texto»:
<pre class="mx-codigo">2 1
5 3</pre></li>
        <li>En «Operaciones», panel «Matriz A», pulsa <strong>Inversa</strong>. Aparece la pestaña <strong>Resultado</strong> con A⁻¹ (inversa).</li>
        <li>Marca <strong>Valores</strong> en «Mostrar» para leer los números: 3, −1, −5 y 2. Los negativos se dibujan en negro, pero el número es correcto.</li>
        <li><strong>Para comprobarla</strong>, con la pestaña Resultado activa pulsa «Copiar al editor» y luego «Cargar matriz del editor»: la inversa queda en B. En «Matriz resultante» pulsa <strong>Producto A · B</strong> y deberás obtener la identidad (1 0 ; 0 1).</li>
    </ol>
    <div class="mx-ojo">
        <p><strong>Cuando no hay inversa:</strong> carga la matriz (2 4 ; 1 2) y pulsa Inversa. Su determinante es 0, así que el graficador responde «A no tiene inversa: su determinante es 0». Si la matriz no es cuadrada, el mensaje es «La inversa solo existe para matrices cuadradas».</p>
    </div>
    <hr>

    <!-- ========================================== -->
    <!-- RESUMEN                                    -->
    <!-- ========================================== -->
    <h2>Resumen: qué función probar y dónde</h2>
    <div class="mx-scroll">
        <table class="mx-tabla">
            <tr><th>Función</th><th>Qué hace</th><th>Cómo probarla</th></tr>
            <tr><td>Transformar un punto</td><td>Aplica una matriz 2 × 2 a un punto (x, y)</td><td>Consola: transformar(x, y, T)</td></tr>
            <tr><td>Determinante</td><td>Calcula |A| de una matriz cuadrada (hasta 8 × 8)</td><td>Enlace «Determinante» de la matriz A o B</td></tr>
            <tr><td>Gauss-Jordan</td><td>Resuelve un sistema a partir de su matriz aumentada</td><td>Consola: gaussJordan(aumentada)</td></tr>
            <tr><td>Inversa</td><td>Calcula A⁻¹ si existe</td><td>Enlace «Inversa» de la matriz A o B</td></tr>
        </table>
    </div>
    <p><a class="mx-boton" href="graficador.html" target="_blank" rel="noopener">Abrir el graficador</a></p>
</section>
`;
