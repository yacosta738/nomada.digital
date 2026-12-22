export interface TranscriptTurn {
	speaker: string;
	text: string;
}
export const transcripts: Record<string, TranscriptTurn[]> = {
	"bun-1-5-verde-que-no-comprueba": [
		{
			speaker: "David",
			text: "Este episodio de Nómada digital utiliza voces generadas por inteligencia artificial.",
		},
		{
			speaker: "May",
			text: "Bienvenidos a Nómada digital. Hoy hablamos de una actualización que parece menor y no lo es: Bun uno punto cinco, publicada el dieciocho de diciembre. Y no tanto por lo que añade, sino por lo que cambia por defecto.",
		},
		{
			speaker: "David",
			text: "Exacto. La noticia que nos llegó lo resume con un título muy bueno: verde que no comprueba. Porque el riesgo de esta versión no es que tus tests fallen. Es que sigan pasando sin comprobar nada.",
		},
		{
			speaker: "May",
			text: "Empecemos por el contexto. ¿Qué es Bun para quien no lo usa a diario?",
		},
		{
			speaker: "David",
			text: "Bun es un runtime de JavaScript y TypeScript que quiere ser también tu gestor de paquetes, tu bundler y tu test runner, todo en un solo binario. Compite con Node, pero con una filosofía distinta: menos piezas, más velocidad. Mucha gente lo usa solo para tests o para scripts, aunque el servidor siga en Node.",
		},
		{
			speaker: "May",
			text: "Y la uno punto cinco es una versión grande. ¿Qué trae de nuevo?",
		},
		{
			speaker: "David",
			text: "Trae varias cosas llamativas. Un compilador que genera ejecutables nativos desde TypeScript, bun compile. Un comprobador de tipos integrado, bun check, que ya existía y mejora. Un linter y un formateador propios. Compatibilidad para ejecutar tests escritos para Vitest sin instalar Vitest. HTTP dos en el servidor. Y dieciséis librerías internas reescritas en Rust. Es, en la práctica, todo el toolchain de frontend en un binario.",
		},
		{
			speaker: "May",
			text: "Suena a actualización para celebrar. ¿Dónde está la trampa?",
		},
		{
			speaker: "David",
			text: "En tres cambios de comportamiento por defecto. El primero: Bun punto serve, el servidor HTTP, ahora arranca en modo producción por defecto. Antes, si no definías la variable de entorno de producción, arrancaba en modo desarrollo, con página de errores detallada, recarga en caliente y mapas de origen. Ahora el modo desarrollo solo se activa si lanzas con las banderas hot o watch.",
		},
		{
			speaker: "May",
			text: "Es decir, si tu script de desarrollo era simplemente ejecutar el servidor con Bun, de repente pierdes la recarga y los errores bonitos, y no sabes por qué.",
		},
		{
			speaker: "David",
			text: "Eso es. Y ojo, definir la variable de entorno a development ya no lo arregla. La forma correcta ahora es lanzar el servidor con la bandera hot. En producción, en cambio, el cambio es bueno: antes, olvidarte de la variable significaba servir en modo desarrollo sin darte cuenta. Ahora el defecto es el seguro.",
		},
		{ speaker: "May", text: "Segundo cambio." },
		{
			speaker: "David",
			text: "Bun build, el bundler, ahora compila para producción siempre, da igual la variable de entorno, incluso con watch. Antes, si olvidabas definir producción, podías acabar desplegando la versión de desarrollo de React, más lenta y con avisos en consola. Ahora, si quieres una compilación de desarrollo, tienes que pedirla explícitamente con la bandera development.",
		},
		{
			speaker: "May",
			text: "También suena a defecto seguro. ¿Cuál es el problema entonces?",
		},
		{
			speaker: "David",
			text: "Los entornos intermedios. Si tu pipeline de staging o de tests dependía de que la compilación leyera tu fichero de entorno de test, ahora puede estar incrustando valores del entorno de producción. No falla nada. Simplemente tu staging deja de parecerse a lo que creías que era. Hay que revisar los pipelines y, si hace falta, indicar el fichero de entorno de forma explícita.",
		},
		{ speaker: "May", text: "Y llegamos al tercer cambio, el del título." },
		{
			speaker: "David",
			text: "El importante. En bun test, las aserciones asíncronas, resolves, rejects y toThrow sobre funciones asíncronas, antes bloqueaban hasta que la promesa se resolvía. Ahora devuelven una promesa, como en Jest y en Vitest. Eso significa que hay que esperarlas con await.",
		},
		{ speaker: "May", text: "Pon un ejemplo." },
		{
			speaker: "David",
			text: "Imagina un test que guarda un usuario y comprueba que la operación resuelve a verdadero. Antes escribías la aserción y el test esperaba. Ahora, si no pones await delante, el test sigue ejecutando la siguiente línea, termina, y se marca como pasado. La aserción puede fallar después, o no llegar a evaluarse nunca. El test está verde, pero no comprueba nada.",
		},
		{
			speaker: "May",
			text: "Ese es el peor tipo de fallo. Un test que falla te avisa. Un test que pasa sin comprobar te da una confianza falsa, y la regresión llega a producción con el visto bueno de CI.",
		},
		{
			speaker: "David",
			text: "Exactamente. Y es un cambio silencioso: no hay error de tipos necesariamente, no hay aviso en tiempo de ejecución. La única defensa es buscar en tu suite los patrones resolves y rejects sin await delante, y asegurarte de que el test es asíncrono.",
		},
		{
			speaker: "May",
			text: "Hay un cuarto cambio que también puede morder: los mocks.",
		},
		{
			speaker: "David",
			text: "Sí. Las llamadas a vi punto mock y jest punto mock en el nivel superior ahora se elevan por encima de los imports, como hace Vitest, y los mocks ya no se filtran entre ficheros de test. Si tu suite dependía de ese filtrado, y mucha gente depende sin saberlo, los tests empezarán a fallar de formas raras o a pasar por la razón equivocada. La solución es declarar las variables compartidas con vi punto hoisted.",
		},
		{
			speaker: "May",
			text: "Vale, hagamos la lista práctica. Si uso Bun y quiero actualizar a la uno punto cinco, ¿qué reviso antes de darle a upgrade?",
		},
		{
			speaker: "David",
			text: "Cuatro cosas. Una: tus scripts de desarrollo. Si lanzas el servidor sin hot ni watch, añade la bandera. Dos: tus pipelines de compilación, sobre todo staging y test, para confirmar qué fichero de entorno se está incrustando. Tres: busca aserciones asíncronas sin await en toda la suite. Y cuatro: revisa los mocks de nivel superior y si algún test dependía de que un mock se filtrara a otro fichero.",
		},
		{
			speaker: "May",
			text: "Y una quinta, más general: fija la versión de Bun en CI. Si tu pipeline instala la última versión automáticamente, un cambio de defaults como este entra un lunes por la mañana sin que nadie lo haya pedido.",
		},
		{
			speaker: "David",
			text: "Muy importante. Esto vale para Bun y para cualquier herramienta: el runtime es parte de tu sistema, y actualizarlo es un cambio que merece su propio commit, con la suite corriendo antes y después.",
		},
		{
			speaker: "May",
			text: "Me gusta la lectura de fondo de esta historia. Los tres cambios van en la misma dirección: que el comportamiento por defecto sea el de producción y el estándar. Servidor en producción, compilación en producción, aserciones como en Jest. Es Bun madurando y alineándose con lo que la gente espera.",
		},
		{
			speaker: "David",
			text: "Sí, y es el patrón clásico de las herramientas que crecen: los defaults cómodos para empezar se convierten en trampas en producción, y llega un momento en que hay que cambiarlos aunque rompan cosas. La pregunta no es si el cambio es correcto, que lo es. La pregunta es si tu equipo se entera antes o después.",
		},
		{
			speaker: "May",
			text: "¿Y qué hacemos con bun check? Porque mucha gente, nosotros incluidos, lo usa como sustituto rápido del comprobador de tipos de TypeScript.",
		},
		{
			speaker: "David",
			text: "Sigue ahí y mejora, pero ojo: sigue la línea de TypeScript siete, así que puede reportar errores nuevos que antes no veías. Eso no es un fallo, es el comprobador haciendo su trabajo, pero conviene saberlo antes de que CI se ponga roja por errores que no has introducido tú.",
		},
		{ speaker: "May", text: "Resumen del episodio en una frase." },
		{
			speaker: "David",
			text: "Bun uno punto cinco es una gran actualización con defaults más seguros, pero actualízala como un cambio de infraestructura, no como un parche: revisa servidor, compilación, aserciones asíncronas y mocks, y desconfía de cualquier test verde que no hayas visto fallar nunca.",
		},
		{
			speaker: "May",
			text: "Verde que no comprueba. Me quedo con eso. Gracias por escucharnos, y nos oímos en el próximo episodio de Nómada digital.",
		},
	],
	"ingenieria-de-contexto": [
		{
			speaker: "David",
			text: "Bienvenidos a Nómada digital. Hoy dejamos el resumen de noticias y hacemos un episodio especial sobre ingeniería de contexto, o context engineering, que es probablemente la disciplina que más va a cambiar cómo trabajamos con agentes en los próximos años.",
		},
		{
			speaker: "May",
			text: "Y la pregunta de fondo es sencilla. Si los modelos cada vez aceptan ventanas de contexto más grandes, ¿por qué importa tanto lo que metemos dentro?",
		},
		{
			speaker: "David",
			text: "Porque aceptar no es lo mismo que usar bien. Pero empecemos por el origen. El término se popularizó en junio de dos mil veinticinco. Tobi Lütke, el consejero delegado de Shopify, dijo que prefería hablar de ingeniería de contexto antes que de ingeniería de prompts, porque describe mejor la habilidad central: darle al modelo todo el contexto necesario para que la tarea sea resoluble.",
		},
		{
			speaker: "May",
			text: "Y unos días después, Andrej Karpathy lo resumió con la frase que hoy cita todo el mundo: la ingeniería de contexto es el delicado arte y ciencia de llenar la ventana de contexto con justo la información correcta para el siguiente paso.",
		},
		{
			speaker: "David",
			text: "Fíjate en las dos palabras clave: justo, y siguiente paso. No toda la información posible, y no para siempre, sino la correcta para la decisión inmediata. Eso ya suena a arquitectura de sistemas, no a redacción de prompts.",
		},
		{
			speaker: "May",
			text: "¿Cuál es entonces la diferencia práctica con el prompt engineering de toda la vida?",
		},
		{
			speaker: "David",
			text: "El prompt engineering optimiza una instrucción: cómo formulas la pregunta. La ingeniería de contexto optimiza todo lo que el modelo ve cuando lee esa pregunta: las instrucciones del sistema, las herramientas disponibles, los documentos recuperados, la memoria, el historial de la conversación y los resultados de llamadas anteriores. Y además lo hace en cada llamada, no una sola vez.",
		},
		{
			speaker: "May",
			text: "Es decir, el prompt es una frase. El contexto es el sistema que rodea a la frase.",
		},
		{
			speaker: "David",
			text: "Exacto. En septiembre de dos mil veinticinco, el equipo de inteligencia artificial aplicada de Anthropic publicó su guía de ingeniería de contexto eficaz para agentes, y la define como la evolución natural del prompt engineering. Su idea central me parece la más útil de todo el episodio: el contexto es un recurso finito, con un presupuesto de atención.",
		},
		{
			speaker: "May",
			text: "Presupuesto de atención. Cada token que añades gasta algo de ese presupuesto.",
		},
		{
			speaker: "David",
			text: "Eso es. En un transformer, cada token atiende a todos los demás, así que las relaciones crecen con el cuadrado del número de tokens. Y los modelos han visto en entrenamiento muchas menos secuencias muy largas que cortas. El resultado no es un acantilado, es una pendiente: a medida que llenas la ventana, la precisión para recordar y razonar a larga distancia se degrada poco a poco.",
		},
		{
			speaker: "May",
			text: "Ese fenómeno tiene nombre propio: context rot, la podredumbre del contexto.",
		},
		{
			speaker: "David",
			text: "Sí. Chroma publicó en julio de dos mil veinticinco un informe técnico evaluando dieciocho modelos de lenguaje, manteniendo la dificultad de la tarea constante y variando solo la longitud de la entrada. La conclusión fue que el rendimiento se degrada de forma consistente al crecer la entrada, incluso en tareas sencillas, y que los distractores, documentos irrelevantes que se parecen a la respuesta, hacen daño desde el primero.",
		},
		{
			speaker: "May",
			text: "El dato que más me impactó de ese estudio es el de memoria conversacional. Con un contexto enfocado de unos trescientos tokens, todos los modelos rendían mejor que con el contexto completo de unos ciento trece mil tokens. La respuesta estaba en ambos casos. Lo único que cambiaba era la curaduría.",
		},
		{
			speaker: "David",
			text: "Ese es el argumento comercial y técnico a la vez. La ventana anunciada es un número de marketing. La especificación que importa es la calidad de recuerdo con tu carga real. Y de ahí sale el principio guía de Anthropic: encuentra el conjunto más pequeño posible de tokens de alta señal que maximice la probabilidad del resultado que buscas.",
		},
		{
			speaker: "May",
			text: "Vale, bajemos a tierra. ¿Qué entra en ese conjunto y cómo se cura cada pieza?",
		},
		{
			speaker: "David",
			text: "Cuatro componentes. Primero, las instrucciones del sistema. Anthropic habla de la altitud correcta: ni lógica rígida llena de condicionales frágiles, ni consejos vagos que no dan señal. Instrucciones claras, en secciones bien delimitadas, empezando por lo mínimo y añadiendo solo lo que corrige fallos observados.",
		},
		{
			speaker: "May",
			text: "Segundo, las herramientas. Si un humano no sabe qué herramienta elegir entre las disponibles, el agente tampoco. Herramientas con propósito claro, poco solapamiento y robustas ante errores. Cada esquema de herramienta cuesta tokens en cada llamada, se use o no.",
		},
		{
			speaker: "David",
			text: "Tercero, los ejemplos. Un puñado de ejemplos canónicos y diversos enseña más que una lista interminable de reglas para casos borde. Y cuarto, los datos recuperados. Aquí hay un cambio de paradigma interesante: frente a precargar todo con búsqueda semántica, el enfoque justo a tiempo guarda referencias ligeras, rutas de ficheros o consultas almacenadas, y carga el dato cuando hace falta usando herramientas.",
		},
		{
			speaker: "May",
			text: "Que es lo que hace un agente de código cuando explora un repositorio en vez de tragárselo entero. Aunque explorar en tiempo de ejecución es más lento y puede gastar contexto en callejones sin salida.",
		},
		{
			speaker: "David",
			text: "Por eso Anthropic recomienda el híbrido: algo de contexto cargado al principio para ir rápido, como los ficheros de reglas del proyecto, y exploración para el resto. Y su regla general es muy de ingeniero: haz lo más simple que funcione.",
		},
		{
			speaker: "May",
			text: "¿Y cuando la tarea es larga de verdad, de esas que superan la ventana entera?",
		},
		{
			speaker: "David",
			text: "Tres técnicas. Compactación: resumir el historial cuando se acerca el límite, conservando decisiones, arquitectura y ficheros recientes. Notas estructuradas: que el agente escriba fuera de la ventana lo que necesitará después, como una memoria de trabajo persistente. Y subagentes: delegar exploración a contextos separados que devuelven resúmenes cortos, de mil a dos mil tokens, tras revisar decenas de miles.",
		},
		{
			speaker: "May",
			text: "Esto conecta con algo que repetimos mucho en este programa: el valor se mueve del modelo al arnés. La ingeniería de contexto es, en el fondo, diseñar ese arnés como diseñarías cualquier sistema distribuido: qué estado guardas, dónde, con qué frescura y con qué permisos.",
		},
		{
			speaker: "David",
			text: "Y ahí aparece la comparación con la recuperación aumentada, el famoso RAG. El RAG clásico recupera fragmentos parecidos a la pregunta en el momento de responder. El contexto compilado, en cambio, mantiene conocimiento curado y actualizado de antemano, con procedencia y reglas de acceso. No son enemigos: son dos estrategias de selección con costes distintos. Recuperar tarde da frescura pero depende de la similitud; compilar antes da consistencia pero exige mantenimiento.",
		},
		{
			speaker: "May",
			text: "¿Cuáles son los fallos típicos que veis cuando un agente se comporta mal y la culpa no es del modelo?",
		},
		{
			speaker: "David",
			text: "Casi siempre son fallos de contexto. Información correcta enterrada entre ruido. Datos obsoletos que contradicen a los nuevos. Instrucciones que se pisan entre sí. Herramientas que se solapan y el modelo elige la equivocada. Historial tan largo que la decisión importante de hace una hora queda diluida. O memoria que guarda hechos sin fecha ni fuente, y nadie sabe si siguen siendo verdad.",
		},
		{
			speaker: "May",
			text: "La lista de comprobación que propone la comunidad es útil: contexto envenenado, contexto distraído, contexto confuso y contexto contradictorio. Cuatro formas de fallar sin que el modelo haya cambiado.",
		},
		{
			speaker: "David",
			text: "Y las prácticas que lo evitan suenan familiares para cualquier arquitecto backend. Trata el contexto como una interfaz con presupuesto: mide cuántos tokens consume cada componente. Versiona las instrucciones como código. Da a cada herramienta un contrato claro y errores accionables. Guarda la memoria con procedencia y caducidad. Y evalúa con tareas reales, variando la longitud, no solo con la aguja en el pajar.",
		},
		{
			speaker: "May",
			text: "Añadiría una más: diseña para la compactación desde el principio. Si tu agente no puede resumir su estado sin perder las decisiones, tu estado está mal modelado. Es el mismo problema que diseñar un agregado que se puede reconstruir desde sus eventos.",
		},
		{
			speaker: "David",
			text: "Esa analogía me gusta. El contexto es el estado en memoria del agente, y la ingeniería de contexto es decidir qué parte de ese estado merece estar caliente, qué parte vive en disco y qué parte se descarta. Como una caché, pero donde el coste de un fallo no es latencia, es una respuesta plausible y equivocada.",
		},
		{
			speaker: "May",
			text: "Recapitulemos. Uno: el contexto es un presupuesto de atención finito, y más tokens no significa mejor respuesta, como midió Chroma con dieciocho modelos.",
		},
		{
			speaker: "David",
			text: "Dos: el objetivo es el conjunto más pequeño de tokens de alta señal, curado en cada llamada: instrucciones a la altitud correcta, pocas herramientas claras, ejemplos canónicos y datos justo a tiempo.",
		},
		{
			speaker: "May",
			text: "Y tres: para tareas largas, compactación, notas estructuradas y subagentes. En resumen, menos prompt mágico y más arquitectura.",
		},
		{
			speaker: "David",
			text: "Si te llevas una sola idea, que sea esta: cuando tu agente falle, antes de cambiar de modelo o reescribir el prompt, mira qué estaba viendo en ese momento. Nueve de cada diez veces, el bug está en el contexto. Nos escuchamos en el próximo episodio de Nómada digital.",
		},
	],
	"resumen-tech-semana-2026-51": [
		{
			speaker: "David",
			text: "Bienvenido a tu resumen tech de la semana. Soy Kuko, y conmigo está Alex. Hoy es domingo veinte de diciembre, y vamos a repasar lo que pasó entre el catorce y el veinte: modelos abiertos que ya corren en tu máquina, un agente de código que cambia de modelo a mitad de tarea, una mejora de seguridad en GitHub que elimina claves privadas, y un fallo crítico en Keycloak que conviene parchear ya.",
		},
		{
			speaker: "May",
			text: "Suena a semana densa. Si tuvieras que quedarte con una idea, ¿cuál sería?",
		},
		{
			speaker: "David",
			text: "Que la conversación se está moviendo del modelo al sistema que lo rodea. Dónde corre, con qué credenciales actúa, y qué pasa cuando algo falla. Empezamos por Meta, que el viernes dieciocho lanzó Muse Glimmer uno punto cinco.",
		},
		{ speaker: "May", text: "¿Qué es exactamente?" },
		{
			speaker: "David",
			text: "Un modelo abierto de unos treinta mil millones de parámetros, bajo licencia Apache dos punto cero, pensado para agentes y código en local. Corre sin conexión en un Mac o en un PC con una sola GPU de consumo, usando las versiones cuantizadas a cuatro bits, que apuntan a máquinas de veinticuatro a treinta y dos gigas de memoria gráfica. Acepta texto, imágenes y vídeo, tiene una ventana de contexto de más de un millón de tokens, y Meta publicó también su propio motor de inferencia local, con servidor HTTP y llamada a herramientas.",
		},
		{
			speaker: "May",
			text: "¿Y rinde, o es el típico modelo local simpático pero flojo?",
		},
		{
			speaker: "David",
			text: "Según Artificial Analysis, que lo midió el mismo día del lanzamiento, es el modelo abierto más fuerte por debajo de cuarenta mil millones de parámetros en su índice de inteligencia. Ojo, son cifras de un índice concreto y con el esfuerzo de razonamiento al máximo, así que tómalo como señal, no como verdad absoluta. Lo importante para un arquitecto es otra cosa: un agente de código competente ya puede vivir dentro de tu red, sin mandar el código a una API externa. Eso cambia el análisis de privacidad y de coste para equipos en banca o salud.",
		},
		{
			speaker: "May",
			text: "Aunque con pesos abiertos, las protecciones se pueden quitar con un ajuste fino. La propia Meta lo advierte.",
		},
		{
			speaker: "David",
			text: "Exacto, y ese es el matiz que hay que repetir en cada reunión. Abierto no significa seguro por defecto, significa auditable y controlable por ti. La responsabilidad se mueve a tu tejado.",
		},
		{
			speaker: "May",
			text: "Y no fue el único lanzamiento abierto de la semana. Mistral también se movió, ¿no?",
		},
		{
			speaker: "David",
			text: "Sí, el jueves diecisiete Mistral publicó en vista previa Mistral cinco Flash y Mistral cinco Nano, preentrenados junto a Nvidia. Son modelos de mezcla de expertos: Flash suma unos cuatrocientos veintidós mil millones de parámetros totales con unos veinticuatro mil millones activos por token, y Nano unos noventa y cinco mil millones con unos siete mil millones activos. Ambos con contexto de un millón de tokens y entrada de texto e imagen.",
		},
		{ speaker: "May", text: "Eso ya no corre en mi portátil." },
		{
			speaker: "David",
			text: "Nano, según Mistral, cabe en una sola GPU Hopper de centro de datos. Flash ya pide varias. Es otro segmento: no es tu máquina, es tu clúster o tu proveedor. Y aquí el detalle que importa es la licencia. No es Apache ni MIT limpio: es una licencia propia, una MIT modificada, que exige acuerdo comercial separado si ofreces el modelo como servicio o si tu grupo factura más de mil millones de dólares al año. Para un indie que lo usa en su producto, probablemente sin problema. Para quien lo revende como API, hay que leer la letra pequeña antes de construir encima.",
		},
		{
			speaker: "May",
			text: "O sea, dos filosofías la misma semana: Meta empuja el agente local con licencia permisiva, y Mistral empuja el modelo grande abierto con condiciones comerciales.",
		},
		{
			speaker: "David",
			text: "Y en medio, la tercera noticia: Perplexity lanzó el diecisiete Perplexity for Engineering, su agente de código, en la aplicación de Mac y en una herramienta de línea de comandos para Mac y Linux.",
		},
		{
			speaker: "May",
			text: "Otro agente más. ¿Qué lo diferencia de Claude Code o Codex?",
		},
		{
			speaker: "David",
			text: "Dos cosas. La primera, puedes cambiar de modelo frontera a mitad de tarea sin perder el contexto, porque el contexto vive en el arnés, en lo que ellos llaman Code Mode, y no dentro de un modelo concreto. Puedes empezar con un modelo, seguir con otro de otro proveedor, y usar un tercero como crítico que revisa el trabajo. La segunda, el código se ejecuta donde tú digas: tu portátil, un servidor Linux remoto por SSH, o su nube. Y tienen agentes persistentes que siguen trabajando cuando cierras el portátil.",
		},
		{ speaker: "May", text: "¿Y el número que presumen?" },
		{
			speaker: "David",
			text: "Primer puesto en un índice independiente de agentes de código, con sesenta coma dos puntos. Pero con asterisco: la configuración ganadora usa dos modelos, uno escribe y otro revisa, y el coste por tarea es de los más altos de la tabla. La lección no es el ranking. La lección es que el activo ya no es el modelo, es el arnés: el contexto acumulado, las herramientas, las decisiones del repositorio. Quien controle el arnés, controla el flujo de trabajo, y cambiar de modelo se vuelve una decisión de coste y latencia, no una migración.",
		},
		{
			speaker: "May",
			text: "Eso conecta con lo de GitHub, ¿verdad? Porque si los agentes actúan por ti, las credenciales importan más que nunca.",
		},
		{
			speaker: "David",
			text: "Justo. El viernes dieciocho GitHub abrió en vista previa pública la federación de carga de trabajo para GitHub Apps. Hasta ahora, para que un flujo de Actions actuara como una GitHub App, guardabas la clave privada de la app en los secretos del repositorio. Una clave estática, de larga vida, que si se filtra, compromete la app entera.",
		},
		{ speaker: "May", text: "¿Y ahora?" },
		{
			speaker: "David",
			text: "Ahora defines una política de confianza en la app: este repositorio, este archivo de flujo, esta rama, estos eventos. Cuando el flujo corre, presenta su token de identidad OIDC, y GitHub le entrega un token de instalación de corta vida. Sin clave privada en los secretos, sin rotación manual. Hay que usar la acción oficial en su versión tres punto cinco o posterior, pasar el identificador de cliente en vez del identificador de app, y conceder el permiso de escritura de token de identidad, que suena a mucho pero solo permite pedir ese token.",
		},
		{ speaker: "May", text: "Limitaciones de la vista previa." },
		{
			speaker: "David",
			text: "Varias, y conviene conocerlas antes de migrar. Solo apps privadas instalables en su propia organización, y flujos de esa misma organización. Máximo diez políticas por app, y cada política cubre un solo flujo en un solo repositorio y una sola rama. Si tu app actúa en treinta repositorios, todavía no puedes migrarlo todo. Y un detalle que GitHub no subraya: borrar el secreto no revoca la clave antigua. La clave sigue existiendo hasta que la elimines en la app, así que la migración completa incluye ese paso final.",
		},
		{
			speaker: "May",
			text: "Aun así, es la dirección correcta. Identidades efímeras en vez de secretos eternos. Y hablando de identidad, llegamos al susto de la semana.",
		},
		{
			speaker: "David",
			text: "Keycloak. El martes quince Red Hat desveló un fallo crítico en el identity brokering, el mecanismo con el que un realm delega el inicio de sesión en un proveedor externo, como Google o Entra ID. La puntuación es nueve coma seis sobre diez.",
		},
		{ speaker: "May", text: "¿Qué permite exactamente?" },
		{
			speaker: "David",
			text: "Que alguien con una cuenta válida en el proveedor externo de confianza cambie el usuario activo de la sesión a mitad del flujo y entre como cualquier usuario local, incluido un administrador del realm, sin su contraseña y sin su segundo factor. El problema de fondo es de diseño: al completar el flujo, Keycloak anotaba en la sesión que el paso había terminado, pero no quién lo había completado. Esa marca no estaba atada al usuario.",
		},
		{ speaker: "May", text: "¿Hay explotación en la calle?" },
		{
			speaker: "David",
			text: "A fecha de esta semana no hay explotación confirmada en el mundo real, pero sí hay código de prueba de concepto público desde el día siguiente a la desvelación. Y no hay mitigación oficial: la única corrección es actualizar. La versión comunitaria corregida es la veintiséis punto ocho punto tres, publicada el mismo día quince, y Red Hat sacó sus construcciones corregidas en paralelo. Si tu despliegue no usa identity brokering, no estás expuesto por esta vía. Si lo usa, esto es trabajo de esta semana, no del próximo sprint.",
		},
		{ speaker: "May", text: "¿Y después de parchear?" },
		{
			speaker: "David",
			text: "Revisar. Parchear cierra el agujero, pero no deshace lo que alguien pudiera haber hecho con una sesión de administrador secuestrada. Toca mirar inicios de sesión de administradores, usuarios nuevos, cambios en clientes y proveedores de identidad, y credenciales emitidas desde el quince. En sistemas de identidad, el parche es el principio de la respuesta, no el final.",
		},
		{
			speaker: "May",
			text: "Recapitulemos entonces. ¿Con qué te quedas de la semana?",
		},
		{
			speaker: "David",
			text: "Con tres ideas. Primera, el agente local ya es viable: un modelo abierto competente corre en tu hardware, y eso reordena privacidad y costes. Segunda, el valor se está yendo al arnés y a la identidad: cambiar de modelo a mitad de tarea y credenciales efímeras en vez de claves eternas son la misma historia, sistemas que gobiernan a los agentes. Y tercera, la de siempre: tu servidor de identidad es la pieza que no puede esperar. Si usas Keycloak con proveedor externo, actualiza y revisa registros.",
		},
		{ speaker: "May", text: "Buen resumen. La semana que viene, más." },
		{
			speaker: "David",
			text: "Eso es todo por hoy. Gracias por escuchar, y nos oímos el próximo domingo con el resumen tech de la semana.",
		},
	],
};
