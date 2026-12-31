// Motor de evaluación consular nativo en navegador (sin dependencias externas ni descargas pesadas).
// Analiza respuestas del solicitante frente a criterios reales de la Sección 214(b) de EE.UU.
import { adaptarGeneroTexto } from '../data/simulatorQuestions.js';

function normalizarTexto(texto) {
  return String(texto || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function clamp(valor, min = 0, max = 100) {
  return Math.max(min, Math.min(max, Math.round(valor)));
}

const REGLAS_BANDERA_ROJA = [
  {
    id: 'trabajo_eeuu',
    etiqueta: 'Posible trabajo no autorizado o trabajo remoto en EE.UU.',
    penalizacion: 38,
    severa: true,
    patrones: [
      /\b(trabajar|trabajo|empleo|chamba|camello|laborar)\b.{0,28}\b(alla|eeuu|estados unidos|usa|remoto|remotamente|freelance|desde el hotel|por internet)\b/,
      /\b(remoto|remotamente|freelance)\b.{0,28}\b(alla|eeuu|estados unidos|usa|viaje|estadia)\b/,
      /\b(buscar|conseguir|encontrar|ver si sale)\b.{0,20}\b(trabajo|empleo|oportunidad laboral)\b/,
      /\b(ganar|hacer)\b.{0,15}\b(dolares|plata|dinero)\b.{0,15}\b(alla|eeuu|usa)\b/,
      /\b(vender|revender|comercializar)\b.{0,20}\b(alla|eeuu|productos)\b/,
    ],
    repregunta:
      '¿Entiende que realizar cualquier actividad laboral —incluido el trabajo remoto o freelance— mientras está físicamente en Estados Unidos viola los términos de una visa B1/B2? ¿Cómo garantiza que no trabajará durante su estadía?',
  },
  {
    id: 'estadia_indefinida',
    etiqueta: 'Intención de estadía prolongada o indefinida (riesgo de overstay)',
    penalizacion: 32,
    severa: true,
    patrones: [
      /\b(unos|varios|3|4|5|6|tres|cuatro|cinco|seis)\s+meses\b/,
      /\b(medio ano|tiempo indefinido|estadia indefinida|de forma indefinida|indefinidamente|tiempo que me den|maximo tiempo|lo que me de el consul)\b/,
      /\b(no se cuando vuelvo|no tengo fecha de regreso|sin fecha de retorno)\b/,
      /\b(si me gusta me quedo|quedarme a vivir|quedarme alla|ver si me quedo)\b/,
    ],
    repregunta:
      'Su respuesta sugiere una estadía prolongada o sin fecha firme de retorno. ¿Cuál es su fecha exacta de regreso y qué obligación ineludible en su país le impide permanecer más de dos semanas?',
  },
  {
    id: 'evasiva_dubitativa',
    etiqueta: 'Respuesta vaga, improvisada o dubitativa',
    penalizacion: 22,
    severa: false,
    patrones: [
      /\b(no se|no estoy seguro|no tengo claro|tal vez|quizas|depende|improvisar|a ver que pasa|lo que salga|no me acuerdo|supongo)\b/,
      /\b(hacer de todo un poco|por ahi|algo asi|mas o menos|creo que)\b/,
    ],
    repregunta:
      'Su respuesta suena imprecisa. En ventanilla necesito datos concretos: ¿cuál es exactamente su ciudad de destino, cuántos días se queda y cómo financia el viaje?',
  },
  {
    id: 'patrocinio_informal',
    etiqueta: 'Dependencia financiera informal o fondos no trazables',
    penalizacion: 26,
    severa: false,
    patrones: [
      /\b(un amigo|una amiga|mi novio|mi novia|un conocido)\b.{0,25}\b(me paga|paga todo|invita|hospeda gratis|presta)\b/,
      /\b(prestado|me prestaron|inflar la cuenta|debajo del colchon|efectivo sin declarar|por debajo de cuerda|gota a gota)\b/,
    ],
    repregunta:
      '¿Por qué dependería de recursos de terceros o fondos no bancarizados para un viaje turístico? ¿Qué ingresos propios y extractos formales respaldan su solvencia?',
  },
  {
    id: 'intencion_migratoria_pareja',
    etiqueta: 'Vínculo sentimental o red irregular en EE.UU. sin arraigo claro',
    penalizacion: 34,
    severa: true,
    patrones: [
      /\b(casarme|boda|matrimonio)\b.{0,20}\b(alla|eeuu|usa|papeles)\b/,
      /\b(sin papeles|indocumentado|indocumentados|por la frontera|asilo|refugio)\b/,
      /\b(novio|novia|pareja)\b.{0,25}\b(vive alla|en estados unidos|en eeuu|en usa)\b/,
    ],
    repregunta:
      '¿Por qué solicita una visa de turismo B1/B2 si mantiene vínculos personales estrechos o situaciones migratorias sensibles en Estados Unidos? ¿Qué garantiza que no intentará ajustar estatus allá?',
  },
  {
    id: 'actitud_defensiva',
    etiqueta: 'Justificación emocional o crítica al criterio consular',
    penalizacion: 18,
    severa: false,
    patrones: [
      /\b(palabra de honor|le prometo|se lo juro|por favor necesito|cumpli mi castigo)\b/,
      /\b(consul estaba de mal genio|malentendido de migracion|no me quiso mirar)\b/,
    ],
    repregunta:
      'Las decisiones consulares se basan en hechos verificables, no en promesas personales. ¿Qué documentos o lazos tangibles demuestran hoy su retorno?',
  },
];

const SENALES_POSITIVAS = [
  {
    etiqueta: 'Fechas y duración turística acotada',
    patron: /\b(\d{1,2}\s*(dias|semanas?)|una semana|diez dias|ocho dias|quince dias|fecha de regreso|retorno|regreso el)\b/,
    bonusArraigo: 8,
    bonusClaridad: 12,
  },
  {
    etiqueta: 'Intención clara de continuidad laboral en tu país',
    patron: /\b(mantener mi trabajo|mantenerlo|conservar mi empleo|conservar mi trabajo|no quisiera cambiar|no pienso (dejar|renunciar|cambiar)|seguir en mi empresa|continuar en mi trabajo|estabilidad laboral)\b/,
    bonusArraigo: 22,
    bonusClaridad: 6,
  },
  {
    etiqueta: 'Disposición a presentar soportes laborales',
    patron: /\b(pruebas de mi trabajo|soportes de mi trabajo|certificado laboral|carta laboral)\b/,
    bonusArraigo: 10,
    bonusClaridad: 4,
  },
  {
    etiqueta: 'Estabilidad laboral o empresarial verificable',
    patron: /\b(contrato|indefinido|empresa|cargo|antiguedad|\d+\s*anos|registro mercantil|camara de comercio|seguridad social|rut)\b/,
    bonusArraigo: 14,
    bonusClaridad: 8,
  },
  {
    etiqueta: 'Soportes financieros y tributarios trazables',
    patron: /\b(extractos|declaracion de renta|impuestos|desprendibles|nomina|certificado de ingresos|contador|facturas|facturacion|cdt)\b/,
    bonusArraigo: 14,
    bonusClaridad: 10,
  },
  {
    etiqueta: 'Arraigo académico o familiar en país de origen',
    patron: /\b(universidad|semestre|matricula|posgrado|especializacion|conyuge|esposo|esposa|hijos|nucleo familiar|apartamento|casa propia|escrituras)\b/,
    bonusArraigo: 14,
    bonusClaridad: 6,
  },
  {
    etiqueta: 'Autofinanciación y ahorro programado',
    patron: /\b(ahorros propios|ahorro programado|propios recursos|presupuesto|tarjeta de credito|cupo|ingresos propios|autofinanciado)\b/,
    bonusArraigo: 10,
    bonusClaridad: 10,
  },
  {
    etiqueta: 'Propósito turístico o de negocios concreto',
    patron: /\b(turismo|vacaciones|hotel|reserva|itinerario|conferencia|feria|museo|parques)\b/,
    bonusArraigo: 6,
    bonusClaridad: 10,
  },
];

function detectarContradicciones(normResp, formData) {
  if (!formData || typeof formData !== 'object') return [];
  const contradicciones = [];

  // 1. Ocupación vs lo declarado
  if (
    formData.ocupacion === 'DES' &&
    /\b(trabajo actualmente|mi empresa me dio vacaciones|tengo empleo fijo|contrato indefinido actual)\b/.test(normResp)
  ) {
    contradicciones.push({
      detalle: 'Contradicción de ocupación: tu perfil indica desempleo, pero mencionas empleo vigente actual.',
      repregunta:
        'En su evaluación figura como desempleado, pero afirma tener empleo vigente. ¿Cuál es exactamente su situación laboral actual y desde cuándo?',
    });
  }

  if (
    (formData.ocupacion === 'EMP' || formData.ocupacion === 'EMPRES') &&
    /\b(estoy sin trabajo|no tengo trabajo|actualmente desempleado)\b/.test(normResp)
  ) {
    contradicciones.push({
      detalle: 'Contradicción de ocupación: declaraste empleo/empresa en el diagnóstico, pero afirmas estar sin trabajo.',
      repregunta:
        'Sus datos previos reportan actividad laboral formal, pero ahora indica no tener trabajo. ¿Hubo un cambio reciente que debamos considerar?',
    });
  }

  // 2. Tiempo de estadía
  if (
    (formData.tiempoEstadia === 'largo' || formData.tiempoEstadia === 'medio') &&
    /\b(solo\s+\d{1,2}\s+dias|una semana|dos semanas|8 dias|10 dias|12 dias|15 dias)\b/.test(normResp)
  ) {
    const rangoDesc = formData.tiempoEstadia === 'largo' ? 'mayor a 3 meses' : 'entre 1 y 3 meses';
    contradicciones.push({
      detalle: `Contradicción de estadía: tu perfil registra intención de estadía ${rangoDesc}, pero respondiste viaje corto.`,
      repregunta: `En su perfil previo indicó una estadía ${rangoDesc} y ahora habla de pocos días. ¿Por qué cambió la duración de su viaje?`,
    });
  }

  // 3. Quién paga el viaje
  if (
    (formData.quienPagaViaje === 'AMI' || formData.quienPagaViaje === 'FAM' || formData.quienPagaViaje === 'PAD') &&
    /\b(pago todo con mis propios recursos|100% con mis ahorros|autofinanciado totalmente)\b/.test(normResp)
  ) {
    contradicciones.push({
      detalle: 'Contradicción financiera: en el diagnóstico indicaste patrocinio de un tercero, pero afirmas autofinanciación total.',
      repregunta:
        'Sus respuestas previas indican que otra persona financiaría el viaje, pero ahora afirma pagarlo todo usted. ¿Quién costeará realmente los tiquetes y el hospedaje?',
    });
  }

  // 4. Negación previa de visa
  if (
    (formData.negacionVisa === 'si_reciente' || formData.negacionVisa === 'si_antigua') &&
    /\b(nunca me han negado|jamas me han rechazado|primera vez que solicito)\b/.test(normResp)
  ) {
    contradicciones.push({
      detalle: 'Contradicción crítica de historial: ocultaste o negaste una denegación de visa previa registrada en tu perfil.',
      repregunta:
        'El sistema consular registra solicitudes previas denegadas. ¿Por qué afirma que nunca le han negado la visa? La omisión de historial conlleva rechazo inmediato.',
    });
  }

  // 5. Viajes internacionales
  if (
    formData.viajesInternacionales === '0' &&
    /\b(he viajado a muchos paises|viajo seguido al exterior|tengo varios sellos)\b/.test(normResp)
  ) {
    contradicciones.push({
      detalle: 'Contradicción de historial de viajes: registras 0 viajes previos, pero afirmas viajar con frecuencia.',
      repregunta:
        'Su perfil indica que no ha salido del país anteriormente. ¿A qué países afirma haber viajado y en qué fechas?',
    });
  }

  // 6. Familiares indocumentados
  if (
    formData.familiaresIndocumentados === 'si' &&
    /\b(ningun familiar mio|no tengo familiares|todos estan legales)\b/.test(normResp)
  ) {
    contradicciones.push({
      detalle: 'Contradicción familiar: tu perfil reporta familiares indocumentados en EE.UU., pero lo negaste en tu respuesta.',
      repregunta:
        'Usted reportó previamente familiares en situación irregular en EE.UU. ¿Por qué niega ahora su existencia o estatus?',
    });
  }

  return contradicciones;
}

function esNegativaLegitimaDeTrabajo(normResp) {
  return /\b(no|nunca|jamas|prohibe|pausado|sin trabajar|no trabajare|exclusivamente turistico|no planeo trabajar|descarto)\b/.test(
    normResp
  );
}

function evaluarPertinenciaPregunta(pregunta, normResp) {
  const cat = normalizarTexto(pregunta?.categoria || '');
  const textoP = normalizarTexto(pregunta?.pregunta || '');

  // 1. Preguntas sobre ingresos en efectivo, extractos o solvencia económica
  if (
    cat === 'ingresos' ||
    cat === 'economico' ||
    /\b(efectivo|extractos|solvencia|ingresos|financia|pagar|dinero|presupuesto|salario)\b/.test(textoP)
  ) {
    const tieneSoporteTrazable = /\b(declaracion|renta|impuestos|facturas|facturacion|rut|contador|contrato|desprendibles|nomina|extractos|certificado de ingresos|ahorros|ahorro|cdt|tarjeta de credito|liquidacion|pension|arrendamiento)\b/.test(
      normResp
    );
    if (!tieneSoporteTrazable) {
      return {
        faltante:
          'Falta nombrar los documentos formales específicos que comprueban tus ingresos o solvencia (por ejemplo: contrato laboral, desprendibles de nómina, declaración de renta, facturas o certificado de ingresos firmado por contador)',
        repregunta:
          'Mencionas respaldo laboral, pero sin extractos sólidos necesito saber exactamente qué documentos formales traes: ¿tienes contrato laboral, desprendibles de nómina, declaración de renta, facturas o certificado de ingresos firmado por contador?',
        penalizacionClaridad: 12,
        penalizacionCoherencia: 10,
      };
    }
    return null;
  }

  // 2. Preguntas sobre negación previa 214(b)
  if (cat === 'historial' && /\b(negaron|denegada|rechazada|214\(b\)|214b)\b/.test(textoP)) {
    const explicaCambio = /\b(cambio|mejore|ascenso|incremento|contrato|antiguedad|patrimonio|vehiculo|propiedad|estudios|20\d\d|estabilidad)\b/.test(
      normResp
    );
    if (!explicaCambio) {
      return {
        faltante: 'Falta explicar qué cambió objetivamente en tu perfil desde la negación anterior',
        repregunta:
          '¿Qué cambio concreto y verificable ha tenido tu situación laboral, económica o familiar desde esa negación anterior?',
        penalizacionClaridad: 10,
        penalizacionCoherencia: 12,
      };
    }
    return null;
  }

  // 3. Preguntas sobre propósito, itinerario o duración
  if (
    cat === 'proposito' ||
    /\b(proposito|itinerario|ciudad|tiempo|cuanto|hospedar|atracciones)\b/.test(textoP)
  ) {
    const tieneDetalleViaje = /\b(turismo|vacaciones|negocios|conferencia|feria|hotel|dias|semana|fecha|ciudad|miami|orlando|nueva york|boston|los angeles|chicago|texas)\b/.test(
      normResp
    );
    if (!tieneDetalleViaje) {
      return {
        faltante: 'Falta precisar ciudad de destino, duración exacta en días o propósito concreto del viaje',
        repregunta:
          'Para evaluar tu propósito necesito precisión: ¿a qué ciudad específica viajas, cuántos días exactos te quedas y dónde te hospedarás?',
        penalizacionClaridad: 12,
        penalizacionCoherencia: 12,
      };
    }
    return null;
  }

  // 4. Preguntas sobre familiares o pareja en EE.UU.
  if (
    cat === 'familiar' &&
    /\b(eeuu|estados unidos|hermano|madre|padre|tio|pareja|novio|novia|familiares)\b/.test(textoP)
  ) {
    const aclaraEstatusORetorno = /\b(ciudadano|residente|visa|legal|estatus|regreso|trabajo|empresa|estudio|colombia|pais|turismo|corto)\b/.test(
      normResp
    );
    if (!aclaraEstatusORetorno) {
      return {
        faltante: 'Falta aclarar el estatus migratorio de tu familiar en EE.UU. o tus lazos independientes de retorno',
        repregunta:
          '¿Cuál es exactamente el estatus migratorio de tu familiar allá y qué obligaciones ineludibles te obligan a regresar?',
        penalizacionClaridad: 8,
        penalizacionCoherencia: 10,
      };
    }
    return null;
  }

  // 5. Preguntas sobre edad, ocupación o garantías de retorno
  if (cat === 'edad' || cat === 'ocupacion' || cat === 'garantias') {
    const tieneCompromiso = /\b(contrato|empresa|trabajo|empleo|mantener|semestre|matricula|universidad|especializacion|posgrado|pension|conyuge|hijos|apartamento|casa|rut|extractos)\b/.test(
      normResp
    );
    if (!tieneCompromiso) {
      return {
        faltante:
          'Falta mencionar un vínculo activo concreto (empleo, matrícula académica, pensión o patrimonio) que garantice tu retorno',
        repregunta:
          '¿Qué compromiso laboral, académico o patrimonial verificable en tu país te obliga a regresar en la fecha prevista?',
        penalizacionClaridad: 10,
        penalizacionCoherencia: 10,
      };
    }
  }

  return null;
}

/**
 * Evalúa una respuesta del usuario en el Simulador Consular con análisis heurístico de
 * señales 214(b), coherencia frente al diagnóstico y generación de repregunta dinámica.
 * @param {Object} params
 * @param {Object} params.pregunta Objeto pregunta del pool
 * @param {string} params.respuestaUsuario Texto ingresado o dictado por el usuario
 * @param {Object} [params.formData] Respuestas del diagnóstico (opcional)
 * @param {string} [params.perfil] Perfil de riesgo del diagnóstico (opcional)
 * @param {'el'|'ella'|'neutro'} [params.genero='neutro'] Pronombre preferido
 */
export function evaluarRespuestaConsular({
  pregunta,
  respuestaUsuario,
  formData = {},
  perfil = '',
  genero = 'neutro',
}) {
  const textoOriginal = String(respuestaUsuario || '').trim();
  const norm = normalizarTexto(textoOriginal);
  const palabras = norm ? norm.split(' ').filter(Boolean) : [];
  const numPalabras = palabras.length;

  // Caso especial: respuesta vacía o extremadamente corta
  if (numPalabras < 4) {
    const desgloseVacio = {
      claridad: 15,
      coherencia: 25,
      arraigo: 20,
      controlRiesgo: 20,
    };
    return {
      scoreTotal: 20,
      veredicto: 'BANDERA_ROJA',
      desglose: desgloseVacio,
      banderasRojas: ['Respuesta insuficiente o evasiva (menos de 4 palabras)'],
      contradicciones: [],
      fortalezasDetectadas: [],
      repreguntaDinamica:
        'No escuché una respuesta concreta. En la embajada tienes menos de 15 segundos para responder con hechos claros: ¿cuál es tu respuesta específica a esta pregunta?',
      analisisPersonalizado:
        'Tu respuesta es demasiado breve para sostener una entrevista consular. El oficial necesita hechos concretos (fechas, ocupación, ingresos o lazos verificables) en una o dos oraciones firmes.',
    };
  }

  // 1. Evaluar banderas rojas
  const banderasDetectadas = [];
  for (const regla of REGLAS_BANDERA_ROJA) {
    const coincide = regla.patrones.some((rx) => rx.test(norm));
    if (!coincide) continue;
    // Evitar falso positivo cuando el usuario niega categóricamente trabajar en EE.UU.
    if (regla.id === 'trabajo_eeuu' && esNegativaLegitimaDeTrabajo(norm) && !/\b(si|claro|puedo seguir|desde el hotel)\b/.test(norm)) {
      continue;
    }
    banderasDetectadas.push(regla);
  }

  // 2. Evaluar contradicciones contra formData
  const contradicciones = detectarContradicciones(norm, formData);

  // 3. Evaluar señales positivas de arraigo y claridad
  const fortalezasDetectadas = [];
  let bonusArraigo = 0;
  let bonusClaridad = 0;
  for (const senal of SENALES_POSITIVAS) {
    if (senal.patron.test(norm)) {
      fortalezasDetectadas.push(senal.etiqueta);
      bonusArraigo += senal.bonusArraigo;
      bonusClaridad += senal.bonusClaridad;
    }
  }

  // 4. Coincidencia temática y pertinencia específica respecto a la pregunta actual
  const textoPregunta = normalizarTexto(pregunta?.pregunta || '');
  const palabrasPregunta = textoPregunta.split(' ').filter((w) => w.length > 4);
  const overlapTema = palabrasPregunta.some((w) => norm.includes(w));
  const pertinencia = evaluarPertinenciaPregunta(pregunta, norm);

  // 5. Calcular los 4 ejes (0-100)
  let claridad = 62 + bonusClaridad;
  if (numPalabras >= 12 && numPalabras <= 75) claridad += 14;
  else if (numPalabras < 8) claridad -= 18;
  else if (numPalabras > 120) claridad -= 12;

  let coherencia = 78 + (overlapTema ? 10 : 0);
  let arraigo = 54 + bonusArraigo;
  let controlRiesgo = perfil === 'Alto Riesgo' ? 76 : perfil === 'Viabilidad Media' ? 82 : 88;

  if (pertinencia) {
    claridad -= pertinencia.penalizacionClaridad;
    coherencia -= pertinencia.penalizacionCoherencia;
  }

  for (const b of banderasDetectadas) {
    controlRiesgo -= b.penalizacion;
    arraigo -= Math.round(b.penalizacion * 0.65);
    if (b.id === 'evasiva_dubitativa') {
      claridad -= 22;
      coherencia -= 15;
    }
  }

  coherencia -= contradicciones.length * 36;
  controlRiesgo -= contradicciones.length * 26;

  const desglose = {
    claridad: clamp(claridad),
    coherencia: clamp(coherencia),
    arraigo: clamp(arraigo),
    controlRiesgo: clamp(controlRiesgo),
  };

  const scoreTotal = clamp(
    desglose.claridad * 0.2 +
      desglose.coherencia * 0.25 +
      desglose.arraigo * 0.25 +
      desglose.controlRiesgo * 0.3
  );

  const haySevera = banderasDetectadas.some((b) => b.severa) || contradicciones.length > 0;
  let veredicto = 'SOLIDA';
  if (haySevera || scoreTotal < 45) veredicto = 'BANDERA_ROJA';
  else if (scoreTotal < 65) veredicto = 'RIESGO_MODERADO';
  else if (scoreTotal < 82 || pertinencia) veredicto = 'ACEPTABLE';

  // 6. Repregunta dinámica (prioriza contradicciones > bandera severa > pertinencia específica > falta de detalle)
  let repreguntaDinamica = null;
  if (contradicciones.length > 0) {
    repreguntaDinamica = contradicciones[0].repregunta;
  } else if (banderasDetectadas.length > 0) {
    repreguntaDinamica = banderasDetectadas[0].repregunta;
  } else if (pertinencia) {
    repreguntaDinamica = pertinencia.repregunta;
  } else if (veredicto === 'RIESGO_MODERADO') {
    repreguntaDinamica =
      'Entiendo su punto, pero necesito mayor contundencia. ¿Qué documento o compromiso concreto en su país respalda lo que acaba de afirmar?';
  }

  // 7. Análisis personalizado referenciando lo que el usuario escribió y lo que falta para la pregunta
  const fragmentos = [];
  if (fortalezasDetectadas.length > 0) {
    fragmentos.push(
      `Tu respuesta acierta en proyectar ${fortalezasDetectadas.slice(0, 2).map((f) => f.toLowerCase()).join(' y ')}.`
    );
  }
  if (contradicciones.length > 0) {
    fragmentos.push(contradicciones[0].detalle);
  }
  if (banderasDetectadas.length > 0) {
    fragmentos.push(
      `Se detectaron señales de alerta 214(b): ${banderasDetectadas.map((b) => b.etiqueta.toLowerCase()).join('; ')}.`
    );
  }
  if (pertinencia) {
    fragmentos.push(`Sin embargo, frente a esta pregunta específica: ${pertinencia.faltante}.`);
  } else if (fortalezasDetectadas.length === 0 && banderasDetectadas.length === 0 && contradicciones.length === 0) {
    fragmentos.push(
      'Aunque no activaste alertas críticas, conviene añadir un dato verificable (fecha de retorno, antigüedad laboral o soporte financiero) para cerrar toda duda.'
    );
  }

  if (numPalabras > 120) {
    fragmentos.push('Tu respuesta fue extensa; en ventanilla intenta sintetizar en máximo 2 o 3 oraciones.');
  }

  return {
    scoreTotal,
    veredicto,
    desglose,
    banderasRojas: banderasDetectadas.map((b) => b.etiqueta),
    contradicciones: contradicciones.map((c) => c.detalle),
    fortalezasDetectadas,
    repreguntaDinamica: repreguntaDinamica ? adaptarGeneroTexto(repreguntaDinamica, genero) : null,
    analisisPersonalizado: adaptarGeneroTexto(fragmentos.join(' '), genero),
  };
}

/**
 * Consolida el historial completo de la entrevista en un reporte final de preparación 214(b).
 * @param {Object} params
 * @param {Array} params.historial Lista de respuestas evaluadas durante la sesión
 * @param {Object} [params.formData] Respuestas del diagnóstico
 * @param {string} [params.perfil] Perfil de riesgo del usuario
 * @param {'el'|'ella'|'neutro'} [params.genero='neutro'] Pronombre preferido
 */
export function generarReporteFinalConsular({
  historial = [],
  formData = {},
  perfil = '',
  genero = 'neutro',
}) {
  const items = Array.isArray(historial) ? historial : [];
  if (items.length === 0) {
    return {
      veredictoGeneral: 'ZONA_GRIS_214B',
      scoreGlobal: 0,
      desglosePromedio: { claridad: 0, coherencia: 0, arraigo: 0, controlRiesgo: 0 },
      fortalezas: [],
      vulnerabilidades214b: ['No se registraron respuestas evaluadas en esta sesión.'],
      resumenEjecutivo: 'Completa las preguntas de la entrevista para obtener tu diagnóstico consular 214(b).',
    };
  }

  const evaluaciones = items.map((item) => {
    if (item.evaluacion && item.evaluacion.desglose) return item.evaluacion;
    return evaluarRespuestaConsular({
      pregunta: { id: item.preguntaId, pregunta: item.preguntaText, categoria: item.categoria },
      respuestaUsuario: item.respuestaUsuario || '',
      formData,
      perfil,
    });
  });

  const n = evaluaciones.length;
  const suma = evaluaciones.reduce(
    (acc, ev) => ({
      claridad: acc.claridad + ev.desglose.claridad,
      coherencia: acc.coherencia + ev.desglose.coherencia,
      arraigo: acc.arraigo + ev.desglose.arraigo,
      controlRiesgo: acc.controlRiesgo + ev.desglose.controlRiesgo,
      scoreTotal: acc.scoreTotal + ev.scoreTotal,
    }),
    { claridad: 0, coherencia: 0, arraigo: 0, controlRiesgo: 0, scoreTotal: 0 }
  );

  const desglosePromedio = {
    claridad: clamp(suma.claridad / n),
    coherencia: clamp(suma.coherencia / n),
    arraigo: clamp(suma.arraigo / n),
    controlRiesgo: clamp(suma.controlRiesgo / n),
  };
  const scoreGlobal = clamp(suma.scoreTotal / n);

  const fortalezasSet = new Set();
  const vulnerabilidadesSet = new Set();
  let totalBanderas = 0;

  for (const ev of evaluaciones) {
    (ev.fortalezasDetectadas || []).forEach((f) => fortalezasSet.add(f));
    (ev.contradicciones || []).forEach((c) => {
      vulnerabilidadesSet.add(c);
      totalBanderas += 1;
    });
    (ev.banderasRojas || []).forEach((b) => {
      vulnerabilidadesSet.add(b);
      totalBanderas += 1;
    });
  }

  // Añadir vulnerabilidades estructurales del perfil si aplica
  if (formData?.negacionVisa === 'si_reciente') {
    vulnerabilidadesSet.add('Antecedente de negación 214(b) reciente exige demostrar cambios verificables');
  }
  if (formData?.ocupacion === 'DES') {
    vulnerabilidadesSet.add('Situación de desempleo actual reduce la percepción de arraigo laboral');
  }

  let veredictoGeneral = 'APROBACION_PROBABLE';
  if (scoreGlobal < 55 || totalBanderas >= 2) {
    veredictoGeneral = 'ALTO_RIESGO_214B';
  } else if (scoreGlobal < 78 || totalBanderas >= 1) {
    veredictoGeneral = 'ZONA_GRIS_214B';
  }

  const resumenPorVeredicto = {
    APROBACION_PROBABLE:
      'Tu desempeño verbal proyecta claridad, coherencia con tu perfil y lazos sólidos de retorno frente al criterio 214(b). Mantén respuestas breves y documentadas el día de la cita.',
    ZONA_GRIS_214B:
      'Presentas una base aceptable, pero aún existen ambigüedades o puntos sensibles que un oficial consular podría cuestionar bajo la Sección 214(b). Conviene reforzar tus argumentos antes de la entrevista.',
    ALTO_RIESGO_214B:
      'Tus respuestas activaron banderas rojas o contradicciones críticas frente al criterio 214(b). Se recomienda preparar estratégicamente cada respuesta y alinear tus soportes antes de presentarte al consulado.',
  };

  return {
    veredictoGeneral,
    scoreGlobal,
    desglosePromedio,
    fortalezas: Array.from(fortalezasSet).slice(0, 4),
    vulnerabilidades214b: Array.from(vulnerabilidadesSet).slice(0, 4),
    resumenEjecutivo: adaptarGeneroTexto(resumenPorVeredicto[veredictoGeneral], genero),
  };
}
