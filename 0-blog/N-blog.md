# Qué es la mezcla de expertos (MoE) y qué cambia al ejecutar IA en local

Ves un modelo de IA anunciado con 30.500 millones de parámetros y lees que solo activa 3.300 millones cada vez que procesa un fragmento de texto. Entonces llega la pregunta que interesa cuando quieres probarlo en tu ordenador. ¿Cuánto espacio y memoria va a ocupar? Las dos cifras describen cosas distintas y sirven para entender por qué la **mezcla de expertos**, o **MoE** por *mixture of experts*, puede ahorrar cálculo.

## Quién trabaja en cada fragmento de texto

Un modelo de lenguaje divide el texto en piezas llamadas **tokens**. En una capa con mezcla de expertos, hay varias redes pequeñas disponibles. Un componente llamado *router* usa la representación de cada token para elegir qué redes participan. Después, el modelo combina sus resultados y sigue procesando el texto. La selección puede cambiar de un token a otro y de una capa a otra.

Piensa en una cocina con varias estaciones de trabajo. Cada comanda pone en marcha las estaciones que hacen falta en ese momento y el resto queda disponible para la siguiente. La comparación ayuda a imaginar el reparto. En el modelo, los expertos son bloques de cálculo que aprenden durante el entrenamiento. Sus funciones pueden solaparse y asignarles un oficio concreto, como «el experto de las recetas», sería simplificar demasiado.

En **Qwen3-30B-A3B**, el modelo del vídeo, hay 30.500 millones de parámetros en total y 3.300 millones activados por token. En cada capa MoE se eligen 8 de 128 expertos para cada token. También hay partes compartidas, como las que permiten relacionar unos tokens con otros. La proporción de parámetros activados da una idea de la escala del cálculo, aunque la velocidad depende también de cómo se cargan los pesos y del equipo. [Ficha oficial de Qwen3-30B-A3B](https://huggingface.co/Qwen/Qwen3-30B-A3B), [informe técnico de Qwen3](https://arxiv.org/html/2505.09388v1#S2).

## Qué ocupa espacio y qué ocupa memoria

**En el disco** guardas los archivos del modelo. Un experto que hoy no participa puede hacer falta en el siguiente token, así que sus pesos siguen formando parte del modelo que descargas.

**En RAM o VRAM** se alojan los pesos que usa el programa para hacer los cálculos, junto con otros datos. Algunos programas reparten pesos entre la memoria principal y la memoria de la tarjeta gráfica. Otros pueden traerlos del disco según se necesitan. Mover datos entre esos sitios añade espera y puede reducir la velocidad.

**El contexto también ocupa memoria.** Para seguir generando una respuesta, el programa suele conservar resultados intermedios de los tokens anteriores en una caché. Una conversación larga puede consumir más memoria que una pregunta breve con los mismos pesos. [Guía de la caché de contexto de Hugging Face](https://huggingface.co/docs/transformers/main/en/kv_cache).

## Cómo saber si te sirve en tu ordenador

Al probar un modelo local, miraría primero el tamaño del archivo, la memoria que pide el programa y la longitud de contexto que necesito. Una versión **cuantizada** representa los pesos con menos bits. Suele reducir el tamaño y el consumo de memoria, aunque puede afectar a la calidad y su efecto en la velocidad depende del formato y del equipo. [Guía de cuantización de Hugging Face](https://huggingface.co/docs/transformers/quantization/overview).

Haría dos pruebas con la misma configuración. Primero, una pregunta corta para medir cuánto tarda en empezar a responder. Después, una tarea con un documento del tamaño que uso habitualmente. Un modelo puede abrir y contestar a «hola» con soltura y quedarse sin memoria al procesar ese documento. La segunda prueba dice mucho más sobre si me merece la pena usarlo.
