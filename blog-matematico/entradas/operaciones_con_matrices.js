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

    /* Etiquetas de tamaño (orden) de las matrices */
    .mx-dim { display: inline-block; padding: 6px 12px; border: 2px solid #8a1c22; border-radius: 6px;
              background-color: #fffefb; font-family: Georgia, 'Times New Roman', serif; font-size: 19px; }
    .mx-ig { background-color: #ffe6b0; padding: 0 5px; border-radius: 3px; }

    /* Tabla de resumen */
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
    <h2>Operaciones con matrices explicadas</h2>
    <p>En esta entrada se explican, paso a paso y con ejemplos numéricos, la suma, la resta, la multiplicación por un escalar, la transpuesta, la multiplicación de matrices, el método de Gauss-Jordan, el determinante y la matriz inversa. Cada operación incluye su procedimiento, un ejemplo y la condición que debe cumplirse para poder hacerla.</p>
    <hr>

    <!-- ========================================== -->
    <!-- ANTES DE EMPEZAR: ¿Qué es una matriz?      -->
    <!-- ========================================== -->
    <h2>Antes de empezar: ¿qué es una matriz?</h2>
    <p>Una <strong>matriz</strong> es un arreglo rectangular de números acomodados en <strong>renglones</strong> (en horizontal) y <strong>columnas</strong> (en vertical). Su <strong>orden</strong> se escribe m × n: m renglones y n columnas. Cada número es un <strong>elemento</strong> y se nombra con su renglón y su columna: a<sub>23</sub> es el elemento del renglón 2 y la columna 3.</p>

    <div class="mx-flujo">
        <span class="mx-etq">A =</span>
        <table class="mx-m">
            <tr><td>2</td><td>5</td><td>1</td></tr>
            <tr><td>0</td><td>−3</td><td class="mx-r">4</td></tr>
        </table>
        <span>orden <strong>2 × 3</strong>, y a<sub>23</sub> = 4 (en verde)</span>
    </div>

    <p>En las secciones 1 a 4 usaremos estas dos matrices, las dos de orden 2 × 3:</p>
    <div class="mx-flujo">
        <span class="mx-etq">A =</span>
        <table class="mx-m">
            <tr><td>2</td><td>5</td><td>1</td></tr>
            <tr><td>0</td><td>−3</td><td>4</td></tr>
        </table>
        <span class="mx-etq">B =</span>
        <table class="mx-m">
            <tr><td>1</td><td>−2</td><td>6</td></tr>
            <tr><td>7</td><td>3</td><td>−1</td></tr>
        </table>
    </div>
    <hr>

    <!-- ========================================== -->
    <!-- SECCIÓN 1: Suma de matrices                -->
    <!-- ========================================== -->
    <h2>1. Suma de matrices</h2>

    <p>Para sumar dos matrices deben cumplirse las siguientes características:</p>
    <ul>
        <li><strong>Mismo tamaño:</strong> las dos matrices tienen el mismo orden (los mismos renglones y las mismas columnas).</li>
        <li><strong>Misma posición:</strong> solo se suman los elementos que ocupan la misma posición.</li>
        <li><strong>Resultado:</strong> es una matriz del mismo orden que las originales.</li>
    </ul>

    <div class="mx-regla">
        <p><strong>Regla:</strong> c<sub>ij</sub> = a<sub>ij</sub> + b<sub>ij</sub></p>
    </div>

    <h3>Procedimiento</h3>
    <p>1. <strong>Verificar que A y B tengan el mismo orden.</strong></p>
    <p>2. <strong>Sumar cada elemento de A con el elemento de B que está en su misma posición.</strong></p>
    <p>3. <strong>Escribir cada suma en esa misma posición de la matriz resultado.</strong></p>

    <h3>Ejemplo</h3>
    <p><strong>Calcular</strong>: A + B</p>
    <div class="mx-flujo">
        <table class="mx-m"><tr><td>2</td><td>5</td><td>1</td></tr><tr><td>0</td><td>−3</td><td>4</td></tr></table>
        <span class="mx-op">+</span>
        <table class="mx-m"><tr><td>1</td><td>−2</td><td>6</td></tr><tr><td>7</td><td>3</td><td>−1</td></tr></table>
        <span class="mx-op">=</span>
        <table class="mx-m mx-expr"><tr><td>2 + 1</td><td>5 + (−2)</td><td>1 + 6</td></tr><tr><td>0 + 7</td><td>(−3) + 3</td><td>4 + (−1)</td></tr></table>
        <span class="mx-op">=</span>
        <table class="mx-m"><tr><td>3</td><td>3</td><td>7</td></tr><tr><td>7</td><td>0</td><td>3</td></tr></table>
    </div>
    <p><strong>Resultado</strong>: A + B es de orden 2 × 3, igual que A y B.</p>

    <div class="mx-ojo">
        <p><strong>Ojo:</strong> si los órdenes son distintos, la suma no existe. Por ejemplo, una matriz de 2 × 2 no se puede sumar con A (de 2 × 3): la tercera columna de A se quedaría sin pareja.</p>
    </div>
    <hr>

    <!-- ========================================== -->
    <!-- SECCIÓN 2: Resta de matrices               -->
    <!-- ========================================== -->
    <h2>2. Resta de matrices</h2>

    <p>La resta tiene la misma condición que la suma (mismo orden) y se hace elemento por elemento:</p>
    <div class="mx-regla">
        <p><strong>Regla:</strong> c<sub>ij</sub> = a<sub>ij</sub> − b<sub>ij</sub></p>
    </div>

    <h3>Procedimiento</h3>
    <p>1. <strong>Verificar que A y B tengan el mismo orden.</strong></p>
    <p>2. <strong>Al elemento de A restarle el elemento de B de su misma posición</strong> (cuidado con los signos negativos).</p>

    <h3>Ejemplo</h3>
    <p><strong>Calcular</strong>: A − B</p>
    <div class="mx-flujo">
        <table class="mx-m"><tr><td>2</td><td>5</td><td>1</td></tr><tr><td>0</td><td>−3</td><td>4</td></tr></table>
        <span class="mx-op">−</span>
        <table class="mx-m"><tr><td>1</td><td>−2</td><td>6</td></tr><tr><td>7</td><td>3</td><td>−1</td></tr></table>
        <span class="mx-op">=</span>
        <table class="mx-m mx-expr"><tr><td>2 − 1</td><td>5 − (−2)</td><td>1 − 6</td></tr><tr><td>0 − 7</td><td>(−3) − 3</td><td>4 − (−1)</td></tr></table>
        <span class="mx-op">=</span>
        <table class="mx-m"><tr><td>1</td><td>7</td><td>−5</td></tr><tr><td>−7</td><td>−6</td><td>5</td></tr></table>
    </div>

    <p><strong>El orden importa</strong>: la resta de matrices <strong>no es conmutativa</strong>. Si se invierte el orden se obtiene B − A:</p>
    <div class="mx-flujo">
        <span class="mx-etq">B − A =</span>
        <table class="mx-m"><tr><td>−1</td><td>−7</td><td>5</td></tr><tr><td>7</td><td>6</td><td>−5</td></tr></table>
    </div>
    <p><strong>Comprobación</strong>: B − A es A − B con todos los signos cambiados. Por ejemplo, en la posición (1, 2): 5 − (−2) = 7, pero (−2) − 5 = −7.</p>
    <hr>

    <!-- ========================================== -->
    <!-- SECCIÓN 3: Multiplicación por un escalar   -->
    <!-- ========================================== -->
    <h2>3. Multiplicación por un escalar</h2>

    <p>Un <strong>escalar</strong> es un número k. Multiplicarlo por una matriz significa multiplicar <strong>cada elemento</strong> por k. No hay ninguna condición de tamaño: el resultado siempre es del mismo orden que la matriz original.</p>
    <div class="mx-regla">
        <p><strong>Regla:</strong> (k · A)<sub>ij</sub> = k · a<sub>ij</sub></p>
    </div>

    <h3>Procedimiento</h3>
    <p>1. <strong>Multiplicar k por cada uno de los elementos de la matriz.</strong></p>
    <p>2. <strong>Dejar cada producto en la misma posición.</strong></p>

    <h3>Ejemplo</h3>
    <p><strong>Calcular</strong>: 3 · A</p>
    <div class="mx-flujo">
        <span class="mx-etq">3 ·</span>
        <table class="mx-m"><tr><td>2</td><td>5</td><td>1</td></tr><tr><td>0</td><td>−3</td><td>4</td></tr></table>
        <span class="mx-op">=</span>
        <table class="mx-m mx-expr"><tr><td>3·2</td><td>3·5</td><td>3·1</td></tr><tr><td>3·0</td><td>3·(−3)</td><td>3·4</td></tr></table>
        <span class="mx-op">=</span>
        <table class="mx-m"><tr><td>6</td><td>15</td><td>3</td></tr><tr><td>0</td><td>−9</td><td>12</td></tr></table>
    </div>
    <p><strong>Observación</strong>: si k es negativo, todos los signos cambian; si k = 0, todos los elementos se vuelven 0. Cuando los números de una matriz son los pixeles de una imagen, un k mayor que 1 la aclara y un k entre 0 y 1 la oscurece.</p>
    <hr>

    <!-- ========================================== -->
    <!-- SECCIÓN 4: Transpuesta                     -->
    <!-- ========================================== -->
    <h2>4. Transpuesta de una matriz</h2>

    <p>La <strong>transpuesta</strong> de A, que se escribe A<sup>T</sup>, se obtiene al convertir los renglones en columnas: el renglón 1 de A es la columna 1 de A<sup>T</sup>, el renglón 2 de A es la columna 2 de A<sup>T</sup>, y así sucesivamente. Si A es de orden m × n, entonces A<sup>T</sup> es de orden n × m.</p>
    <div class="mx-regla">
        <p><strong>Regla:</strong> (A<sup>T</sup>)<sub>ji</sub> = a<sub>ij</sub></p>
    </div>

    <h3>Procedimiento</h3>
    <p>1. <strong>Tomar el primer renglón de A y escribirlo como primera columna.</strong></p>
    <p>2. <strong>Repetir con cada renglón</strong> hasta terminar.</p>

    <h3>Ejemplo</h3>
    <p><strong>Calcular</strong>: A<sup>T</sup>  (el renglón 1 está en rosa y el renglón 2 en ámbar)</p>
    <div class="mx-flujo">
        <span class="mx-etq">A =</span>
        <table class="mx-m">
            <tr><td class="mx-f">2</td><td class="mx-f">5</td><td class="mx-f">1</td></tr>
            <tr><td class="mx-c">0</td><td class="mx-c">−3</td><td class="mx-c">4</td></tr>
        </table>
        <span class="mx-op">→</span>
        <span class="mx-etq">A<sup>T</sup> =</span>
        <table class="mx-m">
            <tr><td class="mx-f">2</td><td class="mx-c">0</td></tr>
            <tr><td class="mx-f">5</td><td class="mx-c">−3</td></tr>
            <tr><td class="mx-f">1</td><td class="mx-c">4</td></tr>
        </table>
    </div>
    <p><strong>Resultado</strong>: A es de 2 × 3 y A<sup>T</sup> es de 3 × 2. Si se transpone dos veces se regresa a la matriz original: (A<sup>T</sup>)<sup>T</sup> = A.</p>
    <hr>

    <!-- ========================================== -->
    <!-- SECCIÓN 5: Multiplicación de matrices      -->
    <!-- ========================================== -->
    <h2>5. Multiplicación de matrices</h2>

    <p>Aquí no se multiplica elemento con elemento: se multiplica <strong>renglón por columna</strong>. Para poder hacerlo se necesita una condición sobre los tamaños:</p>
    <div class="mx-regla">
        <p><strong>Condición:</strong> el número de <strong>columnas</strong> de la primera matriz debe ser igual al número de <strong>renglones</strong> de la segunda.</p>
        <p>Si M es de m × n y N es de n × p, entonces M · N es de <strong>m × p</strong>.</p>
    </div>

    <p>Para estos ejemplos usaremos otras dos matrices, M y N. Los números del centro (en ámbar) deben coincidir; los de los extremos dan el orden del resultado:</p>
    <div class="mx-flujo">
        <span class="mx-dim">M: 2 × <b class="mx-ig">3</b></span>
        <span class="mx-op">·</span>
        <span class="mx-dim">N: <b class="mx-ig">3</b> × 2</span>
        <span class="mx-op">→</span>
        <span class="mx-dim">M · N: 2 × 2</span>
    </div>

    <h3>Procedimiento</h3>
    <p>1. <strong>Comprobar la condición</strong>: columnas de M = renglones de N.</p>
    <p>2. <strong>Para cada elemento del resultado</strong> tomar un renglón de M y una columna de N.</p>
    <p>3. <strong>Multiplicar sus elementos por pares</strong> (el primero con el primero, el segundo con el segundo, etc.) <strong>y sumar los productos.</strong></p>
    <p>4. <strong>Escribir esa suma en la posición (renglón, columna)</strong> que corresponde.</p>

    <h3>Ejemplo</h3>
    <p><strong>Calcular</strong>: M · N. El renglón 1 de M está en rosa, la columna 1 de N en ámbar y el elemento que se obtiene con ellos en verde.</p>
    <div class="mx-flujo">
        <span class="mx-etq">M =</span>
        <table class="mx-m">
            <tr><td class="mx-f">1</td><td class="mx-f">2</td><td class="mx-f">3</td></tr>
            <tr><td>4</td><td>5</td><td>6</td></tr>
        </table>
        <span class="mx-etq">N =</span>
        <table class="mx-m">
            <tr><td class="mx-c">7</td><td>8</td></tr>
            <tr><td class="mx-c">9</td><td>10</td></tr>
            <tr><td class="mx-c">11</td><td>12</td></tr>
        </table>
        <span class="mx-op">→</span>
        <span class="mx-etq">M · N =</span>
        <table class="mx-m">
            <tr><td class="mx-r">58</td><td>64</td></tr>
            <tr><td>139</td><td>154</td></tr>
        </table>
    </div>

    <p>Así se calcula cada uno de los cuatro elementos:</p>
    <div class="mx-cuadricula">
        <div class="mx-tarjeta">
            <p class="mx-titulo">Elemento (1, 1): renglón 1 × columna 1</p>
            <p class="mx-calc">1·7 + 2·9 + 3·11<br>= 7 + 18 + 33 = <strong>58</strong></p>
        </div>
        <div class="mx-tarjeta">
            <p class="mx-titulo">Elemento (1, 2): renglón 1 × columna 2</p>
            <p class="mx-calc">1·8 + 2·10 + 3·12<br>= 8 + 20 + 36 = <strong>64</strong></p>
        </div>
        <div class="mx-tarjeta">
            <p class="mx-titulo">Elemento (2, 1): renglón 2 × columna 1</p>
            <p class="mx-calc">4·7 + 5·9 + 6·11<br>= 28 + 45 + 66 = <strong>139</strong></p>
        </div>
        <div class="mx-tarjeta">
            <p class="mx-titulo">Elemento (2, 2): renglón 2 × columna 2</p>
            <p class="mx-calc">4·8 + 5·10 + 6·12<br>= 32 + 50 + 72 = <strong>154</strong></p>
        </div>
    </div>

    <div class="mx-ojo">
        <p><strong>Ojo 1:</strong> la multiplicación de matrices <strong>no es conmutativa</strong>. M · N es de 2 × 2, pero N · M es de 3 × 3: ni siquiera tienen el mismo tamaño.</p>
        <p><strong>Ojo 2:</strong> M (2 × 3) no se puede multiplicar por otra matriz de 2 × 3, porque las columnas de la primera (3) no son iguales a los renglones de la segunda (2).</p>
    </div>
    <hr>

    <!-- ========================================== -->
    <!-- SECCIÓN 6: Gauss-Jordan                    -->
    <!-- ========================================== -->
    <h2>6. Resolver un sistema con Gauss-Jordan</h2>

    <p>El método de <strong>Gauss-Jordan</strong> resuelve un sistema de ecuaciones lineales trabajando con su <strong>matriz aumentada</strong>: los coeficientes de las incógnitas a la izquierda, una línea punteada y los términos independientes a la derecha. El objetivo es convertir la parte izquierda en la <strong>matriz identidad</strong> (unos en la diagonal y ceros en el resto); entonces la última columna es la solución.</p>

    <p>Solo se permiten tres operaciones entre renglones (R<sub>i</sub> es el renglón i):</p>
    <ul>
        <li><strong>Intercambiar</strong> dos renglones: R<sub>i</sub> ↔ R<sub>j</sub></li>
        <li><strong>Multiplicar o dividir</strong> un renglón por un número distinto de cero: R<sub>i</sub> → k · R<sub>i</sub></li>
        <li><strong>Sumar o restar</strong> a un renglón un múltiplo de otro: R<sub>i</sub> → R<sub>i</sub> − k · R<sub>j</sub></li>
    </ul>

    <h3>Procedimiento</h3>
    <p>1. <strong>Escribir la matriz aumentada</strong> del sistema.</p>
    <p>2. <strong>Elegir el pivote de la columna</strong> (la diagonal): si es 0, intercambiar con un renglón de abajo que no tenga 0 en esa columna.</p>
    <p>3. <strong>Convertir el pivote en 1</strong> dividiendo su renglón entre él.</p>
    <p>4. <strong>Hacer ceros arriba y abajo del pivote</strong> restando múltiplos de su renglón.</p>
    <p>5. <strong>Repetir con la siguiente columna</strong> y, al final, leer la solución en la última columna.</p>

    <h3>Ejemplo</h3>
    <p><strong>Resolver el sistema</strong>:</p>
    <div class="mx-calc">
        <p>x + y + z = 6<br>2x − y + z = 3<br>x + 2y − z = 2</p>
    </div>

    <p>El pivote de cada paso está marcado en ámbar:</p>
    <div class="mx-cuadricula">
        <div class="mx-tarjeta">
            <p class="mx-titulo">Matriz aumentada</p>
            <p>Se copian los coeficientes y los términos independientes.</p>
            <table class="mx-m mx-aum">
                <tr><td>1</td><td>1</td><td>1</td><td class="mx-sep">6</td></tr>
                <tr><td>2</td><td>−1</td><td>1</td><td class="mx-sep">3</td></tr>
                <tr><td>1</td><td>2</td><td>−1</td><td class="mx-sep">2</td></tr>
            </table>
        </div>
        <div class="mx-tarjeta">
            <p class="mx-titulo">Paso 1: ceros debajo del primer pivote</p>
            <p class="mx-calc">R<sub>2</sub> → R<sub>2</sub> − 2R<sub>1</sub><br>R<sub>3</sub> → R<sub>3</sub> − R<sub>1</sub></p>
            <table class="mx-m mx-aum">
                <tr><td class="mx-pv">1</td><td>1</td><td>1</td><td class="mx-sep">6</td></tr>
                <tr><td>0</td><td>−3</td><td>−1</td><td class="mx-sep">−9</td></tr>
                <tr><td>0</td><td>1</td><td>−2</td><td class="mx-sep">−4</td></tr>
            </table>
        </div>
        <div class="mx-tarjeta">
            <p class="mx-titulo">Paso 2: un 1 en el segundo pivote</p>
            <p>Dividir R<sub>2</sub> entre −3 daría fracciones; mejor se intercambian R<sub>2</sub> y R<sub>3</sub>, que ya tiene un 1.</p>
            <p class="mx-calc">R<sub>2</sub> ↔ R<sub>3</sub></p>
            <table class="mx-m mx-aum">
                <tr><td>1</td><td>1</td><td>1</td><td class="mx-sep">6</td></tr>
                <tr><td>0</td><td class="mx-pv">1</td><td>−2</td><td class="mx-sep">−4</td></tr>
                <tr><td>0</td><td>−3</td><td>−1</td><td class="mx-sep">−9</td></tr>
            </table>
        </div>
        <div class="mx-tarjeta">
            <p class="mx-titulo">Paso 3: ceros arriba y abajo del segundo pivote</p>
            <p class="mx-calc">R<sub>1</sub> → R<sub>1</sub> − R<sub>2</sub><br>R<sub>3</sub> → R<sub>3</sub> + 3R<sub>2</sub></p>
            <table class="mx-m mx-aum">
                <tr><td>1</td><td>0</td><td>3</td><td class="mx-sep">10</td></tr>
                <tr><td>0</td><td class="mx-pv">1</td><td>−2</td><td class="mx-sep">−4</td></tr>
                <tr><td>0</td><td>0</td><td>−7</td><td class="mx-sep">−21</td></tr>
            </table>
        </div>
        <div class="mx-tarjeta">
            <p class="mx-titulo">Paso 4: un 1 en el tercer pivote</p>
            <p class="mx-calc">R<sub>3</sub> → R<sub>3</sub> ÷ (−7)</p>
            <table class="mx-m mx-aum">
                <tr><td>1</td><td>0</td><td>3</td><td class="mx-sep">10</td></tr>
                <tr><td>0</td><td>1</td><td>−2</td><td class="mx-sep">−4</td></tr>
                <tr><td>0</td><td>0</td><td class="mx-pv">1</td><td class="mx-sep">3</td></tr>
            </table>
        </div>
        <div class="mx-tarjeta">
            <p class="mx-titulo">Paso 5: ceros arriba del tercer pivote</p>
            <p class="mx-calc">R<sub>1</sub> → R<sub>1</sub> − 3R<sub>3</sub><br>R<sub>2</sub> → R<sub>2</sub> + 2R<sub>3</sub></p>
            <table class="mx-m mx-aum">
                <tr><td>1</td><td>0</td><td>0</td><td class="mx-sep mx-r">1</td></tr>
                <tr><td>0</td><td>1</td><td>0</td><td class="mx-sep mx-r">2</td></tr>
                <tr><td>0</td><td>0</td><td class="mx-pv">1</td><td class="mx-sep mx-r">3</td></tr>
            </table>
        </div>
    </div>

    <p><strong>Resultado</strong>: la parte izquierda quedó como la identidad, así que la última columna es la solución: <strong>x = 1, y = 2, z = 3</strong>.</p>
    <p><strong>Comprobación</strong>: 1 + 2 + 3 = 6; 2(1) − 2 + 3 = 3; 1 + 2(2) − 3 = 2. Las tres ecuaciones se cumplen.</p>

    <div class="mx-ojo">
        <p><strong>Ojo:</strong> si en alguna columna no se puede encontrar un pivote distinto de 0 (ni siquiera intercambiando renglones), el sistema no tiene solución única.</p>
    </div>
    <hr>

    <!-- ========================================== -->
    <!-- SECCIÓN 7: Determinante                    -->
    <!-- ========================================== -->
    <h2>7. Determinante</h2>

    <p>El <strong>determinante</strong> es un número que se calcula a partir de una matriz <strong>cuadrada</strong> (con el mismo número de renglones que de columnas) y se escribe |A|. Dice, entre otras cosas, si la matriz tiene inversa.</p>

    <h3>Determinante de una matriz 2 × 2</h3>
    <p>Se multiplican los elementos de la diagonal principal (en rosa) y se le resta el producto de los elementos de la otra diagonal (en ámbar):</p>
    <div class="mx-flujo">
        <span class="mx-etq">|A| =</span>
        <table class="mx-m mx-barras">
            <tr><td class="mx-f">a</td><td class="mx-c">b</td></tr>
            <tr><td class="mx-c">c</td><td class="mx-f">d</td></tr>
        </table>
        <span class="mx-op">=</span>
        <span class="mx-etq">a · d − b · c</span>
    </div>

    <p><strong>Ejemplo</strong>: calcular el determinante de A = (3 2 ; 1 4)</p>
    <div class="mx-flujo">
        <span class="mx-etq">|A| =</span>
        <table class="mx-m mx-barras">
            <tr><td class="mx-f">3</td><td class="mx-c">2</td></tr>
            <tr><td class="mx-c">1</td><td class="mx-f">4</td></tr>
        </table>
        <span class="mx-op">=</span>
        <span class="mx-calc">3 · 4 − 2 · 1 = 12 − 2 = <strong>10</strong></span>
    </div>

    <h3>Matrices más grandes: cofactores</h3>
    <p>Para una matriz de 3 × 3 o mayor se usa el <strong>desarrollo por cofactores</strong>. Se elige un renglón (aquí el primero) y, para cada elemento, se hace lo siguiente:</p>
    <ol>
        <li>Se tacha su renglón y su columna; lo que queda es el <strong>menor</strong>, una matriz más pequeña.</li>
        <li>Se multiplica el elemento por el determinante de su menor.</li>
        <li>Se le pone el signo que indica el tablero de signos: <strong>+ − +</strong> en el primer renglón (los signos se alternan).</li>
    </ol>

    <p><strong>Ejemplo</strong>: calcular |M| de</p>
    <div class="mx-flujo">
        <span class="mx-etq">M =</span>
        <table class="mx-m">
            <tr><td>1</td><td>2</td><td>3</td></tr>
            <tr><td>0</td><td>1</td><td>4</td></tr>
            <tr><td>5</td><td>6</td><td>0</td></tr>
        </table>
    </div>

    <div class="mx-cuadricula">
        <div class="mx-tarjeta">
            <p class="mx-titulo">Elemento 1 (signo +)</p>
            <p>Menor: se tacha el renglón 1 y la columna 1</p>
            <table class="mx-m mx-barras mx-expr"><tr><td>1</td><td>4</td></tr><tr><td>6</td><td>0</td></tr></table>
            <p class="mx-calc">1·0 − 4·6 = −24<br>Aporta: +1 · (−24) = <strong>−24</strong></p>
        </div>
        <div class="mx-tarjeta">
            <p class="mx-titulo">Elemento 2 (signo −)</p>
            <p>Menor: se tacha el renglón 1 y la columna 2</p>
            <table class="mx-m mx-barras mx-expr"><tr><td>0</td><td>4</td></tr><tr><td>5</td><td>0</td></tr></table>
            <p class="mx-calc">0·0 − 4·5 = −20<br>Aporta: −2 · (−20) = <strong>+40</strong></p>
        </div>
        <div class="mx-tarjeta">
            <p class="mx-titulo">Elemento 3 (signo +)</p>
            <p>Menor: se tacha el renglón 1 y la columna 3</p>
            <table class="mx-m mx-barras mx-expr"><tr><td>0</td><td>1</td></tr><tr><td>5</td><td>6</td></tr></table>
            <p class="mx-calc">0·6 − 1·5 = −5<br>Aporta: +3 · (−5) = <strong>−15</strong></p>
        </div>
    </div>

    <p><strong>Resultado</strong>: |M| = −24 + 40 − 15 = <strong>1</strong></p>
    <p><strong>Observación</strong>: en una matriz de 4 × 4 cada menor es de 3 × 3 y se vuelve a aplicar el mismo método, así que la cantidad de cuentas crece muy rápido con el tamaño de la matriz.</p>
    <hr>

    <!-- ========================================== -->
    <!-- SECCIÓN 8: Matriz inversa                  -->
    <!-- ========================================== -->
    <h2>8. Matriz inversa</h2>

    <p>La <strong>matriz identidad</strong> I tiene unos en la diagonal y ceros en el resto; multiplicar por ella no cambia nada (como multiplicar por 1). La <strong>inversa</strong> de A, que se escribe A<sup>−1</sup>, es la matriz que cumple:</p>
    <div class="mx-regla">
        <p><strong>A · A<sup>−1</sup> = A<sup>−1</sup> · A = I</strong></p>
    </div>
    <div class="mx-flujo">
        <span class="mx-etq">I =</span>
        <table class="mx-m"><tr><td>1</td><td>0</td></tr><tr><td>0</td><td>1</td></tr></table>
        <span>(identidad de 2 × 2)</span>
    </div>

    <p>La inversa <strong>existe solo si</strong>:</p>
    <ul>
        <li><strong>A es cuadrada</strong> (mismo número de renglones y de columnas).</li>
        <li><strong>|A| ≠ 0.</strong> Si el determinante es 0, la matriz no tiene inversa.</li>
    </ul>

    <h3>Procedimiento (matriz 2 × 2)</h3>
    <p>1. <strong>Calcular el determinante</strong> |A| = ad − bc y verificar que no sea 0.</p>
    <p>2. <strong>Intercambiar los elementos de la diagonal principal</strong> (a y d) <strong>y cambiar el signo de los otros dos</strong> (b y c).</p>
    <p>3. <strong>Multiplicar la matriz obtenida por 1 / |A|.</strong></p>

    <div class="mx-flujo">
        <span class="mx-etq">A<sup>−1</sup> =</span>
        <span class="mx-calc">1 / (ad − bc) ·</span>
        <table class="mx-m"><tr><td>d</td><td>−b</td></tr><tr><td>−c</td><td>a</td></tr></table>
    </div>

    <h3>Ejemplo</h3>
    <p><strong>Calcular la inversa de</strong> A = (3 2 ; 1 4). Del apartado anterior, |A| = 10, que no es 0, así que sí existe.</p>
    <div class="mx-flujo">
        <span class="mx-etq">A<sup>−1</sup> =</span>
        <span class="mx-calc">1/10 ·</span>
        <table class="mx-m"><tr><td>4</td><td>−2</td></tr><tr><td>−1</td><td>3</td></tr></table>
        <span class="mx-op">=</span>
        <table class="mx-m"><tr><td>0.4</td><td>−0.2</td></tr><tr><td>−0.1</td><td>0.3</td></tr></table>
    </div>

    <p><strong>Comprobación con A · A<sup>−1</sup> = I</strong>: se multiplica A por la matriz de enteros (4 −2 ; −1 3) y al final se multiplica por 1/10.</p>
    <div class="mx-cuadricula">
        <div class="mx-tarjeta">
            <p class="mx-titulo">Elemento (1, 1)</p>
            <p class="mx-calc">3·4 + 2·(−1) = 12 − 2 = 10</p>
        </div>
        <div class="mx-tarjeta">
            <p class="mx-titulo">Elemento (1, 2)</p>
            <p class="mx-calc">3·(−2) + 2·3 = −6 + 6 = 0</p>
        </div>
        <div class="mx-tarjeta">
            <p class="mx-titulo">Elemento (2, 1)</p>
            <p class="mx-calc">1·4 + 4·(−1) = 4 − 4 = 0</p>
        </div>
        <div class="mx-tarjeta">
            <p class="mx-titulo">Elemento (2, 2)</p>
            <p class="mx-calc">1·(−2) + 4·3 = −2 + 12 = 10</p>
        </div>
    </div>
    <div class="mx-flujo">
        <span class="mx-calc">1/10 ·</span>
        <table class="mx-m"><tr><td>10</td><td>0</td></tr><tr><td>0</td><td>10</td></tr></table>
        <span class="mx-op">=</span>
        <table class="mx-m"><tr><td>1</td><td>0</td></tr><tr><td>0</td><td>1</td></tr></table>
        <span class="mx-etq">= I ✓</span>
    </div>

    <div class="mx-ojo">
        <p><strong>Ejemplo sin inversa:</strong> B = (2 4 ; 1 2) tiene |B| = 2·2 − 4·1 = 0, así que B no tiene inversa (el segundo renglón es la mitad del primero).</p>
    </div>
    <p>Para matrices de 3 × 3 o más grandes se usa Gauss-Jordan sobre la matriz [A | I]: cuando la parte izquierda se convierte en I, la parte derecha es A<sup>−1</sup>. Se muestra paso a paso en la entrada <a href="entrada.html?id=nuevas-funciones-graficador">Nuevas funciones del graficador</a>.</p>
    <hr>

    <!-- ========================================== -->
    <!-- RESUMEN                                    -->
    <!-- ========================================== -->
    <h2>Resumen de las operaciones</h2>
    <div class="mx-scroll">
        <table class="mx-tabla">
            <tr><th>Operación</th><th>Condición</th><th>Orden del resultado</th></tr>
            <tr><td>A + B, A − B</td><td>Mismo orden</td><td>El mismo que A y B</td></tr>
            <tr><td>k · A</td><td>Ninguna</td><td>El mismo que A</td></tr>
            <tr><td>A<sup>T</sup></td><td>Ninguna</td><td>n × m (si A es m × n)</td></tr>
            <tr><td>A · B</td><td>Columnas de A = renglones de B</td><td>m × p (si A es m × n y B es n × p)</td></tr>
            <tr><td>|A|</td><td>A cuadrada</td><td>Un número</td></tr>
            <tr><td>A<sup>−1</sup></td><td>A cuadrada y |A| ≠ 0</td><td>El mismo que A</td></tr>
        </table>
    </div>
</section>
`;
