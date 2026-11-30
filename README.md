# Mision 5

La practica se trata de una web de una tienda de juguetes llamada ToyRust, dond busca dar más importancia a la parte visual de la web que a su funcionamiento, debido a que el objetivo de esta practica es aprender a utilizar las distintas herramientas que nos proporciona Tailwind.

Para ello, he realizado una pagina web que permite visualizar distintos juguetes con su correspondiente información (nombre, categoria, imagen, descripcion y precio), además de poder cambiar entre el modo claro y el modo oscuro mediante un boton.

Tambien he buscado que la web se pueda visualizar correctamente independientemente del dispositivo desde el que se acceda y que los distintos componentes de la página tengan una coherencia entre ellos, tanto en los colores como en los tamaños, bordes y espaciados utilizados.

## Como probarlo

El primer paso se trata de activar el dev para poder observar la web, mediante npm run dev.

A partir de ahi, al entrar en la web se puede observar una seccion de bienvenida donde aparece una pequeña presentacion de la tienda y un boton donde pone "Eplorar juguetes", que permite desplazarse hasta la seccion de los juguetes, tambien se puede acceder a la secionde juguetes y a una parte con informacion de ToyRust  mediante los enlaces que aparecen en la barra de navegacion.

Luego en la seccion de los juguetes se pueden observar los distintos productos de la tienda junto con su informacion correspondiente, teniendo en cuenta que dependiendo de la categoria a la que pertenezca cada juguete, este tendra un color de fondo diferente.

Para poder observar como funciona la parte responsive de la practica se puede modificar el tamaño de la ventana del navegador, dando asi que dependiendo del tamaño de la pantalla los juguetes se distribuyan en una, dos o tres columnas. Tambien se puede observar que al reducir el tamaño de la pantalla los enlaces de la barra de navegacion pasan a encontrarse dentro de un menu hamburguesa, evitando asi que se pierda la posibilidad de acceder a las distintas partes de la web desde un dispositivo movil.

Por ultimo, en la parte superior derecha de la web aparece un boton que permite cambiar entre el modo claro y el modo oscuro, donde ademas se guarda el ultimo modo seleccionado mediante localStorage, permitiendo asi que al recargar la pagina no se pierda la eleccion realizada por el usuario. En caso de que sea la primera vez que se entra en la web, se utiliza el modo que tenga configurado el usuario en su sistema operativo.

## Uso de IA

Para esta práctica se ha utilizado la IA (ChatGPT) para resolver dudas que han surgido en el transcurso de la práctica

Tambien se ha utilizado para obtener informacion sobre algunas herramientas que no se explicaban en los apuntes como es el caso de los @keyframes.

Prompts:

1. Para que sirve @keyframes y como puedo utilizarlo junto con Tailwind para crear mis propias animaciones dentro de la web.

La solución que me dio fue que mediante @keyframes podía definir los distintos estados por los que queria que pasase un elemento durante una animacion, dando asi la capacidad de modificar caracteristicas como su posicion, tamaño u opacidad durante un periodo de tiempo.

Tambien me menciono que mediante @theme podia crear mi propia clase de animación de Tailwind, indicando el nombre de la animacion, su duracion y la forma en la que queria que se realizase.

A partir de esta informacion decidi utilizar el @keyframe en el oso de peluche que aparece en la seccion de bienvenida al ser uno de los sitios mas faciles y visibles para aplicarlo, dando asi que al entrar en la web este aparezca progresivamente aumentando su tamaño y desplazandose ligeramente hacia arriba hasta llegar a su posicion correspondiente. Ademas, mediante motion-safe: se evita que se realice la animacion en caso de que el usuario tenga activada la opcion de reducir el movimiento en su dispositivo.

2. Como puedo hacer que al reducir el tamaño de la pantalla al adaptarlo a otros encuadres no se pierdan las opciones de una barra de navegacion sin que estas ocupen demasiado espacio.

La solucion que me dio fue utilizar los breakpoints de Tailwind para tener dos formas de mostrar los enlaces de la barra de navegacion dependiendo del tamaño de la pantalla.

Recomendandome asi utilizar hidden y md:flex para mostrar los enlaces directamente en pantallas de mayor tamaño y utilizar md:hidden para que en los dispositivos moviles aparezca un boton que permita desplegar estos mismos enlaces mediante un menu hamburguesa, controlando asi que este se encuentra abierto o cerrado mediante useState.

## Autopsia

En este proyecto tuve que tomar varias decisiones tanto para corregir algunos problemas como para conseguir que la web tuviese cierta originalidad sin complicar demasiado el codigo.

1. Una de las primeras decisiones que tuve que tomar era sobre que tematica realizar la web, debido a que inicialmente tenia distintas opciones como podia ser realizar una tienda de zapatillas, una tienda de objetos de jardín, una tienda de electrodomésticos, una tienda de juguetes...

Finalmente, decidi realizar una tienda de juguetes debido a la diversidad de colores que se pueden utilizar en este tipo de tiendas sin que estos desentonen entre ellos, ademas de la posibilidad de utilizar colores calidos y tonalidades pastel que diesen a la web un aspecto mas alegre y agradable a la vista.

Y para tomar la decision de la tematica, he tomado como referencia las paginas web de tiendas de juguetes como LEGO, Toys"R"Us y Toy Planet, pero en lugar de buscar que la web tuviese un aspecto tan comercial como el de estas tiendas, decidi darle un toque más visual y agradable a la vista, evitando sobrecargar la pagina con demasiada informacion, imagenes o elementos publicitarios.

Además, el hecho de realizar una tienda de juguetes me daba la capacidad de utilizar distintos colores dependiendo de la categoria a la que perteneciese cada juguete, dando asi una mayor variedad visual a la web.

2. Otra de las decisiones que tuve que tomar se trataba de en que partes dividir el codigo de la web, debido a que dependiendo de como se realizase esta division se podia conseguir que el codigo estuviese mejor organizado o por el contrario fuese mas complicado encontrar que archivo se encargaba de realizar cada cosa.

Inicialmente tenia la opcion de dividir el codigo dependiendo de las funcionalidades de la web, como podia ser crear un componente para el cambio de tema, otro para el menu hamburguesa y otros para los distintos elementos visuales. Sin embargo, considere que de esta forma se podian acabar generando demasiados archivos para una web que tampoco tiene una gran cantidad de funcionalidades. La otra opcion era poner una gran parte de toda la utilidad de los componentes como infoEmpresa, pieDePagina, catalogo y bienvenida en App.jsx pero esto hacia que App.jsx realizase demasiadas funciones.

Por lo cual decidi dividir el codigo principalmente dependiendo de las distintas secciones que componen la web, creando un componente para la barra de navegacion, otro para la bienvenida, otro para el catalogo de juguetes, otro para la informacion sobre la tienda y por iltimo uno para el pie de pagina.

Dentro de estas secciones tambien decidi separar aquellos elementos que se iban a utilizar varias veces, como puede ser la tarjeta de cada juguete, debido a que todos los juguetes comparten la misma estructura y lo unico que cambia entre ellos es su información y su color. Para ello, tambien decidi guardar toda la informacion de los juguetes en un archivo independiente.

De esta forma consegui que App.jsx unicamente se encargue de establecer el orden en el que aparecen las distintas secciones de la web y que en caso de querer modificar alguna caracteristica visual de una de ellas, se pueda acceder directamente al archivo correspondiente sin tener que modificar el resto de la pagina.