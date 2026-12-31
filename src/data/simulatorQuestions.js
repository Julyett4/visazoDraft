// Base de datos expandida de preguntas para el Simulador de Entrevista Consular
// Contiene 90 preguntas divididas en 5 categorías de riesgo e intención consular.

export const POOL_PREGUNTAS = [
  // ==========================================
  // I. PROPÓSITO Y DETALLES DEL VIAJE
  // ==========================================
  {
    id: "p1",
    categoria: "proposito",
    pregunta: "¿Cuál es el propósito de su viaje a los Estados Unidos?",
    rojo: "Voy a pasear un rato, conocer lo que pueda y ver si visito a algunos conocidos.",
    verde: "El propósito de mi viaje es exclusivamente turístico. Planeo visitar la ciudad de Nueva York para conocer sus atracciones principales durante mis vacaciones.",
    criterios: ["¿Fuiste directo al grano?", "¿Evitaste mencionar términos vagos como 'pasear'?", "¿Estableciste la intención turística de forma clara?"]
  },
  {
    id: "p2",
    categoria: "proposito",
    pregunta: "¿A qué ciudad específica de los Estados Unidos piensa viajar?",
    rojo: "No lo tengo muy claro, donde me lleve el avión o donde me salga más barato.",
    verde: "Mi destino principal es Miami, Florida. Tengo reservas temporales de hospedaje en el sector de Brickell para mi estadía.",
    criterios: ["¿Mencionaste un destino geográfico específico?", "¿Demostraste tener una planeación básica del alojamiento?", "¿Tu respuesta fue corta?"]
  },
  {
    id: "p3",
    categoria: "proposito",
    pregunta: "¿Por qué quiere viajar a los Estados Unidos en este momento?",
    rojo: "Porque ahora estoy sin trabajo y tengo tiempo libre de sobra.",
    verde: "Porque coincide con mi periodo vacacional laboral aprobado en mi empresa y he completado el presupuesto de ahorro para este viaje.",
    criterios: ["¿Vinculaste el momento del viaje con tu estabilidad local (vacaciones)?", "¿Evitaste dar la idea de que viajas por desocupación?", "¿Transmitiste seguridad?"]
  },
  {
    id: "p4",
    categoria: "proposito",
    pregunta: "¿Cuánto tiempo planea quedarse en el país?",
    rojo: "Me gustaría quedarme unos 3 meses o el máximo tiempo que me dé el cónsul al entrar.",
    verde: "Mi viaje está programado para una duración de 10 días, saliendo el día [Fecha] y regresando el [Fecha] para retomar mis labores.",
    criterios: ["¿Estableciste una duración corta y lógica para un turista (menos de 2 semanas)?", "¿Mencionaste tu fecha de retorno?", "¿Evitaste mostrar intenciones de estadías largas?"]
  },
  {
    id: "p5",
    categoria: "proposito",
    pregunta: "¿En qué fecha tiene programado viajar?",
    rojo: "No sé, cuando me den la visa compro los tiquetes a ver para cuándo consigo.",
    verde: "Tengo proyectado viajar en la semana de receso de octubre, específicamente del 12 al 22 de ese mes.",
    criterios: ["¿Diste un rango de fechas estimadas concreto?", "¿Demostraste planificación sin haber comprado tiquetes aún?", "¿Fuiste breve?"]
  },
  {
    id: "p6",
    categoria: "proposito",
    pregunta: "¿Dónde se va a hospedar durante su estadía?",
    rojo: "En la casa de unos amigos de mis papás, no sé bien la dirección pero ellos me recogen.",
    verde: "Me hospedaré en el Hotel Riu Plaza en Miami Beach. Ya cuento con la cotización y dirección del establecimiento.",
    criterios: ["¿Mencionaste un hotel u hospedaje con nombre propio?", "¿Evitaste sonar dependiente de amigos informales?", "¿Demostraste claridad en tu itinerario?"]
  },
  {
    id: "p7",
    categoria: "proposito",
    pregunta: "¿Qué lugares o atracciones turísticas piensa visitar?",
    rojo: "No sé, lo que me recomienden allá cuando llegue.",
    verde: "Planeo visitar el Museo de Arte de Miami, el distrito de Wynwood y realizar compras en el centro comercial Dolphin Mall.",
    criterios: ["¿Nombraste al menos 2 atracciones turísticas reales de la ciudad destino?", "¿Mostraste interés genuino en hacer turismo?", "¿Fuiste específico?"]
  },
  {
    id: "p8",
    categoria: "proposito",
    pregunta: "¿Viaja solo o acompañado?",
    rojo: "Viajo solo pero allá me voy a encontrar con un grupo de amigos que me están esperando.",
    verde: "Viajo de manera individual en este viaje. Mis compromisos laborales exigen mi retorno y viajo solo por descanso.",
    criterios: ["¿Respondiste con la verdad de forma concisa?", "¿Evitaste sembrar dudas sobre un grupo de conocidos esperándote?", "¿Tu tono fue natural?"]
  },
  {
    id: "p9",
    categoria: "proposito",
    pregunta: "(Si viaja acompañado) ¿Qué parentesco tiene con las personas que viajan con usted?",
    rojo: "Viajo con unos amigos de toda la vida y unos primos lejanos.",
    verde: "Viajo acompañado de mi cónyuge y nuestro hijo menor. Es un viaje de vacaciones de nuestro núcleo familiar.",
    criterios: ["¿Aclaraste el parentesco directo (cónyuge, hijos, padres)?", "¿Enfatizaste la unidad del grupo familiar que regresa unido?", "¿Fuiste conciso?"]
  },
  {
    id: "p10",
    categoria: "proposito",
    pregunta: "¿Tiene algún itinerario de viaje organizado?",
    rojo: "No, la verdad voy a improvisar y ver qué resulta día a día.",
    verde: "Sí, tengo un itinerario básico: los primeros tres días serán en Orlando para los parques, y los últimos cuatro en Miami para retorno.",
    criterios: ["¿Resumiste tu itinerario en menos de 15 segundos?", "¿Demostraste orden en la planeación?", "¿Evitaste sonar dubitativo?"]
  },

  // ==========================================
  // II. LAZOS ECONÓMICOS Y PROFESIONALES
  // ==========================================
  {
    id: "p11",
    categoria: "economico",
    pregunta: "¿A qué se dedica actualmente en Colombia?",
    rojo: "Hago de todo un poco, ventas, arreglos, negocios independientes por ahí.",
    verde: "Trabajo como analista de desarrollo de software para una compañía de tecnología en Bogotá.",
    criterios: ["¿Diste tu cargo profesional exacto?", "¿Evitaste la informalidad al describir tu trabajo?", "¿Tu tono fue profesional?"]
  },
  {
    id: "p12",
    categoria: "economico",
    pregunta: "¿Cuál es el nombre de la empresa donde trabaja?",
    rojo: "Es una empresa pequeña de un conocido, se llama algo de sistemas.",
    verde: "Trabajo para la empresa de servicios tecnológicos Novasoft S.A.S.",
    criterios: ["¿Mencionaste el nombre comercial o razón social con precisión?", "¿Mostraste seguridad al nombrarla?", "¿Fuiste directo?"]
  },
  {
    id: "p13",
    categoria: "economico",
    pregunta: "¿Qué cargo ocupa y cuáles son sus funciones principales?",
    rojo: "Soy el que hace todo en la oficina, desde facturas hasta responder llamadas.",
    verde: "Ocupo el cargo de Coordinador de Operaciones. Mis funciones principales son la gestión de inventarios y supervisión del personal de bodega.",
    criterios: ["¿Mencionaste un rol corporativo claro?", "¿Resumiste tus funciones en una sola oración técnica?", "¿Evitaste descripciones informales?"]
  },
  {
    id: "p14",
    categoria: "economico",
    pregunta: "¿Hace cuánto tiempo trabaja en esa empresa?",
    rojo: "Llevo unos meses, todavía estoy a prueba a ver si me dejan fijo.",
    verde: "Llevo laborando en la empresa de forma continua desde hace 3 años y 4 meses.",
    criterios: ["¿Mencionaste una antigüedad exacta en años y meses?", "¿Demostraste estabilidad laboral?", "¿Fuiste breve?"]
  },
  {
    id: "p15",
    categoria: "economico",
    pregunta: "¿Cuánto es su salario o ingreso mensual neto?",
    rojo: "Gano el mínimo legal pero a veces me dan bonos por debajo de cuerda.",
    verde: "Mi salario neto promedio mensual consignado en mi cuenta es de $3.200.000 pesos colombianos.",
    criterios: ["¿Diste una cifra exacta consistente con tus extractos?", "¿Evitaste mencionar ingresos informales o no demostrables?", "¿Mostraste seguridad en las cifras?"]
  },
  {
    id: "p16",
    categoria: "economico",
    pregunta: "(Si es independiente) ¿A qué se dedica su negocio y hace cuánto tiempo funciona?",
    rojo: "Tengo un localito que abrí hace poco a ver si da plata, vendo ropa.",
    verde: "Soy propietario de un establecimiento comercial de distribución de insumos médicos. El negocio cuenta con registro mercantil desde hace 5 años.",
    criterios: ["¿Describiste tu negocio con formalidad empresarial?", "¿Mencionaste la antigüedad del registro legal?", "¿Demostraste solidez económica?"]
  },
  {
    id: "p17",
    categoria: "economico",
    pregunta: "¿Quién va a financiar los gastos de su viaje?",
    rojo: "Un amigo que vive allá me dijo que me pagaba todo con tal de que fuera.",
    verde: "El viaje es financiado en su totalidad con mis propios recursos, provenientes de mis ahorros personales de trabajo.",
    criterios: ["¿Estableciste la autofinanciación (o patrocinio directo de padres/cónyuge)?", "¿Evitaste mencionar a terceros no familiares como financistas?", "¿Tu respuesta fue rotunda?"]
  },
  {
    id: "p18",
    categoria: "economico",
    pregunta: "(Si alguien más paga) ¿A qué se dedica la persona que pagará su viaje?",
    rojo: "Es mi novio que vive allá y trabaja en construcción o algo así.",
    verde: "El viaje lo financia mi padre. Él es Ingeniero Civil y trabaja como director de proyectos para una constructora local.",
    criterios: ["¿Describiste la profesión e ingresos formales de tu patrocinador?", "¿Confirmaste que es un familiar de primer grado de consanguinidad?", "¿Fuiste preciso?"]
  },
  {
    id: "p19",
    categoria: "economico",
    pregunta: "¿Tiene usted casa propia, apartamento o algún bien inmueble en Colombia?",
    rojo: "No tengo nada a mi nombre, todo está a nombre de mis papás para evitar impuestos.",
    verde: "Sí, cuento con un apartamento registrado a mi nombre en la ciudad de Bogotá, del cual aporto las escrituras de propiedad.",
    criterios: ["¿Contestaste de manera honesta y directa?", "¿Evitaste justificaciones informales de tenencia de bienes?", "¿Demostraste arraigo patrimonial?"]
  },
  {
    id: "p20",
    categoria: "economico",
    pregunta: "¿Qué otros ingresos percibe aparte de su salario principal?",
    rojo: "Hago apuestas deportivas y negocios informales los fines de semana.",
    verde: "Percibo ingresos adicionales por concepto de arrendamiento de un local comercial de mi propiedad, debidamente declarados.",
    criterios: ["¿Mencionaste ingresos legítimos y declarables?", "¿Evitaste actividades informales o de azar?", "¿Diste seguridad?"]
  },

  // ==========================================
  // III. LAZOS FAMILIARES Y PERSONALES
  // ==========================================
  {
    id: "p21",
    categoria: "familiar",
    pregunta: "¿Es usted casado/a, soltero/a o vive en unión libre?",
    rojo: "Soy soltero pero tengo una pareja con la que vivo hace un tiempo informal.",
    verde: "Soy casado legalmente. Mi cónyuge permanece en nuestro país debido a sus compromisos laborales.",
    criterios: ["¿Respondiste exactamente tu estado civil legal coincidente con el DS-160?", "¿Fuiste breve y preciso?", "¿Evitaste dar rodeos informales?"]
  },
  {
    id: "p22",
    categoria: "familiar",
    pregunta: "¿A qué se dedica su cónyuge?",
    rojo: "Ella no hace mucho, cuida la casa y a veces vende cosas en catálogo.",
    verde: "Mi cónyuge se desempeña como Administradora de Empresas en el sector bancario local.",
    criterios: ["¿Definiste su profesión o rol laboral formalmente?", "¿Demostraste estabilidad en la unidad familiar?", "¿Fuiste directo?"]
  },
  {
    id: "p23",
    categoria: "familiar",
    pregunta: "¿Tiene hijos? ¿De qué edades?",
    rojo: "Tengo un hijo por fuera de mi relación actual que tiene como 8 años.",
    verde: "Sí, tengo dos hijos. Tienen 6 y 10 años de edad, y se encuentran cursando sus estudios escolares.",
    criterios: ["¿Mencionaste la cantidad y edades exactas de tus hijos?", "¿Mostraste que tu núcleo familiar tiene raíces sólidas (estudios)?", "¿Fuiste conciso?"]
  },
  {
    id: "p24",
    categoria: "familiar",
    pregunta: "¿Sus hijos viajarán con usted o se quedan en Colombia?",
    rojo: "Ellos se quedan con una tía, pero si me gusta allá luego veo cómo me los llevo.",
    verde: "Mis hijos permanecerán en Colombia bajo el cuidado de sus abuelos, ya que este es un viaje corto de carácter individual por turismo.",
    criterios: ["¿Aclaraste que permanecen en el país bajo cuidado familiar?", "¿Rechazaste cualquier idea de migración familiar diferida?", "¿Mantuviste seguridad?"]
  },
  {
    id: "p25",
    categoria: "familiar",
    pregunta: "¿Con quién vive actualmente en su ciudad de residencia?",
    rojo: "Vivo solo, no tengo muchas ataduras familiares en mi casa actual.",
    verde: "Actualmente resido con mis padres y hermanos en la vivienda familiar de propiedad de mi familia.",
    criterios: ["¿Mencionaste a tu núcleo familiar de convivencia?", "¿Demostraste tener una estructura de hogar estable?", "¿Fuiste conciso?"]
  },
  {
    id: "p26",
    categoria: "familiar",
    pregunta: "¿Tiene familiares que vivan legalmente en los Estados Unidos?",
    rojo: "No sé si están legales, creo que entraron con visa y se quedaron trabajando.",
    verde: "Sí, tengo un hermano que reside legalmente en Boston. Él cuenta con estatus de Residente Permanente.",
    criterios: ["¿Declaraste con total honestidad a tus parientes legalmente establecidos?", "¿Confirmaste su estatus legal explícitamente?", "¿Evitaste titubeos en el estatus legal?"]
  },
  {
    id: "p27",
    categoria: "familiar",
    pregunta: "(Si tiene familiares) ¿Cuál es el estatus migratorio de sus familiares allá?",
    rojo: "La verdad no les pregunto de eso, supongo que están en proceso de arreglar papeles.",
    verde: "Mi hermano tiene ciudadanía estadounidense y trabaja legalmente en la empresa X.",
    criterios: ["¿Diste el estatus exacto (Ciudadano, Residente, Visa de Trabajo)?", "¿Demostraste claridad y verdad?", "¿Fuiste directo?"]
  },
  {
    id: "p28",
    categoria: "familiar",
    pregunta: "¿Tiene amigos o conocidos viviendo en los Estados Unidos?",
    rojo: "Sí, tengo muchos amigos de mi barrio que se fueron el año pasado por la frontera.",
    verde: "No tengo familiares directos. Únicamente conocidos lejanos con los cuales no tengo relación de patrocinio ni planes de visita.",
    criterios: ["¿Marcaste distancia de conocidos informales o irregulares?", "¿Evitaste dar a entender que tienes una red de apoyo para quedarte?", "¿Fuiste claro?"]
  },
  {
    id: "p29",
    categoria: "familiar",
    pregunta: "¿Ha tenido familiares que hayan vivido en EE.UU. de forma ilegal o que se hayan quedado más tiempo?",
    rojo: "Mi tío se quedó hace unos años pero ya regresó, no pasó nada malo.",
    verde: "No, ningún familiar de mi línea directa ha infringido las normas migratorias de los Estados Unidos.",
    criterios: ["¿Respondiste con la verdad de manera profesional?", "¿Evitaste normalizar las infracciones migratorias?", "¿Mostraste respeto a las leyes?"]
  },
  {
    id: "p30",
    categoria: "familiar",
    pregunta: "¿Alguna vez ha tenido intención de vivir o trabajar en el exterior?",
    rojo: "Sí, si me sale una oportunidad de trabajo allá me quedaría de inmediato.",
    verde: "No, mis metas profesionales y mi estabilidad laboral y familiar están consolidadas aquí en mi país.",
    criterios: ["¿Negaste rotundamente la intención de migración ilegal o laboral sin visa de trabajo?", "¿Justificaste tu arraigo profesional local?", "¿Hablaste con firmeza?"]
  },

  // ==========================================
  // IV. HISTORIAL DE VIAJES Y ANTECEDENTES
  // ==========================================
  {
    id: "p31",
    categoria: "historial",
    pregunta: "¿Ha viajado anteriormente a los Estados Unidos?",
    rojo: "No, nunca me ha interesado hasta ahora que quiero ir a ver cómo es.",
    verde: "No he tenido la oportunidad de viajar a los Estados Unidos previamente; este sería mi primer viaje de turismo a ese destino.",
    criterios: ["¿Respondiste de manera directa?", "¿Evitaste sonar desinteresado o sospechoso en tus motivos anteriores?", "¿Fuiste conciso?"]
  },
  {
    id: "p32",
    categoria: "historial",
    pregunta: "(Si ya viajó) ¿Cuánto tiempo se quedó en su último viaje?",
    rojo: "Me quedé casi los 6 meses paseando, es que allá rinde mucho el tiempo.",
    verde: "En mi último viaje de turismo me quedé por un periodo de 12 días en la ciudad de Orlando, regresando en la fecha programada.",
    criterios: ["¿Declaraste la duración real y corta de tu último viaje?", "¿Evitaste confesar abusos del estatus de turista (overstay)?", "¿Fuiste preciso?"]
  },
  {
    id: "p33",
    categoria: "historial",
    pregunta: "¿Ha viajado a otros países en los últimos 5 años? ¿A cuáles?",
    rojo: "No he salido del país porque no me gusta viajar al exterior.",
    verde: "Sí, he realizado viajes internacionales a México (2022) y a Panamá (2024), ambos por motivos vacacionales cortos.",
    criterios: ["¿Listaste tus viajes recientes con años y motivos?", "¿Demostraste un historial de turista que regresa a su país?", "¿Fuiste breve?"]
  },
  {
    id: "p34",
    categoria: "historial",
    pregunta: "¿Le han negado la visa estadounidense anteriormente?",
    rojo: "No, pero a mi hermano sí y creo que por eso a mí también me la van a negar.",
    verde: "Sí, tuve una solicitud denegada en el año 2023 bajo la sección 214(b).",
    criterios: ["¿Declaraste la negación con total honestidad y sin justificaciones evasivas?", "¿Mencionaste el año exacto?", "¿Tu tono fue neutral?"]
  },
  {
    id: "p35",
    categoria: "historial",
    pregunta: "(Si se la negaron) ¿Sabe usted por qué le fue denegada la visa la última vez?",
    rojo: "El cónsul estaba de mal genio y no me quiso mirar los papeles que traía.",
    verde: "Considero que se debió a mi corta antigüedad laboral de ese momento. Ahora presento un perfil mucho más sólido y estable.",
    criterios: ["¿Evitaste culpar o hablar mal del cónsul anterior?", "¿Atribuiste la negación a un factor objetivo de tu perfil anterior que ya mejoró?", "¿Fuiste maduro?"]
  },
  {
    id: "p36",
    categoria: "historial",
    pregunta: "¿Alguna vez ha tenido problemas con las autoridades migratorias de algún país?",
    rojo: "Una vez me detuvieron un momento en la frontera pero al final me dejaron pasar.",
    verde: "No, nunca he registrado ningún inconveniente con autoridades migratorias o de aduanas de ningún país.",
    criterios: ["¿Contestaste de forma clara y directa?", "¿Evitaste detalles informales sospechosos si no hubo sanción legal?", "¿Tu tono fue transparente?"]
  },
  {
    id: "p37",
    categoria: "historial",
    pregunta: "¿Tiene antecedentes penales o ha sido arrestado alguna vez?",
    rojo: "Tuve una riña de joven pero eso ya quedó en el pasado y no tengo récord.",
    verde: "No he registrado antecedentes judiciales, arrestos ni procesos legales en curso en mi contra.",
    criterios: ["¿Afirmaste con total claridad tu récord limpio?", "¿Evitaste justificar incidentes menores innecesariamente?", "¿Hablaste con total seguridad?"]
  },
  {
    id: "p38",
    categoria: "historial",
    pregunta: "¿Cuál es su nivel de estudios alcanzado?",
    rojo: "Terminé el bachillerato pero no quise seguir estudiando porque no vale la pena.",
    verde: "Cuento con un título profesional universitario en Ingeniería de Sistemas obtenido en la Universidad Nacional.",
    criterios: ["¿Mencionaste tu máximo grado académico de forma profesional?", "¿Evitaste juicios de valor informales sobre la educación?", "¿Fuiste directo?"]
  },

  // ==========================================
  // V. CIERRE Y GARANTÍAS DE RETORNO
  // ==========================================
  {
    id: "p39",
    categoria: "garantias",
    pregunta: "¿Qué garantías tiene la embajada de que usted regresará a su país después de su viaje?",
    rojo: "Le doy mi palabra de honor de que voy a volver, soy una persona honesta.",
    verde: "Mi principal garantía es mi estabilidad laboral de 4 años en mi empresa, mi núcleo familiar y el apartamento de mi propiedad que tengo en Bogotá.",
    criterios: ["¿Mencionaste lazos tangibles de retorno (empleo, bienes, familia)?", "¿Evitaste dar 'palabras de honor' o promesas vacías?", "¿Tu respuesta fue contundente?"]
  },
  {
    id: "p40",
    categoria: "garantias",
    pregunta: "¿Hay alguna otra información que considere importante para su solicitud de visa?",
    rojo: "Quiero decir que de verdad necesito la visa porque tengo muchos deseos de conocer Disney.",
    verde: "Únicamente ratificar que mi intención es estrictamente turística y que cuento con los soportes de mi estabilidad en mi país.",
    criterios: ["¿Fuiste sumamente breve al cerrar la entrevista?", "¿Evitaste sonar suplicante o ansioso?", "¿Ratificaste tu propósito de turismo y retorno?"]
  },

  // ==========================================
  // POOL DE 50 PREGUNTAS ADICIONALES (CRITERIO AGENTE CONSULAR AMERICANO)
  // ==========================================
  {
    id: "c1",
    categoria: "economico",
    pregunta: "Si sus ingresos son de $1.200.000 COP, ¿cómo justifica gastar la mitad de sus ingresos anuales en dos semanas de turismo en Las Vegas?",
    rojo: "La verdad es que allá mis conocidos me van a regalar todo y a hospedar gratis.",
    verde: "Este viaje es fruto de un plan de ahorro estructurado durante 18 meses con este fin vacacional específico, sin afectar mi presupuesto corriente de vida.",
    criterios: ["¿Justificaste el origen de fondos con un ahorro programado?", "¿Evitaste sugerir dependencia total de terceros?", "¿Demostraste planificación financiera?"]
  },
  {
    id: "c2",
    categoria: "proposito",
    pregunta: "Usted dice que va a Disney World por dos semanas. ¿Por qué viaja solo a un parque de atracciones familiar?",
    rojo: "Voy a ver si me encuentro a alguien allá o si consigo amigos en el parque.",
    verde: "Es un viaje de interés personal en fotografía urbana y atracciones temáticas que he planificado individualmente aprovechando mis vacaciones.",
    criterios: ["¿Diste un motivo de viaje individual lógico y cultural?", "¿Evitaste dar la idea de soledad sospechosa o desocupación?", "¿Fuiste conciso?"]
  },
  {
    id: "c3",
    categoria: "economico",
    pregunta: "Usted tiene un negocio independiente. ¿Cómo sabemos que su negocio funciona realmente y no es solo un registro en papel?",
    rojo: "Yo le prometo que sí funciona, vendo mucho en efectivo y no declaro por eso.",
    verde: "Mi negocio cuenta con 4 años de actividad demostrables en extractos bancarios comerciales, declaraciones tributarias e inventarios físicos adjuntos en mi carpeta.",
    criterios: ["¿Mencionaste soportes contables y bancarios formales?", "¿Evitaste admitir evasión fiscal o informalidad?", "¿Fuiste contundente?"]
  },
  {
    id: "c4",
    categoria: "familiar",
    pregunta: "Menciona que viaja con su pareja en unión libre. ¿Por qué no están casados legalmente si planean construir un futuro?",
    rojo: "No creemos en el matrimonio, la ley no nos importa para nuestro amor.",
    verde: "Llevamos 6 años de convivencia en unión marital de hecho debidamente declarada en notaría, lo cual constituye nuestro núcleo familiar estable aquí.",
    criterios: ["¿Confirmaste la legalidad de la declaración notarial de unión libre?", "¿Respetaste las preguntas familiares sin sonar a la defensiva?", "¿Estableciste la solidez de tu núcleo familiar local?"]
  },
  {
    id: "c5",
    categoria: "proposito",
    pregunta: "Tiene familiares en Texas. ¿Por qué se hospedará en un hotel en Florida en lugar de quedarse con ellos?",
    rojo: "Es que no nos llevamos muy bien y prefiero no verlos para evitar problemas.",
    verde: "Porque mi propósito de viaje es estrictamente de turismo en las atracciones de Orlando, Florida, que distan geográficamente de su lugar de residencia.",
    criterios: ["¿Estableciste una justificación geográfica y turística coherente?", "¿Evitaste dramas familiares innecesarios?", "¿Ratificaste tu itinerario?"]
  },
  {
    id: "c6",
    categoria: "economico",
    pregunta: "Indica que su empleador le dio 20 días de licencia. ¿Qué nos garantiza que no utilizará este tiempo para buscar empleo temporal en EE.UU.?",
    rojo: "Si me sale trabajo allá pues lo considero, pero mi plan inicial es descansar.",
    verde: "Mi contrato a término indefinido de 3 años de antigüedad y mis responsabilidades de coordinación técnica exigen mi retorno presencial ineludible en la fecha pactada.",
    criterios: ["¿Mencionaste un contrato indefinido y antigüedad laboral?", "¿Negaste rotundamente cualquier intención de empleo temporal en EE.UU.?", "¿Fuiste firme?"]
  },
  {
    id: "c7",
    categoria: "familiar",
    pregunta: "Usted tiene 26 años, no tiene propiedades ni hijos y trabaja como contratista. ¿Qué lazo fuerte lo obliga a regresar?",
    rojo: "Mi mamá que se quedaría muy triste si me quedo allá.",
    verde: "Mi principal lazo es mi desarrollo profesional actual, mi contrato vigente de prestación de servicios y el inicio de mi especialización académica en enero próximo.",
    criterios: ["¿Enfocaste el retorno en proyectos futuros locales de peso (estudios/contrato)?", "¿Evitaste justificaciones puramente sentimentales?", "¿Diste seguridad profesional?"]
  },
  {
    id: "c8",
    categoria: "historial",
    pregunta: "Su visa fue denegada hace un año. ¿Qué cambio real y demostrable ha tenido en su perfil desde entonces?",
    rojo: "Ahora tengo muchas más ganas de ir y me prestaron una cuenta con más dinero.",
    verde: "He consolidado mi antigüedad laboral en mi cargo, obtuve un incremento salarial comprobable del 25% y adquirí un vehículo registrado a mi nombre.",
    criterios: ["¿Mencionaste mejoras reales (antigüedad, ingresos, bienes)?", "¿Evitaste mencionar dinero prestado de cuentas de terceros?", "¿Fuiste concreto?"]
  },
  {
    id: "c9",
    categoria: "economico",
    pregunta: "Usted reporta ingresos de $8.000.000 COP, pero declara que su viaje lo pagará su tío. ¿Por qué no lo paga usted mismo?",
    rojo: "Porque a mí me gusta ahorrar mi dinero y a mi tío le sobra la plata en dólares.",
    verde: "Es una invitación y regalo de mi tío con motivo de mi reciente graduación profesional. Sin embargo, yo asumo de forma autónoma mis gastos de viáticos y transporte.",
    criterios: ["¿Justificaste la financiación como un regalo legítimo por un logro específico?", "¿Aclaraste tu autonomía financiera para tus gastos diarios?", "¿Fuiste diplomático?"]
  },
  {
    id: "c10",
    categoria: "proposito",
    pregunta: "Dice que va a realizar un curso de inglés de un mes. ¿Por qué necesita ir a EE.UU. a aprender inglés básico?",
    rojo: "Porque en mi país los profesores de inglés son muy malos y no se aprende nada.",
    verde: "El programa en la institución de Boston me ofrece una inmersión intensiva que acelerará mi fluidez verbal, requisito exigido para mi próximo ascenso corporativo.",
    criterios: ["¿Vinculaste el curso con un ascenso laboral o necesidad profesional real?", "¿Respetaste los centros de estudio locales?", "¿Demostraste un propósito serio?"]
  },
  {
    id: "c11",
    categoria: "economico",
    pregunta: "¿Por qué sus extractos bancarios reflejan depósitos inusualmente grandes en los últimos dos meses?",
    rojo: "Fue un dinero que me prestó un amigo para inflar la cuenta antes de la cita consular.",
    verde: "Corresponden a la liquidación de mis prestaciones sociales y bono anual por cumplimiento de metas en mi empresa, debidamente certificado por mi empleador.",
    criterios: ["¿Explicaste el origen legal de los depósitos inusuales (bonos, venta de activos)?", "¿Rechazaste cualquier práctica de 'inflar' cuentas artificialmente?", "¿Tu tono fue transparente?"]
  },
  {
    id: "c12",
    categoria: "familiar",
    pregunta: "Su novio reside en los Estados Unidos con visa de estudiante. ¿Tiene intenciones de casarse con él allá para obtener papeles?",
    rojo: "Si se da la oportunidad de casarnos allá pues lo haríamos por la iglesia.",
    verde: "No. Mi viaje es exclusivamente turístico de 10 días para compartir mis vacaciones. Nuestros planes de vida y desarrollo laboral están proyectados aquí.",
    criterios: ["¿Negaste rotundamente cualquier intención de matrimonio por conveniencia migratoria?", "¿Ratificaste tu plan de turismo corto?", "¿Fuiste firme?"]
  },
  {
    id: "c13",
    categoria: "historial",
    pregunta: "Usted indica que nunca ha salido del país, pero solicita visa B1/B2 con urgencia. ¿Por qué no inició con turismo regional?",
    rojo: "Porque los otros países no valen la pena y en Estados Unidos es donde se hace dinero.",
    verde: "Porque mi interés prioritario siempre ha sido conocer destinos específicos en EE.UU. que he planeado visitar tras consolidar mi presupuesto de ahorro.",
    criterios: ["¿Diste una razón de preferencia e interés cultural legítima?", "¿Evitaste dar la idea de que buscas ir a trabajar o ganar dinero?", "¿Fuiste respetuoso?"]
  },
  {
    id: "c14",
    categoria: "proposito",
    pregunta: "Su itinerario incluye visitar 5 estados diferentes en una semana. ¿Cómo justifica este recorrido tan extenso en tan corto tiempo?",
    rojo: "Voy a alquilar un carro y manejar día y noche sin dormir para conocer rápido.",
    verde: "He reestructurado mi itinerario de viaje para centrarme únicamente en el estado de Nueva York durante 8 días, optimizando el tiempo y presupuesto de turismo.",
    criterios: ["¿Reconociste que un itinerario irreal es sospechoso y lo simplificaste?", "¿Demostraste realismo y sensatez en tu viaje?", "¿Fuiste práctico?"]
  },
  {
    id: "c15",
    categoria: "economico",
    pregunta: "Si usted trabaja de forma remota, ¿qué nos garantiza que no se quedará trabajando remotamente desde EE.UU.?",
    rojo: "Mi empresa no tiene problema con que trabaje desde allá, puedo hacerlo por meses.",
    verde: "La política de mi empresa prohíbe explícitamente trabajar fuera del territorio nacional por razones regulatorias de datos. Mi viaje es estrictamente de descanso vacacional.",
    criterios: ["¿Aclaraste las restricciones regulatorias o corporativas de tu trabajo remoto?", "¿Reafirmaste que es un periodo de desconexión vacacional total?", "¿Mostraste seguridad en las normas de tu empresa?"]
  },
  {
    id: "c16",
    categoria: "familiar",
    pregunta: "Sus padres residen en EE.UU. y usted solicita visa B1/B2 sola. ¿Por qué no solicitó la visa junto a su esposo?",
    rojo: "Él prefiere quedarse a cuidar la casa y además no tiene un trabajo formal.",
    verde: "Mi esposo debe permanecer al frente de nuestro negocio comercial familiar que exige su presencia constante. Yo viajo sola aprovechando mis vacaciones.",
    criterios: ["¿Justificaste la ausencia del cónyuge con razones laborales de peso?", "¿Evitaste detallar falta de formalidad de tu pareja?", "¿Estableciste la solidez de tu hogar?"]
  },
  {
    id: "c17",
    categoria: "historial",
    pregunta: "Registra que vivió en España por 2 años. ¿Bajo qué estatus migratorio estuvo en ese país?",
    rojo: "Estuve sin papeles un tiempo pero allá la policía no molesta mucho si trabajas.",
    verde: "Estuve bajo un visado de estudios de maestría debidamente aprobado y vigente durante toda mi estadía en España.",
    criterios: ["¿Confirmaste tu legalidad absoluta en tu historial de residencia en otros países?", "¿Evitaste confesar irregularidades migratorias internacionales?", "¿Tu tono fue transparente?"]
  },
  {
    id: "c18",
    categoria: "proposito",
    pregunta: "Va a asistir a una conferencia médica en Boston, pero su ocupación es diseñador web. ¿Cómo se relaciona el viaje con su trabajo?",
    rojo: "Es que me gusta mucho la medicina y quería ir a ver qué tal es la conferencia.",
    verde: "Asistiré como proveedor de desarrollo técnico encargado de optimizar la plataforma digital de telemedicina del laboratorio organizador de la conferencia.",
    criterios: ["¿Vinculaste el motivo técnico del viaje con tu especialidad profesional real?", "¿Evitaste sonar como un aficionado sin relación profesional?", "¿Fuiste coherente?"]
  },
  {
    id: "c19",
    categoria: "economico",
    pregunta: "Menciona ingresos de $15.000.000 COP, pero declara activos por cero pesos. ¿Cómo justifica esta disparidad?",
    rojo: "Me gasto todo lo que me gano en fiestas y no me gusta comprar propiedades.",
    verde: "Mis ingresos están orientados a inversiones en fondos de capital privado y cuentas de ahorro programadas que reflejo en mi declaración de renta adjunta.",
    criterios: ["¿Justificaste tu estructura financiera formalmente (fondos de inversión/ahorro)?", "¿Evitaste dar respuestas que denoten inmadurez financiera?", "¿Fuiste directo?"]
  },
  {
    id: "c20",
    categoria: "familiar",
    pregunta: "Usted convive con su madre de 70 años y ella depende de usted. ¿Quién la cuidará durante su viaje a EE.UU.?",
    rojo: "Ella se queda sola en la casa y los vecinos le echan un ojo de vez en cuando.",
    verde: "Mi madre estará al cuidado de mi hermana mayor y su enfermera habitual de apoyo en nuestro domicilio familiar.",
    criterios: ["¿Demostraste tener una red de apoyo familiar estructurada para su cuidado?", "¿Evitaste dar la idea de abandono o descuido?", "¿Fuiste preciso?"]
  },
  {
    id: "c21",
    categoria: "historial",
    pregunta: "Usted canceló una cita de visa tres veces este año. ¿A qué se deben tantos cambios en su solicitud?",
    rojo: "Es que no estaba seguro de si quería viajar y cambiaba de opinión cada mes.",
    verde: "Los aplazamientos se debieron exclusivamente a reestructuraciones y picos de proyectos críticos en mi empresa que me exigieron postergar mis vacaciones.",
    criterios: ["¿Atribuiste los cambios a responsabilidades laborales urgentes comprobables?", "¿Evitaste mostrar falta de seriedad o indecisión en tu solicitud?", "¿Fuiste profesional?"]
  },
  {
    id: "c22",
    categoria: "proposito",
    pregunta: "Va a visitar a su tía que tiene una enfermedad terminal. ¿Piensa quedarse a cuidarla y prolongar su estadía?",
    rojo: "Sí, me quedaré el tiempo necesario que ella me necesite, así pierda mi trabajo aquí.",
    verde: "No. Viajo únicamente durante 8 días para visitarla y brindarle mi apoyo familiar. Mis compromisos laborales exigen mi retorno ineludible en la fecha pactada.",
    criterios: ["¿Estableciste un límite de tiempo corto y estricto para tu visita familiar?", "¿Reafirmaste que tus lazos laborales ineludibles te impiden prolongar la estadía?", "¿Hablaste con determinación?"]
  },
  {
    id: "c23",
    categoria: "economico",
    pregunta: "Usted trabaja en una fundación sin fines de lucro con un salario bajo. ¿Cómo financia un viaje tan costoso?",
    rojo: "La fundación me va a dar unos viáticos por debajo para que aproveche y conozca.",
    verde: "Es financiado con ahorros personales programados y cuento con el patrocinio institucional parcial para cubrir mi alojamiento durante el evento académico.",
    criterios: ["¿Aclaraste el origen formal de tus ahorros y el aporte de tu organización?", "¿Evitaste mencionar acuerdos financieros informales con tu empresa?", "¿Fuiste conciso?"]
  },
  {
    id: "c24",
    categoria: "familiar",
    pregunta: "Tiene un hermano residiendo en EE.UU. con asilo político aprobado. ¿Considera solicitar asilo usted también?",
    rojo: "Sí, la situación en mi país es muy mala y me gustaría tener la misma protección que él.",
    verde: "No. Mi realidad personal y profesional en mi país es estable y segura. Mi viaje es exclusivamente vacacional y de corta duración.",
    criterios: ["¿Descartaste rotundamente la intención de solicitar asilo político o refugio?", "¿Reafirmaste tu estabilidad y arraigo local?", "¿Hablaste con absoluta firmeza?"]
  },
  {
    id: "c25",
    categoria: "historial",
    pregunta: "Usted reporta que su pasaporte anterior con visas de otros países fue robado. ¿Presentó la denuncia policial formal?",
    rojo: "No, me dio pereza ir a la policía por eso, solo saqué un pasaporte nuevo.",
    verde: "Sí, presento la denuncia policial original radicada por pérdida de documento y copia de los registros migratorios correspondientes.",
    criterios: ["¿Confirmaste la existencia del denuncio legal formal?", "¿Evitaste la informalidad al tratar la pérdida de documentos oficiales?", "¿Mostraste organización?"]
  },
  {
    id: "c26",
    categoria: "proposito",
    pregunta: "Usted viaja a Las Vegas a un torneo de póker. ¿Es el juego su principal actividad de ingresos?",
    rojo: "Sí, vivo de lo que gano jugando en plataformas online y torneos informales.",
    verde: "No. Mi profesión principal es analista financiero. Asisto al torneo como una actividad deportiva de pasatiempo debidamente presupuestada.",
    criterios: ["¿Estableciste tu profesión formal como tu única fuente de ingresos?", "¿Definiste el torneo como un hobby o pasatiempo secundario?", "¿Fuiste contundente?"]
  },
  {
    id: "c27",
    categoria: "economico",
    pregunta: "Si su empresa familiar reporta pérdidas fiscales este año, ¿cómo justifica realizar gastos suntuosos de viaje?",
    rojo: "Eso es solo para declarar menos impuestos, pero la verdad es que nos va muy bien.",
    verde: "Las pérdidas corresponden a depreciación de activos fijos de la empresa. La liquidez de la compañía y mis dividendos personales son totalmente estables.",
    criterios: ["¿Explicaste la diferencia contable técnica sin admitir irregularidades tributarias?", "¿Reafirmaste tu estabilidad financiera personal?", "¿Tu tono fue profesional?"]
  },
  {
    id: "c28",
    categoria: "familiar",
    pregunta: "Usted tiene 35 años, vive con sus padres y no registra historial crediticio. ¿Tiene independencia económica real?",
    rojo: "Mis papás me pagan mis gastos y no me gusta tener tarjetas de crédito porque es un robo.",
    verde: "Sí. Trabajo como profesional independiente y prefiero manejar mis finanzas mediante cuentas de débito y ahorros directos sin endeudamiento.",
    criterios: ["¿Defendiste tu autonomía financiera a partir de tu trabajo y ahorros?", "¿Evitaste sonar como un dependiente total de tus padres?", "¿Fuiste seguro?"]
  },
  {
    id: "c29",
    categoria: "historial",
    pregunta: "Usted ingresó a Canadá hace 3 años con visa de turista y permaneció 5 meses. ¿Por qué se quedó tanto tiempo?",
    rojo: "Porque me gustó mucho el clima y aproveché para trabajar en cosas de construcción.",
    verde: "Aproveché el periodo máximo permitido por turismo para realizar un curso corto de perfeccionamiento de francés sin trabajar legalmente.",
    criterios: ["¿Justificaste la estadía larga con motivos estrictamente turísticos o académicos legales?", "¿Negaste cualquier tipo de trabajo informal en el extranjero?", "¿Fuiste convincente?"]
  },
  {
    id: "c30",
    categoria: "proposito",
    pregunta: "Va a visitar la tumba de un familiar en Nueva York. ¿Por qué realiza este viaje ahora y no antes?",
    rojo: "Porque ahora logré reunir la plata y además no tenía nada más importante que hacer.",
    verde: "Coincide con el aniversario luctuoso de mi familiar y con mi periodo de vacaciones laborales aprobado este mes.",
    criterios: ["¿Vinculaste el viaje con una fecha familiar conmemorativa y tus vacaciones?", "¿Evitaste sonar desocupado o sin rumbo?", "¿Fuiste respetuoso?"]
  },
  {
    id: "c31",
    categoria: "economico",
    pregunta: "Su salario aumentó un 200% de forma repentina en su última certificación laboral. ¿A qué se debe este incremento?",
    rojo: "Mi jefe me hizo el favor de ponerme un sueldo alto en el papel para que me dieran la visa.",
    verde: "Se debe a mi reciente ascenso al cargo de Director de Tecnología, respaldado por la resolución interna corporativa correspondiente.",
    criterios: ["¿Atribuiste el aumento a un ascenso o cambio de rol corporativo legítimo?", "¿Rechazaste cualquier alteración fraudulenta de documentos?", "¿Fuiste firme?"]
  },
  {
    id: "c32",
    categoria: "familiar",
    pregunta: "Tiene un hijo de 2 años en Colombia y viaja sola por dos semanas. ¿Por qué no viaja con él?",
    rojo: "Porque es muy molesto viajar con niños pequeños y prefiero descansar sola.",
    verde: "El viaje es corto e individual por motivos de capacitación profesional. Mi hijo permanecerá bajo el cuidado directo de su padre en nuestro hogar.",
    criterios: ["¿Justificaste la ausencia del menor con el carácter corto del viaje?", "¿Confirmaste que queda bajo custodia directa del padre/cónyuge?", "¿Fuiste concisa?"]
  },
  {
    id: "c33",
    categoria: "historial",
    pregunta: "Le negaron la visa hace 5 años y su perfil actual es similar al de esa época. ¿Por qué deberíamos otorgársela ahora?",
    rojo: "Porque ya pasó mucho tiempo y considero que ya cumplí mi castigo.",
    verde: "Aunque mi ocupación es la misma, en estos 5 años he logrado estabilidad laboral en mi empresa actual y he consolidado mi patrimonio familiar en mi país.",
    criterios: ["¿Destacaste la consolidación de tu estabilidad y madurez en el cargo actual?", "¿Evitaste referirte al rechazo como un 'castigo'?", "¿Fuiste profesional?"]
  },
  {
    id: "c34",
    categoria: "proposito",
    pregunta: "Su itinerario incluye visitar a un amigo en Los Ángeles y luego viajar a Nueva York. ¿Cómo se transportará entre ciudades?",
    rojo: "Voy a ver si me compro un pasaje de bus allá o si mi amigo me lleva en carro.",
    verde: "Realizaré un vuelo interno de conexión aérea entre Los Ángeles y Nueva York ya reservado para el día 15 de mi itinerario.",
    criterios: ["¿Demostraste coherencia en la logística del viaje de larga distancia?", "¿Evitaste planes de transporte irreales o informales?", "¿Mostraste orden?"]
  },
  {
    id: "c35",
    categoria: "economico",
    pregunta: "Usted trabaja en la empresa de su padre. ¿Es su cargo real o solo una figura para demostrar empleo?",
    rojo: "La verdad es que ayudo a mi papá en lo que necesite, no tengo un horario estricto.",
    verde: "Desempeño funciones diarias como Gerente de Ventas, con responsabilidades de cumplimiento de metas comerciales y aporto mis planillas de seguridad social.",
    criterios: ["¿Defendiste tus responsabilidades y funciones diarias de forma profesional?", "¿Aportaste pruebas de aportes legales a seguridad social?", "¿Fuiste rotundo?"]
  },
  {
    id: "c36",
    categoria: "familiar",
    pregunta: "Su madre vive en EE.UU. en situación irregular y usted solicita visa de turista. ¿Ha pensado en quedarse con ella?",
    rojo: "Me gustaría mucho estar con ella y ver si la ayudo a trabajar en lo que sea.",
    verde: "No. Respeto las leyes migratorias. Mi estabilidad laboral, mi cónyuge y mis metas profesionales ineludibles están consolidadas aquí en mi país.",
    criterios: ["¿Marcaste un límite estricto frente a la irregularidad de tu madre?", "¿Reafirmaste tus lazos laborales y familiares en tu país de origen?", "¿Fuiste contundente?"]
  },
  {
    id: "c37",
    categoria: "historial",
    pregunta: "Usted reporta que su última visa americana venció hace 5 años. ¿Por qué no realizó la renovación antes?",
    rojo: "Porque no tenía dinero para pagar la renovación o no me interesaba viajar.",
    verde: "Debido a mis compromisos de estudio de posgrado locales que me exigieron centrar mi presupuesto y tiempo en mi país durante ese periodo.",
    criterios: ["¿Justificaste la demora con proyectos académicos o profesionales locales?", "¿Evitaste sonar desinteresado o insolvente?", "¿Fuiste breve?"]
  },
  {
    id: "c38",
    categoria: "proposito",
    pregunta: "Va a visitar a un familiar en Miami. ¿Por qué viaja en temporada alta cuando los precios de hospedaje son tan elevados?",
    rojo: "Porque mi familiar me va a dar todo gratis y no me importa el costo.",
    verde: "Viajo en esta fecha porque coincide exactamente con el receso laboral anual colectivo obligatorio decretado por mi compañía.",
    criterios: ["¿Justificaste la fecha con las políticas de vacaciones obligatorias de tu empresa?", "¿Evitaste sonar insolvente o excesivamente dependiente?", "¿Fuiste preciso?"]
  },
  {
    id: "c39",
    categoria: "economico",
    pregunta: "Usted declara bienes por $200.000.000 COP, pero sus ingresos son de $2.000.000 COP. ¿Cómo adquirió ese patrimonio?",
    rojo: "Me lo gané en una rifa o me lo dieron en efectivo mis familiares sin papeles.",
    verde: "Corresponde a un bien inmueble familiar adquirido mediante herencia debidamente protocolizada en notaría y registrada en mi declaración de bienes.",
    criterios: ["¿Justificaste el origen patrimonial legal (herencia, donación registrada, ahorro prolongado)?", "¿Evitaste mencionar fuentes informales o de azar?", "¿Tu tono fue transparente?"]
  },
  {
    id: "c40",
    categoria: "familiar",
    pregunta: "Usted tiene 30 años, es soltera y no tiene hijos. ¿Por qué no viaja acompañada de algún familiar?",
    rojo: "Ninguno de mis familiares tiene visa ni dinero para viajar conmigo.",
    verde: "Realizo este viaje de forma individual por turismo y descanso personal, aprovechando mi periodo vacacional laboral.",
    criterios: ["¿Defendiste tu autonomía para viajar sola por turismo o descanso?", "¿Evitaste detallar falta de recursos en tu familia?", "¿Fuiste concisa?"]
  },
  {
    id: "c41",
    categoria: "historial",
    pregunta: "Registra viajes a 5 países de Europa en un mes. ¿Bajo qué condiciones financieras costeó ese recorrido?",
    rojo: "Trabajé allá informalmente lavando platos para pagar los hostales de ciudad en ciudad.",
    verde: "Fue un viaje turístico planificado con ahorros acumulados durante dos años de trabajo, hospedándome en alojamientos previamente reservados.",
    criterios: ["¿Reafirmaste la autofinanciación legal basada en el ahorro programado?", "¿Negaste rotundamente cualquier trabajo informal en el extranjero?", "¿Fuiste transparente?"]
  },
  {
    id: "c42",
    categoria: "proposito",
    pregunta: "Dice que va a una feria de diseño de modas en Nueva York. ¿Cuenta con la acreditación formal de ingreso?",
    rojo: "No, voy a ver si compro la boleta en la entrada o si me coleo de alguna forma.",
    verde: "Sí, cuento con el registro digital y la invitación oficial de la organización de la feria internacional de diseño.",
    criterios: ["¿Confirmaste la posesión de soportes formales de ingreso?", "¿Evitaste la informalidad o trampas de acceso?", "¿Mostraste organización?"]
  },
  {
    id: "c43",
    categoria: "economico",
    pregunta: "Usted trabaja por comisiones de ventas. ¿Cómo garantiza la estabilidad de sus ingresos mensuales?",
    rojo: "A veces no gano nada en meses, pero cuando vendo me va muy bien.",
    verde: "Aporto mis certificados de retención y extractos de los últimos 6 meses que demuestran un promedio de ingresos estable y recurrente.",
    criterios: ["¿Demostraste un promedio de ingresos consistente soportado en extractos?", "¿Evitaste enfatizar periodos de insolvencia absoluta?", "¿Fuiste profesional?"]
  },
  {
    id: "c44",
    categoria: "familiar",
    pregunta: "Su novio reside en EE.UU. con estatus de asilado. ¿Tiene planeado quedarse con él ilegalmente?",
    rojo: "Si no me dan otra opción pues sí, me quedaría con él para no separarnos.",
    verde: "No. Mi vida y mis metas profesionales están aquí en mi país. Mi viaje es exclusivamente turístico para visitarlo durante 9 días.",
    criterios: ["¿Negaste rotundamente la intención de permanencia ilegal?", "¿Reafirmaste tu arraigo y compromisos laborales ineludibles?", "¿Hablaste con total seguridad?"]
  },
  {
    id: "c45",
    categoria: "historial",
    pregunta: "Usted reporta que su pasaporte anterior fue destruido en un accidente. ¿Tiene el certificado oficial de la entidad?",
    rojo: "No, se me mojó en la casa y lo boté a la basura sin pedir ningún papel.",
    verde: "Sí, presento el duplicado de la constancia de destrucción y el pasaporte nuevo expedido por la cancillería.",
    criterios: ["¿Confirmaste la posesión de la constancia formal de reemplazo?", "¿Evitaste el descuido informal con documentos de identidad?", "¿Mostraste seriedad?"]
  },
  {
    id: "c46",
    categoria: "proposito",
    pregunta: "Usted va a realizar un voluntariado social en EE.UU. ¿Recibirá algún tipo de compensación económica?",
    rojo: "Me van a pagar una bonificación en efectivo los fines de semana para mis gastos.",
    verde: "No. Es una actividad voluntaria de carácter filantrópico de 8 días y todos mis gastos están cubiertos por mí de forma autónoma.",
    criterios: ["¿Aclaraste que no recibirás ninguna compensación monetaria en EE.UU.?", "¿Confirmaste tu autonomía financiera para tus viáticos?", "¿Fuiste conciso?"]
  },
  {
    id: "c47",
    categoria: "economico",
    pregunta: "Si sus cuentas bancarias muestran un saldo muy cercano al costo del tiquete, ¿con qué dinero solventará su estadía?",
    rojo: "Allá veré si me prestan o si uso una tarjeta de crédito prestada.",
    verde: "Cuento con un cupo aprobado en mi tarjeta de crédito de uso internacional y fondos de reserva en una cuenta de ahorros secundaria.",
    criterios: ["¿Mencionaste instrumentos financieros formales (tarjetas de crédito propias/cuentas secundarias)?", "¿Evitaste sugerir dependencia de préstamos informales?", "¿Fuiste seguro?"]
  },
  {
    id: "c48",
    categoria: "familiar",
    pregunta: "Su hermano menor tiene una visa de turismo denegada recientemente. ¿Por qué cree que a usted sí deberíamos otorgársela?",
    rojo: "Porque a mí me va mejor que a él y yo sí soy una persona de bien.",
    verde: "Porque presento un perfil independiente con estabilidad laboral consolidada de 5 años y lazos económicos propios en mi país.",
    criterios: ["¿Defendiste tu perfil como un caso independiente de tu hermano?", "¿Evitaste comparaciones de valor despectivas?", "¿Destacaste tu estabilidad profesional?"]
  },
  {
    id: "c49",
    categoria: "historial",
    pregunta: "Usted indica que ingresó a los EE.UU. hace 10 años y permaneció 20 días. ¿Cuenta con los registros de entrada y salida?",
    rojo: "No me acuerdo de eso, supongo que el sistema de ustedes tiene el registro completo.",
    verde: "Sí, aporto el pasaporte de la época con los sellos de control migratorio de entrada y salida correspondientes.",
    criterios: ["¿Confirmaste la conservación de pruebas físicas de tus viajes anteriores (pasaportes antiguos/sellos)?", "¿Evitaste delegar con displicencia tus pruebas al sistema?", "¿Mostraste organización?"]
  },
  {
    id: "c50",
    categoria: "garantias",
    pregunta: "¿Por qué deberíamos confiar en su declaración de que no se quedará a trabajar en los Estados Unidos?",
    rojo: "Porque soy muy patriota y no me gusta la comida americana como para quedarme.",
    verde: "Porque tengo una carrera profesional construida durante años, un empleo de alto nivel y mi familia establecida aquí, lazos que no arriesgaría bajo ninguna circunstancia.",
    criterios: ["¿Enfatizaste la irracionalidad de arruinar tu perfil profesional sólido y familiar local?", "¿Evitaste justificaciones subjetivas o informales?", "¿Hablaste con absoluta convicción?"]
  },

  // ==========================================
  // VI. OCUPACIÓN, EDAD E INGRESOS (ALERTAS ESPECÍFICAS)
  // ==========================================
  {
    id: "c51",
    categoria: "ocupacion",
    pregunta: "Actualmente figura como desempleado. ¿Cómo planea costear un viaje internacional sin una fuente de ingresos laboral activa?",
    rojo: "Voy a aprovechar que no tengo trabajo para irme unos meses y ver si consigo algo allá.",
    verde: "Me encuentro en una transición profesional voluntaria tras finalizar mi contrato anterior. Cuento con ahorros propios de mi liquidación y respaldo familiar para un viaje corto de 10 días, y ya tengo procesos de selección activos aquí.",
    criterios: ["¿Explicaste tu transición laboral sin proyectar desesperación económica?", "¿Demostraste respaldo financiero propio o familiar formal?", "¿Reafirmaste tu retorno por compromisos profesionales locales?"]
  },
  {
    id: "c52",
    categoria: "ocupacion",
    pregunta: "Usted es estudiante y aún no tiene empleo formal. ¿Qué garantiza que regresará a terminar sus estudios y no se quedará trabajando en EE.UU.?",
    rojo: "Si me sale una buena oportunidad allá pues aplazo la universidad y me quedo.",
    verde: "Estoy cursando el sexto semestre de mi carrera universitaria con matrícula paga para el próximo periodo y dependo académicamente de culminar mi grado aquí en Colombia.",
    criterios: ["¿Mencionaste tu semestre actual o matrícula vigente como lazo académico?", "¿Descartaste abandonar tus estudios para trabajar en EE.UU.?", "¿Fuiste concreto y seguro?"]
  },
  {
    id: "c53",
    categoria: "ocupacion",
    pregunta: "Indica que se dedica al hogar. ¿De dónde provienen los recursos para este viaje y qué la obliga a regresar?",
    rojo: "Mi pareja me da lo que necesito y la verdad no tengo obligaciones fijas aquí.",
    verde: "El viaje es financiado dentro del presupuesto familiar junto a mi cónyuge, quien cuenta con empleo formal estable. Permanecen aquí nuestros hijos y el hogar familiar que administro.",
    criterios: ["¿Vinculaste la financiación con la estabilidad formal de tu cónyuge?", "¿Destacaste tus responsabilidades familiares y de hogar como arraigo?", "¿Evitaste sonar sin compromisos locales?"]
  },
  {
    id: "c54",
    categoria: "ocupacion",
    pregunta: "Si no tiene un contrato laboral fijo en este momento, ¿por qué solicita una visa de turismo ahora en lugar de esperar a estabilizarse?",
    rojo: "Porque un amigo me dijo que es mejor sacarla de una vez antes de que la pongan más difícil.",
    verde: "Porque cuento con la disponibilidad de tiempo y los ahorros acumulados de mis trabajos anteriores para realizar este viaje turístico de 8 días antes de iniciar mi próximo proyecto laboral.",
    criterios: ["¿Justificaste el momento del viaje con ahorros propios y un plan corto?", "¿Evitaste sonar oportunista o sin rumbo laboral?", "¿Mantuviste un tono sereno?"]
  },
  {
    id: "c55",
    categoria: "edad",
    pregunta: "Es usted muy joven, soltero y sin bienes a su nombre. ¿Por qué no pensar que busca emigrar aprovechando la visa de turista?",
    rojo: "Todo el mundo a mi edad quiere probar suerte afuera, pero yo solo voy a conocer.",
    verde: "Mi proyecto de vida profesional y universitario está consolidado en mi país. Tengo vínculos familiares directos aquí, empleo formal y un viaje estrictamente planeado por 10 días.",
    criterios: ["¿Presentaste lazos tangibles de estudio, empleo o familia acordes a tu edad?", "¿Evitaste validar el estereotipo de migración juvenil?", "¿Hablaste con madurez?"]
  },
  {
    id: "c56",
    categoria: "edad",
    pregunta: "A su edad, entre 18 y 25 años, muchos solicitantes usan la visa B1/B2 para trabajar ilegalmente en EE.UU. ¿Cuál es su plan real?",
    rojo: "Yo no haría eso, aunque si me ofrecen trabajo legal allá pues lo pensaría.",
    verde: "Mi plan es exclusivamente turístico durante mi receso universitario. Tengo compromisos académicos presenciales y mi red familiar completa en Colombia.",
    criterios: ["¿Negaste categóricamente cualquier intención de trabajar en EE.UU.?", "¿Aportaste fechas y motivos concretos de retorno académico o laboral?", "¿Fuiste firme?"]
  },
  {
    id: "c57",
    categoria: "edad",
    pregunta: "Usted es mayor de 60 años y viaja a visitar a su familia. ¿Tiene seguro médico internacional o planea recibir atención médica allá?",
    rojo: "Si me enfermo allá mis hijos me llevan a urgencias y el gobierno ayuda.",
    verde: "Viajo únicamente por 15 días de visita familiar y cuento con póliza de asistencia médica internacional vigente que cubre toda mi estadía, además de mi pensión y bienes en Colombia.",
    criterios: ["¿Confirmaste cobertura médica internacional privada para tu viaje?", "¿Evitaste proyectar carga pública o intención de permanencia?", "¿Destacaste tu pensión o arraigo local?"]
  },
  {
    id: "c58",
    categoria: "ingresos",
    pregunta: "Sus ingresos mensuales son inferiores al costo estimado de este viaje. ¿Cómo va a financiarlo sin endeudarse de forma irresponsable?",
    rojo: "Voy a sacar un préstamo gota a gota o usar tarjetas al tope y allá veo cómo pago.",
    verde: "He ahorrado sistemáticamente durante más de un año en una cuenta destinada a vacaciones y viajaré con un presupuesto acotado de 7 días sin comprometer mis obligaciones locales.",
    criterios: ["¿Demostraste ahorro previo proporcional y un presupuesto realista?", "¿Evitaste mencionar deudas informales o desesperación financiera?", "¿Fuiste claro y transparente?"]
  },
  {
    id: "c59",
    categoria: "ingresos",
    pregunta: "Con ingresos entre 1 y 3 millones de pesos, ¿por qué destina ese dinero a viajar a EE.UU. en vez de priorizar sus gastos locales?",
    rojo: "Porque allá todo es más barato y quiero aprovechar para comprar cosas y revender.",
    verde: "Porque es una meta personal planificada con ahorro programado de dos años. Mis gastos fijos locales son bajos al vivir en el hogar familiar y cuento con el soporte completo del presupuesto.",
    criterios: ["¿Evitaste mencionar actividades comerciales o reventa informal en EE.UU.?", "¿Explicaste cómo tu estructura de gastos te permite ahorrar?", "¿Fuiste breve?"]
  },
  {
    id: "c60",
    categoria: "ingresos",
    pregunta: "¿Cuánto dinero en efectivo y en tarjetas disponibles lleva exactamente para cubrir su estadía diaria?",
    rojo: "Llevo como 200 dólares en efectivo porque donde me quedo no me van a cobrar nada.",
    verde: "Llevo un presupuesto de $1.800 dólares entre efectivo y cupo en tarjeta de crédito propia para cubrir hospedaje, alimentación y traslados durante mis 8 días de turismo.",
    criterios: ["¿Diste una cifra realista acorde a la duración del viaje?", "¿Demostraste autosuficiencia financiera sin depender de terceros?", "¿Fuiste preciso?"]
  },

  // ==========================================
  // VII. CASOS BORDE AVANZADOS (REMOTO, RECIÉN GRADUADOS, 214B, PATROCINIO)
  // ==========================================
  {
    id: "c61",
    categoria: "ocupacion",
    pregunta: "Usted trabaja como freelancer para clientes en el exterior. ¿Planea atender reuniones o entregar proyectos mientras esté en EE.UU.?",
    rojo: "Sí, como trabajo con mi portátil puedo seguir atendiendo clientes desde el hotel sin problema.",
    verde: "No. He pausado mis entregas y dejado un reemplazo cubriendo mis cuentas durante mis 9 días de vacaciones. Entiendo que no puedo realizar actividad laboral remunerada en territorio estadounidense.",
    criterios: ["¿Dejaste claro que no trabajarás ni remotamente en EE.UU.?", "¿Demostraste planificación de reemplazo o pausa de proyectos?", "¿Mostraste conocimiento de la norma B1/B2?"]
  },
  {
    id: "c62",
    categoria: "ocupacion",
    pregunta: "Se graduó de la universidad hace 4 meses y aún no tiene empleo formal. ¿Por qué no busca trabajo primero antes de viajar?",
    rojo: "Mientras sale algo aquí quiero ir a EE.UU. a ver qué oportunidades encuentro.",
    verde: "Este viaje de 10 días es mi regalo de graduación financiado por mis padres. Ya tengo entrevistas programadas al regresar y mi inscripción a especialización inicia el próximo semestre.",
    criterios: ["¿Presentaste un proyecto académico o laboral inmediato al regreso?", "¿Evitaste sugerir búsqueda de empleo en EE.UU.?", "¿Fuiste concreto con fechas?"]
  },
  {
    id: "c63",
    categoria: "edad",
    pregunta: "Tiene 22 años, recién egresado y sin propiedades. ¿Qué lo diferencia de otros jóvenes que se quedan trabajando en EE.UU.?",
    rojo: "Yo soy una persona honesta y mis papás me enseñaron a cumplir las leyes.",
    verde: "Tengo un contrato laboral firmado que inicia el próximo mes en mi ciudad, mi núcleo familiar directo reside aquí y mi viaje está estrictamente acotado a 8 días de turismo.",
    criterios: ["¿Aportaste un compromiso tangible de retorno (contrato, estudios, empresa)?", "¿Evitaste promesas morales subjetivas?", "¿Fuiste directo?"]
  },
  {
    id: "c64",
    categoria: "economico",
    pregunta: "Su viaje lo patrocina un tío que vive en Miami. ¿Por qué un familiar en EE.UU. asumiría los gastos de su viaje de turismo?",
    rojo: "Porque él gana en dólares y me dijo que me fuera a vivir con él un tiempo.",
    verde: "Él cubre únicamente mi hospedaje por ser su cumpleaños familiar, pero yo financio mis tiquetes aéreos y gastos diarios con mis propios ahorros laborales.",
    criterios: ["¿Aclaraste tu autonomía financiera en tiquetes y viáticos?", "¿Descartaste intención de quedarte a vivir con el patrocinador?", "¿Fuiste preciso?"]
  },
  {
    id: "c65",
    categoria: "economico",
    pregunta: "Declara que viaja por 45 días. ¿Qué empresa en Colombia le autoriza mes y medio de vacaciones pagadas?",
    rojo: "Ninguna, voy a renunciar antes de viajar o pedir licencia no remunerada indefinida.",
    verde: "Corregí mi itinerario a 12 días calendario, que corresponde exactamente a mi periodo de vacaciones legales acumuladas y certificadas por mi empleador.",
    criterios: ["¿Mantuviste una duración coherente con un empleo formal real?", "¿Evitaste mencionar renuncia o licencias indefinidas?", "¿Demonstraste vínculo laboral vigente?"]
  },
  {
    id: "c66",
    categoria: "proposito",
    pregunta: "Quiere quedarse 4 meses en EE.UU. 'conociendo'. ¿Cuánto dinero necesita para sostenerse 4 meses sin trabajar?",
    rojo: "Allá miro cómo me rebusco o me quedo donde unos primos para no gastar tanto.",
    verde: "No planeo una estadía de 4 meses; mi viaje es de 10 días con un presupuesto cerrado de $2.200 dólares en ahorros propios y reservas hoteleras confirmadas.",
    criterios: ["¿Acotaste la estadía a un rango turístico lógico?", "¿Rechazaste la idea de 'rebuscarse' o depender de terceros?", "¿Diste cifras reales?"]
  },
  {
    id: "c67",
    categoria: "historial",
    pregunta: "Le negaron la visa bajo la sección 214(b) hace 6 meses. ¿Por qué vuelve a aplicar tan pronto?",
    rojo: "Porque un tramitador me dijo que insistiera hasta que me toque un cónsul distinto.",
    verde: "Vuelvo a aplicar porque en estos meses obtuve un contrato indefinido con incremento salarial del 30% y regularicé mi registro tributario y patrimonio a mi nombre.",
    criterios: ["¿Justificaste la nueva solicitud con cambios objetivos y verificables?", "¿Evitaste mencionar tramitadores o 'suerte' con otro cónsul?", "¿Fuiste profesional?"]
  },
  {
    id: "c68",
    categoria: "historial",
    pregunta: "En su última solicitud indicó que viajaría por 1 semana y nunca viajó porque fue rechazada. ¿Por qué cambió ahora su destino y acompañantes?",
    rojo: "No me acuerdo qué puse en el formulario anterior, un asesor me lo llenó.",
    verde: "En la solicitud anterior planeaba viajar con mi hermano; ahora viajo con mi cónyuge en nuestro aniversario aprovechando nuestras vacaciones laborales conjuntas.",
    criterios: ["¿Demostraste dominio total de tu historial y DS-160?", "¿Explicaste el cambio de plan con naturalidad y coherencia?", "¿Evitaste culpar a tramitadores?"]
  },
  {
    id: "c69",
    categoria: "familiar",
    pregunta: "Tiene dos hermanos viviendo en Nueva York desde hace 8 años. ¿Cómo obtuvo cada uno su estatus migratorio?",
    rojo: "Entraron con visa de turista hace años y allá hicieron papeles con un abogado.",
    verde: "Uno reside como ciudadano por matrimonio legal y el otro cuenta con visa de trabajo H-1B patrocinada por su empleador. Ambos mantienen estatus regular.",
    criterios: ["¿Respondiste con transparencia sobre el estatus legal de tus familiares?", "¿Evitaste normalizar estadías vencidas?", "¿Fuiste conciso?"]
  },
  {
    id: "c70",
    categoria: "familiar",
    pregunta: "Su pareja actual reside en EE.UU. y usted viaja a visitarla. ¿Por qué no tramitan una visa de prometido (K-1) si planean futuro juntos?",
    rojo: "Porque la K-1 se demora mucho y es más fácil entrar con visa de turista y casarse allá.",
    verde: "Porque mi proyecto profesional y mi empresa están en Colombia. Este viaje es únicamente de 9 días de vacaciones; si en el futuro decidimos residir allá, haremos el trámite consular correspondiente.",
    criterios: ["¿Descartaste usar la visa B1/B2 para eludir procesos de residencia?", "¿Reafirmaste tus lazos laborales en tu país?", "¿Hablaste con claridad?"]
  },
  {
    id: "c71",
    categoria: "proposito",
    pregunta: "Dice que viaja por negocios a una feria comercial, pero no tiene carta de invitación ni credenciales. ¿Cómo comprueba el propósito?",
    rojo: "Voy a entrar como visitante a ver si consigo clientes para vender mis productos.",
    verde: "Cuento con el registro de inscripción pago al evento oficial, la agenda de conferencias y la certificación de mi empresa autorizando mi asistencia por 5 días.",
    criterios: ["¿Respaldaste el viaje de negocios con inscripción y autorización laboral?", "¿Evitaste sugerir ventas directas o trabajo comercial en EE.UU.?", "¿Fuiste preciso?"]
  },
  {
    id: "c72",
    categoria: "ingresos",
    pregunta: "Sus ingresos son en efectivo y no tiene extractos bancarios sólidos. ¿Cómo comprobamos su solvencia real?",
    rojo: "Yo guardo la plata debajo del colchón porque no confío en los bancos.",
    verde: "Presento mis declaraciones de renta, facturación electrónica de mi negocio y certificados de depósito a término fijo que respaldan mis ingresos declarados.",
    criterios: ["¿Mencionaste soportes financieros formales y trazables?", "¿Evitaste justificar informalidad bancaria?", "¿Fuiste seguro?"]
  },
  {
    id: "c73",
    categoria: "garantias",
    pregunta: "No tiene hijos, no es casado, ni tiene vivienda propia. ¿Qué perdería si decide quedarse en Estados Unidos?",
    rojo: "Pues la verdad nada material, solo extrañaría a mi familia.",
    verde: "Perdería 5 años de trayectoria profesional en mi cargo actual, mi estabilidad financiera formal, mis estudios de posgrado en curso y mi historial migratorio limpio.",
    criterios: ["¿Valoraste tu carrera, antigüedad y futuro profesional como lazos reales?", "¿Evitaste admitir que 'no tienes nada que perder'?", "¿Fuiste firme?"]
  },
  {
    id: "c74",
    categoria: "historial",
    pregunta: "Estuvo deportado o le cancelaron una visa en puerto de entrada en el pasado. ¿Por qué deberíamos confiar en que cumplirá la ley ahora?",
    rojo: "Eso fue un malentendido de los oficiales de migración que no me entendieron.",
    verde: "Cumplí íntegramente el periodo de inadmisibilidad y hoy presento un perfil completamente distinto: empleo formal de 6 años, familia constituida y documentación transparente sobre ese antecedente.",
    criterios: ["¿Asumiste el antecedente sin culpar a las autoridades?", "¿Demostraste cumplimiento legal y consolidación actual de arraigo?", "¿Fuiste respetuoso?"]
  },
  {
    id: "c75",
    categoria: "edad",
    pregunta: "Tiene 68 años y depende económicamente de sus hijos que viven en EE.UU. ¿Quién cubrirá sus gastos médicos si decide quedarse?",
    rojo: "Mis hijos me afilian allá o pido ayuda de emergencia si me pasa algo.",
    verde: "No planeo quedarme; recibo mi pensión de vejez en Colombia donde vivo con mi cónyuge, y viajo solo 14 días con seguro médico internacional ya adquirido.",
    criterios: ["¿Destacaste tu pensión y hogar en Colombia?", "¿Confirmaste seguro médico privado para el viaje corto?", "¿Descartaste permanencia?"]
  },
  {
    id: "c76",
    categoria: "economico",
    pregunta: "Un amigo estadounidense le envió una carta de invitación prometiendo cubrir todos sus gastos. ¿Qué relación comercial o familiar tienen?",
    rojo: "Nos conocimos por internet hace unos meses y me quiere ayudar a conocer.",
    verde: "Es un colega profesional con quien colaboré en un proyecto en 2022; sin embargo, yo cubro el 100% de mis tiquetes, hotel y gastos con mis propios recursos.",
    criterios: ["¿Evitaste depender de cartas de invitación de conocidos informales?", "¿Reafirmaste tu autofinanciación?", "¿Fuiste claro?"]
  },
  {
    id: "c77",
    categoria: "ingresos",
    pregunta: "Su salario es de $1.800.000 COP mensuales y el tiquete cuesta $2.500.000 COP. ¿No es desproporcionado gastar más de un mes de sueldo en un viaje?",
    rojo: "Para eso están las tarjetas de crédito, luego veo cómo las voy pagando a cuotas.",
    verde: "He ahorrado $400.000 mensuales durante 14 meses específicamente para estas vacaciones, por lo que no comprometo mi salario corriente ni adquiero deudas riesgosas.",
    criterios: ["¿Explicaste el ahorro programado en el tiempo?", "¿Evitaste mostrar sobreendeudamiento irresponsable?", "¿Fuiste lógico?"]
  },
  {
    id: "c78",
    categoria: "proposito",
    pregunta: "Va a viajar solo a Miami por 3 semanas sin reservas de hotel confirmadas. ¿Cuál es su plan real?",
    rojo: "Voy a buscar un hostal barato cuando llegue y ver qué hago cada día.",
    verde: "Mi itinerario ajustado es de 9 días con reserva confirmada en hotel de Coral Gables y actividades turísticas definidas, regresando el día 10 a mi trabajo.",
    criterios: ["¿Mostraste un plan de viaje realista, corto y con hospedaje definido?", "¿Evitaste improvisación sospechosa?", "¿Diste fecha de retorno?"]
  },
  {
    id: "c79",
    categoria: "familiar",
    pregunta: "Su hermano fue deportado de EE.UU. hace 3 años. ¿Mantiene contacto con él y por qué su caso sería diferente?",
    rojo: "Sí, él me aconsejó cómo responder en la entrevista para que me la aprueben.",
    verde: "Cada solicitud es individual. Yo cuento con historial migratorio limpio, empleo formal de 4 años en Colombia y un propósito turístico corto y verificable.",
    criterios: ["¿Separaste tu perfil individual del antecedente de tu familiar?", "¿Evitaste mencionar consejos sospechosos?", "¿Fuiste sereno?"]
  },
  {
    id: "c80",
    categoria: "historial",
    pregunta: "Nunca ha salido de Colombia y su primer viaje internacional es a Estados Unidos. ¿Por qué no ha viajado a países vecinos sin visa?",
    rojo: "Porque esos países no me interesan y en Estados Unidos tengo conocidos.",
    verde: "Porque he concentrado mi tiempo y ahorro en culminar mi carrera y estabilizarme laboralmente; ahora que tengo vacaciones pagas y presupuesto, mi prioridad turística es Orlando.",
    criterios: ["¿Diste una explicación lógica y madura de tu falta de viajes previos?", "¿Evitaste mencionar que vas por 'conocidos' sin plan turístico?", "¿Fuiste conciso?"]
  },
  {
    id: "c81",
    categoria: "garantias",
    pregunta: "Si hoy le apruebo la visa, ¿qué me asegura que en 6 meses no estará viviendo y trabajando en Nueva York?",
    rojo: "Le aseguro que no, yo odio el frío y nunca dejaría a mi mamá sola.",
    verde: "Mi contrato indefinido como coordinador logístico, mis aportes pensionales en Colombia y mis obligaciones hipotecarias sobre mi apartamento aquí hacen inviable abandonar mi país.",
    criterios: ["¿Citaste compromisos económicos y laborales verificables?", "¿Evitaste respuestas emocionales o triviales?", "¿Proyectaste seguridad?"]
  },
  {
    id: "c82",
    categoria: "ocupacion",
    pregunta: "Trabaja en una plataforma digital de entregas o transporte sin contrato laboral. ¿Cómo demuestra estabilidad e ingresos?",
    rojo: "No tengo papeles de eso, pero me va bien en efectivo y manejo mi propio tiempo.",
    verde: "Cuento con registro tributario RUT, extractos bancarios de los últimos 6 meses con ingresos constantes y cotización activa a seguridad social como independiente.",
    criterios: ["¿Aportaste trazabilidad bancaria y seguridad social?", "¿Evitaste sonar completamente informal?", "¿Fuiste directo?"]
  }
];

/**
 * Identifica las categorías de alerta activas en el perfil del solicitante,
 * separando alertas críticas de alertas de riesgo moderado y deduplicando categorías.
 * @param {Object} fd Respuestas del formulario de diagnóstico
 * @returns {{ criticas: string[], riesgo: string[] }} Categorías deduplicadas
 */
export function obtenerCategoriasAlerta(fd) {
  const data = fd || {};
  const criticas = [];
  const riesgo = [];

  // Ocupación
  if (data.ocupacion === 'DES') criticas.push('ocupacion');
  else if (data.ocupacion === 'EST' || data.ocupacion === 'HOG') riesgo.push('ocupacion');

  // Edad
  if (data.edad === '18_25' || data.edad === 'mayor60') riesgo.push('edad');

  // Estado civil y dependientes
  if (data.estadoCivil === 'SO' || data.estadoCivil === 'D') riesgo.push('familiar');
  if (data.dependientes === 'no') riesgo.push('garantias');

  // Ingresos y solvencia
  if (data.ingresosMensuales === 'IN') criticas.push('ingresos');
  else if (data.ingresosMensuales === 'BA') riesgo.push('ingresos');

  // Propiedades y patrocinio económico
  if (data.propiedades === 'no') riesgo.push('economico');
  if (data.quienPagaViaje === 'AMI') criticas.push('economico');
  else if (data.quienPagaViaje === 'FAM' || data.quienPagaViaje === 'PAD') riesgo.push('economico');

  // Historial migratorio y viajes
  if (data.viajesInternacionales === '0') criticas.push('historial');
  else if (data.viajesInternacionales === '1') riesgo.push('historial');

  if (data.negacionVisa === 'si_reciente') criticas.push('historial');
  else if (data.negacionVisa === 'si_antigua') riesgo.push('historial');

  if (data.deportacion === 'si') criticas.push('historial');

  // Lazos familiares en EE.UU.
  if (data.familiaresIndocumentados === 'si') criticas.push('familiar');

  // Propósito y duración del viaje
  if (data.tiempoEstadia === 'largo') criticas.push('proposito');
  else if (data.tiempoEstadia === 'medio') riesgo.push('proposito');
  if (data.motivoViaje === 'familia' || data.motivoViaje === 'otro') riesgo.push('proposito');

  const criticasUnicas = [...new Set(criticas)];
  const riesgoUnicas = [...new Set(riesgo)].filter((cat) => !criticasUnicas.includes(cat));

  return { criticas: criticasUnicas, riesgo: riesgoUnicas };
}

function mezclarArray(items) {
  const copia = [...items];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

/**
 * Selecciona 3 preguntas personalizadas basadas en las respuestas del diagnóstico.
 * Prioriza alertas críticas y de riesgo deduplicadas usando Fisher-Yates shuffle,
 * excluyendo preguntas recientes (`options.excludeIds`) para evitar repeticiones.
 * @param {Object} fd Respuestas del formulario
 * @param {Object} [options] Opciones de selección
 * @param {Array<string>|Set<string>} [options.excludeIds] IDs de preguntas recientes a evitar
 * @returns {Array} Listado de 3 objetos de pregunta distintos
 */
export function obtenerPreguntasPersonalizadas(fd, options = {}) {
  const rawExclude = options?.excludeIds;
  const excludeSet =
    rawExclude instanceof Set
      ? rawExclude
      : new Set(Array.isArray(rawExclude) ? rawExclude : []);

  const { criticas, riesgo } = obtenerCategoriasAlerta(fd);
  const categoriasPriorizadas = [...mezclarArray(criticas), ...mezclarArray(riesgo)];
  const seleccionadas = [];

  const tomarDeCategoria = (catAlerta, respetarExclude) => {
    const candidatos = POOL_PREGUNTAS.filter(
      (p) =>
        p.categoria === catAlerta &&
        !seleccionadas.some((s) => s.id === p.id) &&
        (!respetarExclude || !excludeSet.has(p.id))
    );
    if (candidatos.length === 0) return false;
    const barajados = mezclarArray(candidatos);
    seleccionadas.push(barajados[0]);
    return true;
  };

  // 1. Primera pasada: 1 pregunta aleatoria por cada categoría de alerta (respetando excludeIds)
  for (const catAlerta of categoriasPriorizadas) {
    if (seleccionadas.length >= 3) break;
    tomarDeCategoria(catAlerta, true);
  }

  // 2. Segunda pasada si hay pocas categorías de alerta: completar dentro de las mismas categorías
  if (seleccionadas.length < 3 && categoriasPriorizadas.length > 0) {
    for (const catAlerta of mezclarArray(categoriasPriorizadas)) {
      if (seleccionadas.length >= 3) break;
      tomarDeCategoria(catAlerta, true);
    }
  }

  // 3. Rellenar desde el pool general excluyendo recientes
  if (seleccionadas.length < 3) {
    const disponiblesPool = mezclarArray(
      POOL_PREGUNTAS.filter(
        (p) => !seleccionadas.some((f) => f.id === p.id) && !excludeSet.has(p.id)
      )
    );
    for (const p of disponiblesPool) {
      if (seleccionadas.length >= 3) break;
      seleccionadas.push(p);
    }
  }

  // 4. Solo si excludeIds agotó casi todo el pool, permitir respaldo sin excludeIds
  if (seleccionadas.length < 3) {
    const respaldoPool = mezclarArray(
      POOL_PREGUNTAS.filter((p) => !seleccionadas.some((f) => f.id === p.id))
    );
    for (const p of respaldoPool) {
      if (seleccionadas.length >= 3) break;
      seleccionadas.push(p);
    }
  }

  return mezclarArray(seleccionadas);
}

const REEMPLAZOS_FUISTE_NEUTRO = [
  [/¿Fuiste breve y preciso\?/g, '¿Respondiste con brevedad y precisión?'],
  [/¿Fuiste claro y transparente\?/g, '¿Respondiste con claridad y transparencia?'],
  [/¿Fuiste concreto y seguro\?/g, '¿Respondiste de forma concreta y con seguridad?'],
  [/¿Fuiste concreto con fechas\?/g, '¿Diste fechas concretas?'],
  [/¿Fuiste directo al grano\?/g, '¿Fuiste al grano sin rodeos?'],
  [/¿Fuiste sumamente breve al cerrar la entrevista\?/g, '¿Cerraste la entrevista con máxima brevedad?'],
  [/¿Fuiste concis[oa]\?/g, '¿Respondiste de forma concisa?'],
  [/¿Fuiste claro\?/g, '¿Respondiste con claridad?'],
  [/¿Fuiste directo\?/g, '¿Respondiste de forma directa?'],
  [/¿Fuiste preciso\?/g, '¿Respondiste con precisión?'],
  [/¿Fuiste concreto\?/g, '¿Respondiste de forma concreta?'],
  [/¿Fuiste específico\?/g, '¿Respondiste de forma específica?'],
  [/¿Fuiste diplomático\?/g, '¿Respondiste con diplomacia?'],
  [/¿Fuiste lógico\?/g, '¿Respondiste con lógica?'],
  [/¿Fuiste maduro\?/g, '¿Respondiste con madurez?'],
  [/¿Fuiste práctico\?/g, '¿Respondiste de forma práctica?'],
  [/¿Fuiste respetuoso\?/g, '¿Respondiste con respeto?'],
  [/¿Fuiste rotundo\?/g, '¿Respondiste de forma rotunda?'],
  [/¿Fuiste seguro\?/g, '¿Respondiste con seguridad?'],
  [/¿Fuiste sereno\?/g, '¿Respondiste con serenidad?'],
];

const ADJETIVOS_FUISTE_FEMENINO = [
  'breve y preciso',
  'claro y transparente',
  'concreto y seguro',
  'concreto',
  'directo',
  'conciso',
  'claro',
  'preciso',
  'específico',
  'diplomático',
  'lógico',
  'maduro',
  'práctico',
  'respetuoso',
  'rotundo',
  'seguro',
  'sereno',
];

function femenizarAdjetivo(adj) {
  return adj
    .replace(/\bpreciso\b/g, 'precisa')
    .replace(/\bclaro\b/g, 'clara')
    .replace(/\bconcreto\b/g, 'concreta')
    .replace(/\bseguro\b/g, 'segura')
    .replace(/\bdirecto\b/g, 'directa')
    .replace(/\bconciso\b/g, 'concisa')
    .replace(/\bespecífico\b/g, 'específica')
    .replace(/\bdiplomático\b/g, 'diplomática')
    .replace(/\blógico\b/g, 'lógica')
    .replace(/\bmaduro\b/g, 'madura')
    .replace(/\bpráctico\b/g, 'práctica')
    .replace(/\brespetuoso\b/g, 'respetuosa')
    .replace(/\brotundo\b/g, 'rotunda')
    .replace(/\bsereno\b/g, 'serena');
}

/**
 * Adapta términos con marca de género en preguntas, repreguntas y criterios de autoevaluación
 * según el pronombre preferido del usuario (`'el'`, `'ella'` o `'neutro'`).
 * @param {string} texto Texto original
 * @param {'el'|'ella'|'neutro'} [genero='neutro'] Pronombre seleccionado
 * @returns {string} Texto adaptado
 */
export function adaptarGeneroTexto(texto, genero = 'neutro') {
  if (!texto || typeof texto !== 'string') return texto || '';
  const g = genero === 'el' || genero === 'ella' ? genero : 'neutro';
  let out = texto;

  if (g === 'el') {
    out = out
      .replace(/\b(casado|soltero|solo|acompañado|desempleado|desocupado|graduado|egresado|invitado|interesado|preparado|dispuesto|alojado|contratado|patrocinado|respaldado|deportado)\/a\b/gi, '$1')
      .replace(/\bél\/ella\b/gi, (m) => (m[0] === 'É' ? 'Él' : 'él'))
      .replace(/\bel\/la\b/gi, (m) => (m[0] === 'E' ? 'El' : 'el'))
      .replace(/\bun\/una\b/gi, (m) => (m[0] === 'U' ? 'Un' : 'un'))
      .replace(/\bseñor\/señora\b/gi, (m) => (m[0] === 'S' ? 'Señor' : 'señor'))
      .replace(/\b(viaja|viajar|vive|regresa|descansar)\s+sola\b/gi, '$1 solo')
      .replace(/\bsolicita la visa junto a su esposo\b/gi, 'solicita la visa junto a su cónyuge')
      .replace(/\bMi esposo debe permanecer\b/gi, 'Mi cónyuge debe permanecer')
      .replace(/¿Fuiste concisa\?/g, '¿Fuiste conciso?');
    return out;
  }

  if (g === 'ella') {
    out = out
      .replace(/\b(casado|soltero|solo|acompañado|desempleado|desocupado|graduado|egresado|invitado|interesado|preparado|dispuesto|alojado|contratado|patrocinado|respaldado|deportado)\/a\b/gi, (_, w) => w.slice(0, -1) + 'a')
      .replace(/\bél\/ella\b/gi, (m) => (m[0] === 'É' ? 'Ella' : 'ella'))
      .replace(/\bel\/la\b/gi, (m) => (m[0] === 'E' ? 'La' : 'la'))
      .replace(/\bun\/una\b/gi, (m) => (m[0] === 'U' ? 'Una' : 'una'))
      .replace(/\bseñor\/señora\b/gi, (m) => (m[0] === 'S' ? 'Señora' : 'señora'))
      .replace(/\b(viaja|viajar|vive|regresa|descansar)\s+solo\b(?!\/a)/gi, '$1 sola')
      .replace(/\b(muy joven,\s*)soltero\b(?!\/a)/gi, '$1soltera')
      .replace(/\b(figura como|está|es)\s+desempleado\b(?!\/a)/gi, '$1 desempleada')
      .replace(/\b(recién)\s+egresado\b(?!\/a)/gi, '$1 egresada')
      .replace(/\b(recién)\s+graduado\b(?!\/a)/gi, '$1 graduada')
      .replace(/\b(viaja|si viaja)\s+acompañado\b(?!\/a)/gi, '$1 acompañada')
      .replace(/\b(Estuvo)\s+deportado\b(?!\/a)/gi, '$1 deportada')
      .replace(/\b(invitado|interesado|preparado|dispuesto|alojado|contratado|patrocinado|respaldado)\b(?!\/a)/gi, (m) =>
        m.slice(0, -1) + 'a'
      );

    for (const adj of ADJETIVOS_FUISTE_FEMENINO) {
      const rx = new RegExp(`¿Fuiste ${adj}(?=[\\s?])`, 'g');
      out = out.replace(rx, `¿Fuiste ${femenizarAdjetivo(adj)}`);
    }
    return out;
  }

  // g === 'neutro'
  out = out
    .replace(/\b(viaja|viajar|vive|regresa)\s+solo\/a\b/gi, '$1 sin acompañantes')
    .replace(/\b(descansar)\s+solo\/a\b/gi, '$1 por tu cuenta')
    .replace(/\bsolo\/a\b/gi, 'sin acompañantes')
    .replace(/\b(acompañado)\/a\b/gi, 'con acompañantes')
    .replace(/\bmuy joven,\s*soltero\b(?!\/a)/gi, 'muy joven, sin cónyuge')
    .replace(/(?<!\/a)\bsoltero\b(?!\/a)/gi, 'sin cónyuge')
    .replace(/\bcasado\/a\b/gi, 'casado o casada')
    .replace(/\bsoltero\/a\b/gi, 'soltero o soltera')
    .replace(/\b(desempleado|desocupado|graduado|egresado|invitado|interesado|preparado|dispuesto|alojado|contratado|patrocinado|respaldado|deportado)\/a\b/gi, (_, w) => `${w} o ${w.slice(0, -1)}a`)
    .replace(/\bél\/ella\b/gi, 'esa persona')
    .replace(/\bel\/la\b/gi, 'la persona')
    .replace(/\bun\/una\b/gi, 'una persona')
    .replace(/\bseñor\/señora\b/gi, 'solicitante')
    .replace(/\b(viaja|viajar|vive|regresa)\s+sol[oa]\b(?!\/a)/gi, '$1 sin acompañantes')
    .replace(/\bdescansar sol[oa]\b(?!\/a)/gi, 'descansar por tu cuenta')
    .replace(/\bfigura como desempleado\b(?!\/a)/gi, 'figura sin empleo activo')
    .replace(/\bdesempleado\b(?!\/a)/gi, 'sin empleo activo')
    .replace(/\brecién egresado\b(?!\/a)/gi, 'con egreso reciente')
    .replace(/\b(viaja|si viaja)\s+acompañado\b(?!\/a)/gi, '$1 con acompañantes')
    .replace(/\bEstuvo deportado\b(?!\/a)/gi, 'Tuvo una orden de deportación');

  for (const [rx, rep] of REEMPLAZOS_FUISTE_NEUTRO) {
    out = out.replace(rx, rep);
  }
  return out;
}
