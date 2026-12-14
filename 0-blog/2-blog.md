# Qué es un algoritmo y cómo lo usamos a diario

Tienes una lista de reservas con cientos de apellidos ordenados y buscas a Núñez. Puedes leer cada fila desde el principio. También puedes mirar por la mitad y decidir dónde seguir. Los dos métodos sirven para resolver el mismo problema. La diferencia se nota cuando crece la lista y tienes a veinte personas preguntando si pueden pasar.

Un **algoritmo** es un conjunto de pasos precisos para resolver un problema. Para buscar una reserva hay que definir qué información entra, qué comprobamos en cada paso y en qué momento termina la búsqueda. El resultado puede ser la posición del apellido o la confirmación de que no aparece. La palabra viene del nombre de Al-Juarismi, un matemático persa del siglo IX. [Definición de algoritmo del NIST](https://xlinux.nist.gov/dads/HTML/algorithm.html).

## Busca un número sin mirar toda la lista

Supón que estas taquillas están ordenadas por número y quieres encontrar la **44**. La lista es 12, 19, 25, 31, 38, 44 y 57.

1. Mira el elemento del centro. Es **31**.
2. Como **44** es mayor, sigue con la mitad de la derecha, que contiene **38, 44 y 57**.
3. Mira el centro de ese grupo. Aparece **44** y la búsqueda termina.

Si buscaras el 45, acabarías reduciendo el tramo hasta dejarlo vacío. Esa es la otra forma de terminar. La **búsqueda binaria** funciona porque el orden permite descartar parte de la lista en cada comparación. Si alguien mezcla los números, esa pista desaparece. [Búsqueda binaria en el diccionario del NIST](https://xlinux.nist.gov/dads/HTML/binarySearch.html).

La **búsqueda lineal** comprueba los elementos uno por uno y funciona aunque estén desordenados. Para una sola consulta breve puede ser más práctico recorrer la lista que ordenarla primero. Si la lista ya está ordenada y puedes acceder al elemento central directamente, la búsqueda binaria ahorra comparaciones. [Búsqueda lineal en el diccionario del NIST](https://xlinux.nist.gov/dads/HTML/linearSearch.html).

## La mejor ruta depende de lo que quieras conseguir

Imagina dos rutas para ir al cine. Una mide ocho kilómetros y tarda veinte minutos. La otra mide once kilómetros y tarda quince. Si el objetivo es llegar antes de que empiece la película, interesa la de quince minutos. Si quieres recorrer menos distancia, te conviene la de ocho kilómetros. También puedes pedir que se descarten las rutas con peaje. El objetivo indica qué se intenta optimizar y las restricciones indican qué alternativas se pueden considerar.

En una aplicación real, el tiempo de llegada es una estimación. Una retención que aparece después de salir puede cambiar qué ruta conviene. Así, la respuesta depende tanto del criterio elegido como de la información disponible en ese momento.

La próxima vez que un mapa te proponga una ruta que te parezca rara, compara la distancia, el tiempo estimado y las opciones de la app. A veces el recorrido tiene todo el sentido en cuanto descubres qué tenía que optimizar.
