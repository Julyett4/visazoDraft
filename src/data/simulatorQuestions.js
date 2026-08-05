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
  }
];

/**
 * Selecciona de forma aleatoria 3 preguntas basadas en las respuestas del diagnóstico
 * Si no hay diagnóstico o para completar hasta 3, las elige aleatoriamente del pool completo.
 * @param {Object} fd Respuestas del formulario
 * @returns {Array} Listado de 3 objetos de pregunta seleccionados
 */
export function obtenerPreguntasPersonalizadas(fd) {
  // 1. Identificar las alertas activas en el perfil del usuario
  const alertasDetectadas = [];

  if (fd.ocupacion === 'DES') alertasDetectadas.push('ocupacion');
  if (fd.ocupacion === 'EST') alertasDetectadas.push('ocupacion');
  if (fd.ocupacion === 'HOG') alertasDetectadas.push('ocupacion');
  if (fd.ingresosMensuales === 'IN' || fd.ingresosMensuales === 'BA') alertasDetectadas.push('economico');
  if (fd.quienPagaViaje === 'AMI' || fd.quienPagaViaje === 'FAM' || fd.quienPagaViaje === 'PAD') alertasDetectadas.push('economico');
  if (fd.viajesInternacionales === '0') alertasDetectadas.push('historial');
  if (fd.negacionVisa === 'si_reciente' || fd.negacionVisa === 'si_antigua') alertasDetectadas.push('historial');
  if (fd.familiaresIndocumentados === 'si') alertasDetectadas.push('familiar');
  if (fd.deportacion === 'si') alertasDetectadas.push('historial');
  if (fd.tiempoEstadia === 'largo') alertasDetectadas.push('proposito');
  if (fd.motivoViaje === 'familia') alertasDetectadas.push('proposito');
  if (fd.edad === '18_25') alertasDetectadas.push('familiar');

  const seleccionadas = [];

  // 2. Si hay alertas, intentar sacar preguntas correspondientes a esas categorías
  if (alertasDetectadas.length > 0) {
    // Agrupar preguntas del pool por la categoría de las alertas detectadas
    alertasDetectadas.forEach((catAlerta) => {
      const preguntasDeCategoria = POOL_PREGUNTAS.filter((p) => p.categoria === catAlerta);
      
      // Tomar una pregunta aleatoria de esta categoría que no esté ya seleccionada
      const disponibles = preguntasDeCategoria.filter((p) => !seleccionadas.some((s) => s.id === p.id));
      if (disponibles.length > 0) {
        const azar = disponibles[Math.floor(Math.random() * disponibles.length)];
        seleccionadas.push(azar);
      }
    });
  }

  // Ordenar aleatoriamente las preguntas críticas seleccionadas
  let finalPreguntas = seleccionadas.sort(() => 0.5 - Math.random()).slice(0, 3);

  // 3. Si no completamos 3 preguntas, rellenar de forma aleatoria del pool completo
  while (finalPreguntas.length < 3) {
    const disponiblesPool = POOL_PREGUNTAS.filter((p) => !finalPreguntas.some((f) => f.id === p.id));
    if (disponiblesPool.length === 0) break; // Por si acaso se acaba el pool
    
    const azarPool = disponiblesPool[Math.floor(Math.random() * disponiblesPool.length)];
    finalPreguntas.push(azarPool);
  }

  // 4. Mezclar el orden final de las 3 preguntas
  return finalPreguntas.sort(() => 0.5 - Math.random());
}
