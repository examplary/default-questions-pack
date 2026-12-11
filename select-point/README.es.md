El tipo de pregunta Señalar un punto (QTI _select point_) muestra una imagen en la que los estudiantes hacen clic en el lugar correcto, como un país en un mapa o una parte de un diagrama.

## Cuándo usarlo

- Topografía: señalar una ciudad, un país o un río en un mapa.
- Biología y física: señalar una parte de un diagrama.
- Cualquier pregunta cuya respuesta sea un lugar en una imagen.

## Cómo funciona para los estudiantes

Los estudiantes hacen clic en la imagen para colocar un punto y hacen clic en un punto para quitarlo. Cuando se alcanza el número máximo de puntos, un punto nuevo reemplaza al más antiguo.

## Calificación

Se puntúa automáticamente: la respuesta es correcta cuando ningún punto queda fuera de un área y los puntos aciertan tantas áreas distintas como puntos puede colocar el estudiante. Con un punto y varias áreas, cualquiera de las áreas es correcta; sin límite, cada área necesita un punto.

## Configuración

| Ajuste                  | Descripción                                                                                                                                                      |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Imagen                  | La imagen en la que hacen clic los estudiantes.                                                                                                                  |
| Áreas correctas         | Círculos (o, en una importación QTI, rectángulos) en los que los estudiantes deben hacer clic. Haz clic en la imagen para añadir uno y en un área para quitarla. |
| Número máximo de puntos | Cuántos puntos puede colocar como máximo un estudiante, 0 para no tener límite.                                                                                  |

Los puntos y las áreas se guardan en el espacio de coordenadas de la imagen: los ajustes `width` y `height` cuando una importación QTI los declara, o el tamaño propio de la imagen. Una respuesta guarda cada punto como una cadena `"x,y"`.
