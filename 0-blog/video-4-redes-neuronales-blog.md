# Cómo aprende una red neuronal: pesos, errores e inferencia

Una red neuronal no guarda una lista de respuestas para repetirla el día del examen. Ajusta números que le ayudan a resolver ejemplos nuevos. ¿Cómo aprende esos valores y qué hace con ellos después?

Imagina un libro de ejercicios con las soluciones al final. Primero intentas resolver cada problema; luego comparas tu respuesta con la solución y corriges el método. Esa comparación entre ejemplos y respuestas conocidas es la idea básica del **aprendizaje supervisado**. Este artículo se centra en ese tipo de aprendizaje.

## Qué hace una neurona artificial

Una neurona artificial recibe señales de otras unidades, combina sus valores y produce una salida. Cada conexión tiene un **peso**: un número que indica cuánto influye una señal en el resultado. Una entrada con un peso alto influye más; una con un peso cercano a cero, menos. El peso también puede reducir o invertir la influencia.

En una red organizada en capas, las neuronas de una capa pasan sus resultados a la siguiente. Cada una calcula una combinación de sus entradas y, normalmente, aplica una función de activación. La última capa produce la predicción del modelo. Los pesos y otros parámetros determinan cómo se transforma la información a medida que atraviesa la red.

## Cómo se ajustan los pesos

Durante el entrenamiento usamos ejemplos cuyas respuestas conocemos. La red hace una predicción, la comparamos con la respuesta esperada y medimos la diferencia con una función llamada **pérdida**. No es una nota universal sobre la calidad del modelo: es una medida definida para la tarea y los datos que estamos usando.

El ciclo básico se puede resumir así:

1. **La red recibe un ejemplo.** Sus pesos actuales convierten los datos de entrada en una predicción.
2. **Calculamos la pérdida.** Comparamos esa predicción con la respuesta conocida.
3. **Ajustamos los parámetros.** La retropropagación estima cómo contribuyó cada peso a la pérdida; un optimizador modifica los valores para intentar reducirla.
4. **Repetimos y revisamos.** El modelo practica con muchos ejemplos y después lo evaluamos con datos que no usamos para ajustar esos pesos.

La última comprobación ayuda a distinguir entre recordar los ejercicios y aprender patrones que también sirven para casos nuevos. Una pérdida baja durante el entrenamiento no garantiza por sí sola que el modelo vaya a funcionar bien fuera de esos ejemplos.

## Qué conserva el modelo

Al terminar el entrenamiento podemos guardar los pesos aprendidos y la configuración necesaria para reconstruir la red. No hace falta repetir los ajustes cada vez que queremos usarla. Al cargar esos valores y darle una entrada nueva, las capas aplican sus parámetros para producir una predicción. Ese uso del modelo se llama **inferencia**.

Por eso conviene separar dos momentos: entrenar es modificar los pesos con ejemplos; inferir es usar los valores resultantes para responder a una entrada nueva. La predicción puede ser útil, pero sigue dependiendo de los datos, del objetivo y de las limitaciones del modelo.

## El examen de verdad fue encontrar un planeta

El telescopio espacial Kepler registró pequeños cambios en el brillo de las estrellas. Un planeta que pasa por delante de su estrella puede bloquear parte de esa luz, pero otros fenómenos también pueden producir señales parecidas.

En 2017, Christopher Shallue y Andrew Vanderburg entrenaron una red neuronal convolucional con unas 15.000 señales de Kepler que ya habían sido revisadas. Después buscaron señales débiles en 670 estrellas donde se conocían varios planetas. La red ayudó a priorizar candidatos; el equipo tuvo que hacer comprobaciones adicionales y validar estadísticamente los descubrimientos.

Uno de ellos fue **Kepler-90i**, el octavo planeta conocido alrededor de su estrella en aquel momento. Completa una órbita en unos 14,4 días terrestres. El ejemplo muestra para qué sirve el entrenamiento: no para guardar una respuesta idéntica a las del ejercicio, sino para reconocer señales relevantes en datos que todavía no se habían clasificado. [Google Research explica el proceso y los datos utilizados](https://www.research.google/blog/open-sourcing-the-hunt-for-exoplanets/); el [estudio original](https://arxiv.org/abs/1712.05044) y el [anuncio de NASA](https://www.nasa.gov/news-release/artificial-intelligence-nasa-data-used-to-discover-eighth-planet-circling-distant-star/) describen la validación.

Para recordar: durante el entrenamiento cambian los pesos; durante la inferencia la red usa los valores aprendidos. Aprender aquí significa ajustar un modelo a ejemplos, no comprender el mundo como lo haría una persona.

## Para seguir aprendiendo

- [Nodos, capas, pesos y sesgos, Google](https://developers.google.com/machine-learning/crash-course/neural-networks/nodes-hidden-layers)
- [Entrenamiento y retropropagación, Google](https://developers.google.com/machine-learning/crash-course/neural-networks/backpropagation)
- [La búsqueda de exoplanetas con aprendizaje automático, Google Research](https://www.research.google/blog/open-sourcing-the-hunt-for-exoplanets/)
- [Estudio original sobre Kepler-90i y Kepler-80g](https://arxiv.org/abs/1712.05044)
- [El descubrimiento de Kepler-90i, NASA](https://www.nasa.gov/news-release/artificial-intelligence-nasa-data-used-to-discover-eighth-planet-circling-distant-star/)

¿Qué otra parte del aprendizaje automático te gustaría entender con un ejemplo concreto?
