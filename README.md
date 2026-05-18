# Calculadora de despiece LED

Prototipo web para calcular una lista de compra a partir de varios tramos de instalación LED.

## Abrir

Abre `index.html` en el navegador. No necesita servidor.

## Que calcula

- Rollos de tira LED por familia, optimizando combinaciones de 5 m y 10 m con la menor merma posible.
- Perfiles de aluminio por tipo, optimizando barras de 2 m y 3 m.
- Conectores de alimentación y empalme por tramo.
- Tapas finales y clips de montaje para perfiles.
- Controladores por zona y tipo de tira.
- Fuentes de alimentación por tensión, con margen de seguridad configurable.

## Catálogo

El catálogo de demostración está en `app.js`, dentro de la constante `catalog`.

En una versión conectada a la tienda, esta estructura debería venir de la base de datos o del ERP:

- `strips`: tiras LED, consumo, tensión, paso de corte y formatos de venta.
- `profiles`: perfiles, longitudes de barra, clips y tapas compatibles.
- `controllers`: controladores por tipo de tira y potencia máxima.
- `powerSupplies`: fuentes por tensión y potencia.
- `connectors`: conectores compatibles con cada tipo de tira.

## Reglas actuales

- La optimización prioriza menor merma, después menor precio y después menor número de unidades.
- Si un tramo supera el máximo continuo recomendado de una tira, se avisa en pantalla.
- La potencia de fuentes se calcula con la longitud cortada, no con la longitud exacta introducida.
- Los perfiles se pueden cortar y combinar entre tramos del mismo tipo.

## Siguientes integraciones naturales

- Guardar catálogo y proyectos en base de datos.
- Sincronizar precios y stock desde el ecommerce.
- Crear carrito automáticamente con SKUs y cantidades.
- Separar fuentes por zona cuando el instalador quiera cuadros independientes.
- Añadir reglas de caída de tensión, inyección de alimentación y longitud máxima por cable.
