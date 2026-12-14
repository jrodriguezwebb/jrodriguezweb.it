# Qué es el aprendizaje automático y cómo se entrena un modelo

Imagina que quieres crear una aplicación que encuentre todas las fotos en las que sale algún gato. Podrías escribir reglas sobre la forma de las orejas o los bigotes, pero ¿qué pasa si en la foto está de espaldas, medio tapado o solo se le ve la cola? Me gusta empezar con este ejemplo porque enseña por qué, para algunas tareas, conviene aprender a partir de ejemplos.

El **aprendizaje automático**, también llamado *machine learning*, es una rama de la inteligencia artificial. Durante el entrenamiento, un programa ajusta un modelo a partir de datos para que pueda hacer predicciones, como decidir si una foto contiene un gato.

## Qué ocurre durante el entrenamiento

Para entrenar un detector de gatos, podemos reunir fotos y marcar cada una como «gato» o «sin gato». Al principio, el modelo hace predicciones poco fiables. El algoritmo compara cada predicción con la etiqueta de la foto, mide el error y ajusta los parámetros del modelo para reducirlo. Al repetir el proceso con muchos ejemplos, el modelo puede aprender patrones que ayudan a distinguir las dos categorías.

Aquí es fácil tomar un atajo. Si casi todos los gatos del conjunto salen sobre un sofá y las demás fotos se hicieron al aire libre, el modelo podría asociar «sofá» con «gato». Entonces podría marcar como gato un cojín y pasar por alto al gato del vecino en el jardín. La variedad de los ejemplos importa tanto para diseñar el entrenamiento como para entender sus errores.

## Cómo comprobar si funciona con fotos nuevas

Reservaría las fotos en tres grupos. Con el de **entrenamiento** se ajusta el modelo. El de **validación** sirve para comparar versiones y decidir cuál usar. El de **prueba** se guarda para evaluar la versión final con imágenes nuevas. Si hay varias fotos casi idénticas del mismo gato, las dejaría en el mismo grupo para que la prueba sea más exigente.

Llamamos **generalizar** a acertar con ejemplos que el modelo no vio al entrenarse. Un buen resultado con las fotos de entrenamiento y muchos fallos con las nuevas pueden indicar **sobreajuste**. Además del porcentaje de aciertos, miraría qué errores comete: ¿se le escapan los gatos en la penumbra?, ¿confunde con ellos los cojines redondos? Esa revisión orienta qué ejemplos hacen falta. [Guía sobre conjuntos de datos y evaluación, Google for Developers](https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets).

## Tres formas de aprender

- **Supervisado.** Los ejemplos incluyen la respuesta esperada. Podemos etiquetar correos como «spam» o «legítimo» para entrenar un clasificador.
- **No supervisado.** El sistema busca estructura en los datos sin respuestas dadas de antemano. Por ejemplo, puede agrupar canciones con características parecidas.
- **Por refuerzo.** Un agente aprende qué acciones le convienen según las recompensas que obtiene al actuar. En un laberinto, puede recibir una recompensa al llegar a la salida y aprender qué rutas le ayudan a encontrarla.

Puedes ampliar estas diferencias en la [introducción al aprendizaje automático de Google](https://developers.google.com/machine-learning/intro-to-ml/what-is-ml).

La próxima vez que una app te recomiende una canción o que un mensaje importante acabe en spam, fíjate en qué señal pudo usar el modelo. Una predicción puede ser útil o convincente sin reflejar lo que realmente querías. Esa diferencia entre detectar un patrón y entender la situación también importa al usar asistentes de IA.
