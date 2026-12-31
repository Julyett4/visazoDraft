import { useState, useEffect, useRef, useMemo } from 'react';
import { obtenerPreguntasPersonalizadas, POOL_PREGUNTAS, adaptarGeneroTexto } from '../data/simulatorQuestions';
import { evaluarRespuestaConsular, generarReporteFinalConsular } from '../services/consularEngine';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

const RECENT_IDS_KEY = 'visazo_sim_recent_ids';

function getRecentQuestionIds() {
  try {
    const raw = localStorage.getItem(RECENT_IDS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveRecentQuestionIds(ids) {
  try {
    const maxKeep = Math.max(0, POOL_PREGUNTAS.length - 6);
    const deduped = Array.from(new Set(ids));
    const trimmed = deduped.length > maxKeep ? deduped.slice(-maxKeep) : deduped;
    localStorage.setItem(RECENT_IDS_KEY, JSON.stringify(trimmed));
  } catch {
    // ignore storage quota errors
  }
}

function selectBestSpanishVoice(voices) {
  if (!Array.isArray(voices) || voices.length === 0) return null;
  const spanishVoices = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith('es'));
  if (spanishVoices.length === 0) return null;

  const scoreVoice = (v) => {
    const name = (v.name || '').toLowerCase();
    let score = 0;
    if (/natural|online|neural|wavenet|google/.test(name)) score += 100;
    if (/paulina|monica|mónica|jorge|juan|dalia|alonso|sabina|raul|raúl/.test(name)) score += 50;
    if (v.lang.toLowerCase().includes('co') || v.lang.toLowerCase().includes('mx') || v.lang.toLowerCase().includes('us')) score += 10;
    if (!v.localService) score += 5;
    return score;
  };

  return [...spanishVoices].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0];
}

function resaltarPalabrasTrampa(texto) {
  if (!texto) return { html: '', trampasDetectadas: [] };
  
  const todasLasTrampas = [
    "trabajar", "trabajo", "quedarme", "quedarse", "empleo", "buscar trabajo", 
    "informal", "sin papeles", "frontera", "prestar", "prestado", "prestada", 
    "regalar", "amigo", "novio", "novia", "tío", "tía", "primo", "prima", 
    "conocido", "suerte", "improvisar", "oportunidad", "quedar un tiempo", 
    "quedar unos meses", "injusto", "mal genio", "quedar", "quedarse alla",
    "buscar vida", "ganar dolares", "dolares"
  ];
  
  const trampasDetectadas = [];
  const limpiar = (str) => str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  
  let textoHtml = texto;
  
  todasLasTrampas.sort((a, b) => b.length - a.length);
  
  todasLasTrampas.forEach((trampa) => {
    const trampaSingular = trampa;
    const trampaPlural = trampa.endsWith('s') ? trampa : trampa + 's';
    
    const regex = new RegExp(
      `(?<=^|[^a-zA-ZáéíóúÁÉÍÓÚñÑüÜ])(${trampaSingular}|${trampaPlural})(?=$|[^a-zA-ZáéíóúÁÉÍÓÚñÑüÜ])`,
      'gi'
    );
    
    if (regex.test(textoHtml)) {
      if (!trampasDetectadas.includes(trampa)) {
        trampasDetectadas.push(trampa);
      }
      textoHtml = textoHtml.replace(regex, (match) => `<span class="trampa-resaltada">${match}</span>`);
    } else {
      const trampaSinAcentosSingular = limpiar(trampaSingular);
      const trampaSinAcentosPlural = limpiar(trampaPlural);
      
      const regexTolerante = new RegExp(
        `(?<=^|[^a-zA-ZáéíóúÁÉÍÓÚñÑüÜ])(${trampaSinAcentosSingular}|${trampaSinAcentosPlural})(?=$|[^a-zA-ZáéíóúÁÉÍÓÚñÑüÜ])`,
        'gi'
      );
      
      if (regexTolerante.test(textoHtml)) {
        if (!trampasDetectadas.includes(trampa)) {
          trampasDetectadas.push(trampa);
        }
        textoHtml = textoHtml.replace(regexTolerante, (match) => `<span class="trampa-resaltada">${match}</span>`);
      }
    }
  });
  
  return {
    html: textoHtml,
    trampasDetectadas
  };
}

function evaluarCriteriosAutomaticamente(pregunta, texto, trampasDetectadas) {
  const criterios = pregunta.criterios || [];
  const palabras = texto.trim().split(/\s+/).filter(Boolean);
  const totalPalabras = palabras.length;
  const tieneNumeros = /\d+/.test(texto) || /(uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez)/i.test(texto);
  const textoLimpio = texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  return criterios.map((criterio) => {
    const critLimpio = criterio.toLowerCase();

    if (critLimpio.includes("conciso") || critLimpio.includes("breve") || critLimpio.includes("corta")) {
      return totalPalabras >= 2 && totalPalabras <= 22;
    }

    if (critLimpio.includes("evitaste") || critLimpio.includes("riesgo") || critLimpio.includes("trampa") || critLimpio.includes("lo que nunca")) {
      return trampasDetectadas.length === 0;
    }

    if (critLimpio.includes("edad") || critLimpio.includes("cantidad") || critLimpio.includes("salario") || critLimpio.includes("monto") || critLimpio.includes("fecha") || critLimpio.includes("duracion") || critLimpio.includes("tiempo") || critLimpio.includes("hijos")) {
      if (textoLimpio.includes("no tengo") || textoLimpio.includes("ningun") || textoLimpio.includes("soltero") || textoLimpio.includes("no he viajado") || textoLimpio.includes("ninguna")) {
        return true;
      }
      return tieneNumeros;
    }

    if (critLimpio.includes("estabilidad") || critLimpio.includes("arraigo") || critLimpio.includes("contrato") || critLimpio.includes("cargo") || critLimpio.includes("funciones") || critLimpio.includes("bienes")) {
      const palabrasEstabilidad = ["trabaj", "cargo", "funcion", "empresa", "año", "propied", "apartamento", "casa", "estudi"];
      const tienePalabraEstabilidad = palabrasEstabilidad.some(p => textoLimpio.includes(p));
      return totalPalabras >= 4 && tienePalabraEstabilidad;
    }

    if (critLimpio.includes("seguro") || critLimpio.includes("claridad") || critLimpio.includes("coherente") || critLimpio.includes("directo")) {
      return trampasDetectadas.length === 0 && totalPalabras >= 3;
    }

    return false;
  });
}

export default function SimulatorScreen({ sol: propSol, onOpenPlanModal, onBack: propOnBack, onSaveSimulationResults }) {
  const [sol, setSol] = useState(propSol || null);
  
  useEffect(() => {
    if (propSol) {
      setSol(propSol);
    } else {
      try {
        const stored = localStorage.getItem('visazo_solicitud');
        if (stored) {
          setSol(JSON.parse(stored));
        }
      } catch (err) {
        console.error("Error reading visazo_solicitud from localStorage:", err);
      }
    }
  }, [propSol]);

  const onBack = propOnBack || (() => {
    window.location.href = import.meta.env.BASE_URL || '/';
  });

  const [subStep, setSubStep] = useState('bienvenida'); // 'bienvenida', 'pregunta', 'final'
  const [preguntas, setPreguntas] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswerText, setUserAnswerText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingError, setRecordingError] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isSubstantiationOpen, setIsSubstantiationOpen] = useState(false);

  // Motor consular inteligente y repregunta dinámica
  const [evalResult, setEvalResult] = useState(null);
  const [streamedAnalysis, setStreamedAnalysis] = useState('');
  const [followUpAnswerText, setFollowUpAnswerText] = useState('');
  const [followUpResult, setFollowUpResult] = useState(null);
  const [analyzingFollowUp, setAnalyzingFollowUp] = useState(false);
  const [finalReport, setFinalReport] = useState(null);

  // Web Speech API (TTS Voz del Cónsul + STT Dictado)
  const [speechSupported] = useState(
    () => typeof window !== 'undefined' && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition)
  );
  const [ttsSupported] = useState(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window
  );
  const [consulVoiceEnabled, setConsulVoiceEnabled] = useState(false);

  // Preferencia de pronombre / género ('el' | 'ella' | 'neutro')
  const [genero, setGenero] = useState(() => {
    try {
      const saved = localStorage.getItem('visazo_sim_genero');
      return ['el', 'ella', 'neutro'].includes(saved) ? saved : 'neutro';
    } catch {
      return 'neutro';
    }
  });

  const handleGeneroChange = (nextGenero) => {
    setGenero(nextGenero);
    try {
      localStorage.setItem('visazo_sim_genero', nextGenero);
    } catch {
      // ignore storage errors
    }
  };
  
  // Checkboxes de autoevaluación para la pregunta actual
  const [checkedCriterios, setCheckedCriterios] = useState([false, false, false]);

  // Historial de respuestas para persistencia
  const [simulationHistory, setSimulationHistory] = useState([]);
  const [finalScore, setFinalScore] = useState(0);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  // Referencia para la API de reconocimiento de voz y mejor voz TTS
  const recognitionRef = useRef(null);
  const bestVoiceRef = useRef(null);

  const formData = useMemo(() => {
    const fd = {};
    if (sol && Array.isArray(sol.respuestas)) {
      sol.respuestas.forEach((r) => {
        fd[r.preguntaId] = r.respuesta;
      });
    }
    return fd;
  }, [sol]);

  // Desplazarse de forma suave hasta el card del simulador al montarse el componente
  useEffect(() => {
    const cardEl = document.getElementById('card') || document.getElementById('app');
    if (cardEl) {
      cardEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  // Inicializar preguntas basadas en el diagnóstico del usuario
  useEffect(() => {
    const seleccionadas = obtenerPreguntasPersonalizadas(formData, {
      excludeIds: getRecentQuestionIds()
    });
    setPreguntas(seleccionadas);
  }, [formData]);

  // Inicializar Web Speech API (dictado por voz y voces TTS)
  useEffect(() => {
    const hasSpeechSynthesis = typeof window !== 'undefined' && 'speechSynthesis' in window;
    const updateVoices = () => {
      if (hasSpeechSynthesis) {
        bestVoiceRef.current = selectBestSpanishVoice(window.speechSynthesis.getVoices());
      }
    };
    if (hasSpeechSynthesis) {
      updateVoices();
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'es-CO';

      rec.onstart = () => {
        setIsRecording(true);
        setRecordingError('');
      };

      rec.onresult = (event) => {
        const text = event.results[0][0].transcript;
        setUserAnswerText((prev) => (prev ? prev + ' ' + text : text));
      };

      rec.onerror = (event) => {
        console.error('Error de SpeechRecognition:', event.error);
        if (event.error === 'not-allowed') {
          setRecordingError('Permiso de micrófono denegado. Escribe tu respuesta.');
        } else {
          setRecordingError('No se pudo reconocer tu voz. Escribe tu respuesta.');
        }
        setIsRecording(false);
      };

      rec.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = rec;
    }

    return () => {
      if (hasSpeechSynthesis) {
        window.speechSynthesis.onvoiceschanged = null;
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const utterConsulText = (text) => {
    if (!ttsSupported || !text) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const voice = bestVoiceRef.current || selectBestSpanishVoice(window.speechSynthesis.getVoices());
      if (voice) {
        utterance.voice = voice;
        utterance.lang = voice.lang;
      } else {
        utterance.lang = 'es-CO';
      }
      utterance.rate = 0.97;
      utterance.pitch = 0.98;
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.error('Error en speechSynthesis:', e);
    }
  };

  const speakConsulText = (text) => {
    if (!consulVoiceEnabled) return;
    utterConsulText(text);
  };

  // Leer la pregunta del cónsul en voz alta cuando cambia y la voz está activa
  useEffect(() => {
    if (subStep === 'pregunta' && consulVoiceEnabled && preguntas[currentIdx]?.pregunta && !showFeedback && !analyzing) {
      speakConsulText(adaptarGeneroTexto(preguntas[currentIdx].pregunta, genero));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subStep, currentIdx, consulVoiceEnabled, genero]);

  // Efecto de escritura progresiva para el análisis personalizado del cónsul
  useEffect(() => {
    const fullText = evalResult?.analisisPersonalizado || '';
    if (!showFeedback || !fullText) {
      return;
    }

    const prefersReduced = typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const t = setTimeout(() => setStreamedAnalysis(fullText), 0);
      return () => clearTimeout(t);
    }

    let idx = 0;
    const timer = setInterval(() => {
      idx += 4;
      if (idx >= fullText.length) {
        setStreamedAnalysis(fullText);
        clearInterval(timer);
      } else {
        setStreamedAnalysis(fullText.slice(0, idx));
      }
    }, 18);

    return () => clearInterval(timer);
  }, [evalResult, showFeedback]);

  const handleToggleConsulVoice = () => {
    setConsulVoiceEnabled((prev) => {
      const next = !prev;
      if (!next && ttsSupported) {
        window.speechSynthesis.cancel();
      } else if (next && subStep === 'pregunta' && preguntas[currentIdx]?.pregunta) {
        utterConsulText(adaptarGeneroTexto(preguntas[currentIdx].pregunta, genero));
      }
      return next;
    });
  };

  const handleMicToggle = () => {
    if (!recognitionRef.current) return;

    if (isRecording) {
      recognitionRef.current.stop();
    } else {
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.error('Error al iniciar el reconocimiento:', e);
      }
    }
  };

  const resortearPreguntaActual = () => {
    if (isRecording && recognitionRef.current) {
      recognitionRef.current.stop();
    }
    const recentIds = getRecentQuestionIds();
    const currentIds = preguntas.map((s) => s.id);
    const freshPool = POOL_PREGUNTAS.filter(
      (p) => !currentIds.includes(p.id) && !recentIds.includes(p.id)
    );
    const delPool = freshPool.length > 0
      ? freshPool
      : POOL_PREGUNTAS.filter((p) => !currentIds.includes(p.id));
    if (delPool.length > 0) {
      const nuevaPregunta = delPool[Math.floor(Math.random() * delPool.length)];
      saveRecentQuestionIds([...recentIds, nuevaPregunta.id]);
      setPreguntas((prev) => {
        const next = [...prev];
        next[currentIdx] = nuevaPregunta;
        return next;
      });
      setUserAnswerText('');
      setRecordingError('');
      setIsRecording(false);
      setIsSubstantiationOpen(false);
      setEvalResult(null);
      setFollowUpAnswerText('');
      setFollowUpResult(null);
    }
  };

  const startSimulation = () => {
    const recentIds = getRecentQuestionIds();
    const seleccionadas = obtenerPreguntasPersonalizadas(formData, {
      excludeIds: recentIds
    });
    saveRecentQuestionIds([...recentIds, ...seleccionadas.map((q) => q.id)]);
    setPreguntas(seleccionadas);
    setSubStep('pregunta');
    setCurrentIdx(0);
    setUserAnswerText('');
    setShowFeedback(false);
    setIsSubstantiationOpen(false);
    setEvalResult(null);
    setFollowUpAnswerText('');
    setFollowUpResult(null);
    setFinalReport(null);
    setCheckedCriterios([false, false, false]);
    setSimulationHistory([]);
    setFinalScore(0);
  };

  const handleAnswerSubmit = (e) => {
    e.preventDefault();
    if (isRecording && recognitionRef.current) {
      recognitionRef.current.stop();
    }

    const q = preguntas[currentIdx];
    const analisis = resaltarPalabrasTrampa(userAnswerText);
    const precalificado = evaluarCriteriosAutomaticamente(q, userAnswerText, analisis.trampasDetectadas);
    setCheckedCriterios(precalificado);

    const evaluacion = evaluarRespuestaConsular({
      pregunta: q,
      respuestaUsuario: userAnswerText,
      formData,
      perfil: sol?.perfil || '',
      genero
    });

    setAnalyzing(true);
    setStreamedAnalysis('');
    setFollowUpAnswerText('');
    setFollowUpResult(null);
    setTimeout(() => {
      setEvalResult(evaluacion);
      setAnalyzing(false);
      setShowFeedback(true);
      if (evaluacion.repreguntaDinamica && consulVoiceEnabled) {
        speakConsulText(adaptarGeneroTexto(evaluacion.repreguntaDinamica, genero));
      }
    }, 1000);
  };

  const handleFollowUpSubmit = (e) => {
    e.preventDefault();
    if (!followUpAnswerText.trim() || !evalResult?.repreguntaDinamica) return;

    const q = preguntas[currentIdx];
    setAnalyzingFollowUp(true);
    setTimeout(() => {
      const res = evaluarRespuestaConsular({
        pregunta: { ...q, pregunta: evalResult.repreguntaDinamica },
        respuestaUsuario: followUpAnswerText,
        formData,
        perfil: sol?.perfil || '',
        genero
      });
      setFollowUpResult(res);
      setAnalyzingFollowUp(false);
    }, 650);
  };

  const handleNextQuestion = () => {
    if (ttsSupported) {
      window.speechSynthesis.cancel();
    }

    const q = preguntas[currentIdx];
    const updatedHistory = [
      ...simulationHistory,
      {
        preguntaId: q.id,
        preguntaText: q.pregunta,
        categoria: q.categoria,
        respuestaUsuario: userAnswerText || '(Sin respuesta escrita)',
        evaluacion: evalResult || undefined,
        criteriosCumplidos: checkedCriterios.filter(Boolean).length,
        criteriosTotales: q.criterios.length
      }
    ];
    setSimulationHistory(updatedHistory);

    if (currentIdx < preguntas.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setUserAnswerText('');
      setShowFeedback(false);
      setIsSubstantiationOpen(false);
      setEvalResult(null);
      setFollowUpAnswerText('');
      setFollowUpResult(null);
      setCheckedCriterios([false, false, false]);
    } else {
      const report = generarReporteFinalConsular({
        historial: updatedHistory,
        formData,
        perfil: sol?.perfil || '',
        genero
      });
      setFinalReport(report);
      setFinalScore(report.scoreGlobal);
      setSubStep('final');

      if (onSaveSimulationResults) {
        onSaveSimulationResults({
          preguntasRealizadas: updatedHistory,
          puntajeSeguridad: report.scoreGlobal,
          reporteConsular: report,
          fechaCompletado: new Date().toISOString()
        });
      }
    }
  };

  const toggleCriterio = (index) => {
    setCheckedCriterios((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  // Función para exportar a PDF personalizado usando pdf-lib
  const handleDownloadPdf = async () => {
    setIsGeneratingPdf(true);
    try {
      const pdfDoc = await PDFDocument.create();
      
      // Página 1: Carátula e Índice de Seguridad
      let page1 = pdfDoc.addPage([612, 792]);
      const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
      const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
      
      // Colores corporativos
      const azulMarino = rgb(0.01, 0.03, 0.06); 
      const azulPrimario = rgb(0.15, 0.39, 0.92); 
      const purpuraPrimario = rgb(0.49, 0.23, 0.93); 
      const grisG700 = rgb(0.06, 0.09, 0.16); 
      const grisG500 = rgb(0.34, 0.41, 0.49); 
      const grisG100 = rgb(0.95, 0.96, 0.98); 
      const grisG200 = rgb(0.85, 0.88, 0.92);
      
      // Dibujar cabecera decorativa
      page1.drawRectangle({
        x: 0,
        y: 732,
        width: 612,
        height: 60,
        color: azulMarino
      });
      
      page1.drawText("VISAZO PRO", {
        x: 40,
        y: 752,
        size: 22,
        font: fontBold,
        color: rgb(1, 1, 1)
      });
      
      page1.drawText("REPORTE OFICIAL DE SIMULACIÓN CONSULAR", {
        x: 40,
        y: 695,
        size: 13,
        font: fontBold,
        color: azulPrimario
      });
      
      page1.drawLine({
        start: { x: 40, y: 685 },
        end: { x: 572, y: 685 },
        thickness: 1.5,
        color: azulPrimario
      });
      
      // Información de Perfil del Solicitante
      page1.drawText("INFORMACIÓN DE EVALUACIÓN", { x: 40, y: 655, size: 11, font: fontBold, color: grisG700 });
      page1.drawText(`Perfil de Viabilidad: ${sol?.perfil || 'No diagnosticado'}`, { x: 40, y: 635, size: 10, font: fontRegular, color: grisG700 });
      page1.drawText(`Tipo de Trámite: ${sol?.tipoTramite || 'B1/B2 (Turismo/Negocios)'}`, { x: 40, y: 620, size: 10, font: fontRegular, color: grisG700 });
      page1.drawText(`Fecha del Simulacro: ${new Date().toLocaleDateString('es-CO')}`, { x: 40, y: 605, size: 10, font: fontRegular, color: grisG700 });
      
      // Tarjeta de Score Consular
      page1.drawRectangle({
        x: 40,
        y: 410,
        width: 532,
        height: 160,
        color: grisG100,
        borderColor: grisG200,
        borderWidth: 1
      });
      
      page1.drawText("ÍNDICE DE SEGURIDAD CONSULAR", { x: 60, y: 540, size: 11, font: fontBold, color: grisG500 });
      page1.drawText(`${finalScore}%`, { x: 60, y: 450, size: 64, font: fontBold, color: purpuraPrimario });
      
      let msgDiagnostico = "";
      if (finalScore >= 70) {
        msgDiagnostico = "¡Buen desempeño en el simulacro! Demuestras una comunicación concisa e intenciones turísticas alineadas. No obstante, en la ventanilla real la consistencia con el DS-160 es indispensable.";
      } else if (finalScore >= 40) {
        msgDiagnostico = "Desempeño Moderado. Se identificaron algunas respuestas inconsistentes o términos dudosos que pueden generar sospechas sobre tus intenciones. Requiere corrección y práctica.";
      } else {
        msgDiagnostico = "Alerta de Riesgo. Presentas respuestas que disparan alarmas inmediatas de intención laboral o arraigo insuficiente. Es ineludible reestructurar tus argumentos estratégicos.";
      }
      
      const palabrasMsg = msgDiagnostico.split(' ');
      let linea = "";
      let yOffset = 510;
      for (let i = 0; i < palabrasMsg.length; i++) {
        if ((linea + palabrasMsg[i]).length > 40) {
          page1.drawText(linea, { x: 250, y: yOffset, size: 10, font: fontRegular, color: grisG700 });
          linea = palabrasMsg[i] + " ";
          yOffset -= 15;
        } else {
          linea += palabrasMsg[i] + " ";
        }
      }
      if (linea) {
        page1.drawText(linea, { x: 250, y: yOffset, size: 10, font: fontRegular, color: grisG700 });
      }

      // Página 2: Historial Detallado de Preguntas
      let page2 = pdfDoc.addPage([612, 792]);
      
      // Cabecera Página 2
      page2.drawRectangle({
        x: 0,
        y: 732,
        width: 612,
        height: 60,
        color: azulMarino
      });
      page2.drawText("VISAZO PRO - BITÁCORA DE RESPUESTAS", { x: 40, y: 752, size: 13, font: fontBold, color: rgb(1, 1, 1) });
      
      let yPos = 690;
      simulationHistory.forEach((h, index) => {
        if (yPos < 220) {
          page2 = pdfDoc.addPage([612, 792]);
          page2.drawRectangle({
            x: 0,
            y: 732,
            width: 612,
            height: 60,
            color: azulMarino
          });
          page2.drawText("VISAZO PRO - BITÁCORA DE RESPUESTAS", { x: 40, y: 752, size: 13, font: fontBold, color: rgb(1, 1, 1) });
          yPos = 690;
        }
        
        page2.drawText(`Pregunta ${index + 1}: ${h.preguntaText}`, { x: 40, y: yPos, size: 10, font: fontBold, color: grisG700 });
        yPos -= 16;
        
        page2.drawText("Tu respuesta:", { x: 50, y: yPos, size: 9, font: fontBold, color: grisG500 });
        yPos -= 13;
        
        const palabrasResp = h.respuestaUsuario.split(' ');
        let lineaResp = "";
        for (let i = 0; i < palabrasResp.length; i++) {
          if ((lineaResp + palabrasResp[i]).length > 80) {
            page2.drawText(lineaResp, { x: 50, y: yPos, size: 9, font: fontRegular, color: grisG700 });
            lineaResp = palabrasResp[i] + " ";
            yPos -= 11;
          } else {
            lineaResp += palabrasResp[i] + " ";
          }
        }
        if (lineaResp) {
          page2.drawText(lineaResp, { x: 50, y: yPos, size: 9, font: fontRegular, color: grisG700 });
          yPos -= 14;
        }
        
        page2.drawText(`Criterios de seguridad aprobados: ${h.criteriosCumplidos} de ${h.criteriosTotales}`, { x: 50, y: yPos, size: 9, font: fontRegular, color: azulPrimario });
        yPos -= 24; 
      });
      
      // Espacio para el aviso legal ineludible requerido al pie
      yPos = Math.min(yPos, 200);
      
      page2.drawRectangle({
        x: 40,
        y: 40,
        width: 532,
        height: 120,
        color: rgb(0.98, 0.98, 0.99),
        borderColor: grisG200,
        borderWidth: 1
      });
      
      page2.drawText("CONTROL Y CONFIDENCIALIDAD DE ASESORÍA", { x: 55, y: 140, size: 10, font: fontBold, color: azulPrimario });
      
      const avisoLegal = "Este reporte es de carácter único y exclusivo para Visazo Pro y servirá como insumo dentro de su asesoría de preparación consular. Para optimizar sus probabilidades de aprobación de visa, le recomendamos realizar el Diagnóstico de Viabilidad de Visa completo y contactar a nuestro equipo especializado a través de nuestro sitio web.";
      const palabrasAviso = avisoLegal.split(' ');
      let lineaAviso = "";
      let yAvisoOffset = 120;
      for (let i = 0; i < palabrasAviso.length; i++) {
        if ((lineaAviso + palabrasAviso[i]).length > 82) {
          page2.drawText(lineaAviso, { x: 55, y: yAvisoOffset, size: 8.5, font: fontRegular, color: grisG500 });
          lineaAviso = palabrasAviso[i] + " ";
          yAvisoOffset -= 12;
        } else {
          lineaAviso += palabrasAviso[i] + " ";
        }
      }
      if (lineaAviso) {
        page2.drawText(lineaAviso, { x: 55, y: yAvisoOffset, size: 8.5, font: fontRegular, color: grisG500 });
      }
      
      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `Reporte_Simulacion_Visazo_${new Date().toISOString().slice(0, 10)}.pdf`;
      link.click();
    } catch (err) {
      console.error("Error al generar el PDF:", err);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const isPremiumRecomendado = sol?.perfil === 'Viabilidad Media' || sol?.perfil === 'Alto Riesgo' || (sol && sol.tipoTramite !== 'B1B2');
  const alertasDetectadas = Array.isArray(sol?.hallazgos) ? sol.hallazgos : [];

  const getBienvenidaBadge = () => {
    if (!sol || !sol.perfil) return 'Práctica General · Simulador';
    return `Perfil: ${sol.perfil}`;
  };

  const renderBienvenidaDesc = () => {
    if (!sol || !sol.perfil) {
      return (
        <>
          El cónsul no solo evalúa tus papeles; evalúa tu coherencia, seguridad y tono de voz. Practica con <strong>3 preguntas clave de entrevista consular</strong> para ganar confianza frente a la ventanilla.
        </>
      );
    }
    if (sol.perfil === 'Alto Riesgo' || sol.perfil === 'Viabilidad Media') {
      return (
        <>
          El cónsul no solo evalúa tus papeles; evalúa tu coherencia, seguridad y tono de voz. Según tu diagnóstico (<strong>{sol.perfil}</strong>), preparamos <strong>3 preguntas críticas personalizadas</strong> para mitigar las alertas de tu perfil.
        </>
      );
    }
    return (
      <>
        Tu diagnóstico muestra un perfil de <strong>{sol.perfil}</strong>. Hemos seleccionado <strong>3 preguntas estratégicas</strong> para ayudarte a responder con precisión y evitar errores no forzados en la ventanilla.
      </>
    );
  };

  if (subStep === 'bienvenida') {
    return (
      <div className="rw" style={{ padding: '30px 24px' }}>
        <div className="sim-avatar-container">
          <div className="sim-avatar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
              <path d="M19 10v1a7 7 0 0 1-14 0v-1"/>
              <line x1="12" x2="12" y1="19" y2="22"/>
            </svg>
          </div>
        </div>

        <span className="sim-badge">{getBienvenidaBadge()}</span>
        
        <h1 className="rtitle" style={{ fontSize: '24px', fontWeight: '800', marginBottom: '12px', color: 'var(--g900)' }}>
          Simulador de Entrevista Consular
        </h1>
        <p className="rdesc" style={{ color: 'var(--g500)', fontSize: '14px', lineHeight: '1.5', margin: '0 auto 20px', maxWidth: '440px' }}>
          {renderBienvenidaDesc()}
        </p>

        {/* Selector accesible de pronombre / género */}
        <div className="sim-gender-box">
          <span className="sim-gender-label" id="sim-gender-label">
            ¿Cómo prefieres que te trate el cónsul?
          </span>
          <div className="sim-gender-group" role="radiogroup" aria-labelledby="sim-gender-label">
            {[
              { value: 'el', label: 'Él' },
              { value: 'ella', label: 'Ella' },
              { value: 'neutro', label: 'Neutro' }
            ].map((opt) => (
              <button
                key={opt.value}
                type="button"
                role="radio"
                aria-checked={genero === opt.value}
                className={`sim-gender-btn ${genero === opt.value ? 'sim-gender-btn-active' : ''}`}
                onClick={() => handleGeneroChange(opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {alertasDetectadas.length > 0 && (
          <div style={{
            backgroundColor: 'var(--naranja-bg)',
            border: '1px solid var(--naranja-b)',
            borderRadius: '12px',
            padding: '12px 14px',
            marginBottom: '20px',
            textAlign: 'left'
          }}>
            <div style={{ fontSize: '12px', fontWeight: '800', color: 'var(--naranja)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '6px' }}>
              Alertas detectadas en tu diagnóstico ({alertasDetectadas.length})
            </div>
            <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', color: 'var(--g700)', lineHeight: '1.45' }}>
              {alertasDetectadas.slice(0, 3).map((alerta, idx) => (
                <li key={idx}>{alerta}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="sim-features-box">
          <h2 className="sim-features-title">¿Cómo funciona el simulador?</h2>
          <ul className="sim-features-list">
            <li className="sim-feature-item">
              <div className="sim-feature-icon">✓</div>
              <div className="sim-feature-text">
                <strong>Preguntas Críticas:</strong> Enfrenta las alertas específicas de tu perfil (como ocupación, ingresos o viajes).
              </div>
            </li>
            <li className="sim-feature-item">
              <div className="sim-feature-icon">✓</div>
              <div className="sim-feature-text">
                <strong>Entrenamiento con Voz:</strong> Puedes responder hablando usando tu micrófono para simular la presión real de la ventanilla.
              </div>
            </li>
            <li className="sim-feature-item">
              <div className="sim-feature-icon">✓</div>
              <div className="sim-feature-text">
                <strong>Técnica del Semáforo:</strong> Conoce qué palabras trampa evitar (Rojo) y la estructura ideal recomendada por Visazo Pro (Verde).
              </div>
            </li>
            <li className="sim-feature-item">
              <div className="sim-feature-icon">✓</div>
              <div className="sim-feature-text">
                <strong>Autoevaluación:</strong> Califica tu seguridad y obtén tu Índice de Seguridad Consular al finalizar la prueba.
              </div>
            </li>
          </ul>
        </div>

        <div style={{ marginTop: '32px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <button className="sim-btn-primary" onClick={startSimulation}>
            <span>Iniciar simulación interactiva</span>
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
          <button className="sim-btn-secondary" onClick={onBack}>
            Volver a la página anterior
          </button>
        </div>
      </div>
    );
  }

  if (subStep === 'pregunta') {
    const q = preguntas[currentIdx];
    if (!q) return null;

    const analisis = resaltarPalabrasTrampa(userAnswerText);

    return (
      <div className="rw" style={{ padding: '24px 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--g500)', textTransform: 'uppercase', letterSpacing: '0.02em' }}>
            Pregunta {currentIdx + 1} de {preguntas.length}
          </span>
          <span className="rpill" style={{ background: 'rgba(37, 99, 235, 0.08)', color: 'var(--blue)', border: '1px solid rgba(37, 99, 235, 0.15)', padding: '4px 12px', fontSize: '11px', fontWeight: '700' }}>
            {sol?.perfil ? `Perfil: ${sol.perfil}` : 'Práctica General'}
          </span>
        </div>

        <div
          className="ptrack"
          style={{ height: '6px', borderRadius: '3px', overflow: 'hidden', marginBottom: '24px', backgroundColor: 'var(--g100)' }}
          role="progressbar"
          aria-label="Progreso de la simulación"
          aria-valuenow={currentIdx + 1}
          aria-valuemin="1"
          aria-valuemax={preguntas.length}
          aria-valuetext={`Pregunta ${currentIdx + 1} de ${preguntas.length}`}
        >
          <div 
            className="pfill" 
            style={{ 
              width: `${((currentIdx + 1) / preguntas.length) * 100}%`, 
              height: '100%', 
              background: 'linear-gradient(90deg, var(--blue) 0%, var(--purple) 100%)',
              boxShadow: '0 0 8px rgba(37,99,235,0.4)',
              transition: 'width 0.4s cubic-bezier(0.4, 0, 0.2, 1)' 
            }}
          />
        </div>

        <h1 className="sr-only">Simulador de Entrevista Consular - Pregunta {currentIdx + 1}</h1>

        {/* Cabina del Cónsul */}
        <div className="sim-consul-box" style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
              <div className="sim-consul-avatar">🇺🇸</div>
              <div style={{ textAlign: 'left' }}>
                <div className="sim-consul-title">Oficial Consular</div>
                <p className="sim-consul-question">"{adaptarGeneroTexto(q.pregunta, genero)}"</p>
              </div>
            </div>
            {ttsSupported && (
              <button
                type="button"
                className="sim-voice-toggle"
                aria-pressed={consulVoiceEnabled}
                onClick={handleToggleConsulVoice}
                title={consulVoiceEnabled ? 'Desactivar voz del cónsul' : 'Activar voz del cónsul'}
              >
                <span aria-hidden="true">{consulVoiceEnabled ? '🔊' : '🔇'}</span>
                <span>Voz del Cónsul</span>
              </button>
            )}
          </div>
        </div>

        {/* Botón de re-sorteo */}
        {!showFeedback && !analyzing && (
          <button 
            type="button" 
            onClick={resortearPreguntaActual}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--blue)',
              fontSize: '12.5px',
              fontWeight: '700',
              cursor: 'pointer',
              textDecoration: 'underline',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              margin: '-12px 0 16px auto',
              padding: '4px 8px',
              borderRadius: '6px',
              transition: 'background-color 0.2s ease'
            }}
            className="sim-resort-btn"
          >
            <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
            </svg>
            <span>Esta pregunta no aplica a mi caso (Cambiar)</span>
          </button>
        )}

        {/* Entrada de Respuesta */}
        {!showFeedback && !analyzing ? (
          <form onSubmit={handleAnswerSubmit}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <label htmlFor="user-response-textarea" style={{ fontSize: '13.5px', fontWeight: '700', color: 'var(--g700)', textAlign: 'left' }}>
                Practica tu respuesta verbalmente o escríbela aquí:
              </label>
              
              <div style={{ position: 'relative' }}>
                <textarea
                  id="user-response-textarea"
                  value={userAnswerText}
                  onChange={(e) => setUserAnswerText(e.target.value)}
                  placeholder="Responde con seguridad como lo harías frente a la ventanilla..."
                  style={{
                    width: '100%',
                    minHeight: '120px',
                    padding: '14px',
                    paddingRight: '56px',
                    borderRadius: '12px',
                    border: '1.5px solid var(--g200)',
                    fontFamily: 'inherit',
                    fontSize: '14px',
                    resize: 'vertical',
                    backgroundColor: '#fff',
                    color: 'var(--g900)',
                    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)',
                    transition: 'border-color 0.2s ease'
                  }}
                  className="user-textarea"
                />

                {speechSupported && (
                  <button
                    type="button"
                    onClick={handleMicToggle}
                    aria-label={isRecording ? "Detener dictado por voz" : "Dictar respuesta por voz"}
                    className={`sim-mic-btn ${isRecording ? 'sim-mic-btn-active' : ''}`}
                    style={{
                      position: 'absolute',
                      right: '12px',
                      bottom: '12px',
                      width: '38px',
                      height: '38px',
                      borderRadius: '50%',
                      border: 'none',
                      backgroundColor: isRecording ? 'var(--rojo)' : 'var(--blue)',
                      color: '#fff',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '16px',
                      boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
                      transition: 'all 0.25s ease'
                    }}
                  >
                    {isRecording ? (
                      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                        <rect x="4" y="4" width="16" height="16" rx="2" />
                      </svg>
                    ) : (
                      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
                        <path d="M19 10v1a7 7 0 0 1-14 0v-1"/>
                        <line x1="12" y1="19" x2="12" y2="22"/>
                      </svg>
                    )}
                  </button>
                )}
              </div>

              {isRecording && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--rojo)', fontWeight: '600', paddingLeft: '4px' }} aria-live="polite">
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--rojo)', display: 'inline-block', transform: 'scale(1.2)' }}></span>
                  Escuchando... Di tu respuesta ahora.
                </div>
              )}

              {recordingError && (
                <div style={{ fontSize: '13px', color: 'var(--rojo)', fontWeight: '600', textAlign: 'left', paddingLeft: '4px' }}>
                  ⚠️ {recordingError}
                </div>
              )}

              <button 
                type="submit" 
                className="sim-btn-primary" 
                style={{ marginTop: '16px' }}
                disabled={!userAnswerText.trim()}
              >
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <span>Analizar mi respuesta</span>
              </button>

              <button 
                type="button" 
                className="sim-btn-secondary" 
                style={{ marginTop: '10px' }}
                onClick={() => {
                  if (isRecording && recognitionRef.current) {
                    recognitionRef.current.stop();
                  }
                  setSubStep('bienvenida');
                }}
              >
                Regresar al inicio del simulador
              </button>
            </div>
          </form>
        ) : null}

        {/* Loader de Análisis del Cónsul */}
        {analyzing && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '48px 20px', gap: '18px' }} aria-live="polite" role="status">
            <div className="sim-dots">
              <div className="sim-dot"></div>
              <div className="sim-dot"></div>
              <div className="sim-dot"></div>
            </div>
            <p style={{ fontSize: '14px', fontWeight: '700', color: 'var(--g500)', maxWidth: '280px', lineHeight: '1.4' }}>
              El oficial consular está analizando tu respuesta...
            </p>
          </div>
        )}

        {/* Feedback del Cónsul y Semáforo */}
        {showFeedback && !analyzing && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', animation: 'fadeIn 0.3s ease' }}>
            
            {/* Tarjeta de Respuesta del Usuario */}
            <div className="sim-user-answer-card">
              <span className="sim-user-answer-badge">✍️ Tu respuesta redactada</span>
              <p 
                className="sim-user-answer-text"
                dangerouslySetInnerHTML={{ __html: analisis.html || '(Sin respuesta escrita)' }}
              />
            </div>

            {/* Telemetría 4-Ejes y Diagnóstico en Vivo */}
            {evalResult && (
              <div className="sim-telemetry-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
                  <h2 style={{ fontSize: '12.5px', fontWeight: '800', color: 'var(--g700)', textTransform: 'uppercase', letterSpacing: '0.05em', margin: 0 }}>
                    🎯 Evaluación Consular en Vivo
                  </h2>
                  <span className={`sim-verdict-pill sim-verdict-${evalResult.veredicto.toLowerCase()}`}>
                    {evalResult.veredicto.replace('_', ' ')} · {evalResult.scoreTotal}/100
                  </span>
                </div>

                <div className="sim-axes-grid">
                  {[
                    { label: 'Claridad', value: evalResult.desglose.claridad },
                    { label: 'Coherencia', value: evalResult.desglose.coherencia },
                    { label: 'Arraigo', value: evalResult.desglose.arraigo },
                    { label: 'Control Riesgo', value: evalResult.desglose.controlRiesgo },
                  ].map((axis) => (
                    <div key={axis.label} className="sim-axis-item">
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11.5px', fontWeight: '700', color: 'var(--g700)', marginBottom: '4px' }}>
                        <span>{axis.label}</span>
                        <span>{axis.value}%</span>
                      </div>
                      <div className="sim-axis-track">
                        <div className="sim-axis-fill" style={{ width: `${axis.value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>

                <p className="sim-stream-text" aria-live="polite">
                  {streamedAnalysis}
                </p>

                {(evalResult.banderasRojas.length > 0 || evalResult.contradicciones.length > 0) && (
                  <div style={{ marginTop: '10px', padding: '10px 12px', borderRadius: '10px', backgroundColor: 'var(--rojo-bg)', border: '1px solid var(--rojo-b)', fontSize: '12.5px', color: 'var(--rojo)', textAlign: 'left' }}>
                    <strong>Alertas 214(b) detectadas:</strong> {[...evalResult.banderasRojas, ...evalResult.contradicciones].join(' · ')}
                  </div>
                )}

                {evalResult.fortalezasDetectadas.length > 0 && (
                  <div style={{ marginTop: '8px', padding: '10px 12px', borderRadius: '10px', backgroundColor: 'var(--verde-bg)', border: '1px solid var(--verde-b)', fontSize: '12.5px', color: 'var(--verde)', textAlign: 'left' }}>
                    <strong>Fortalezas:</strong> {evalResult.fortalezasDetectadas.join(' · ')}
                  </div>
                )}
              </div>
            )}

            {/* Repregunta Dinámica del Cónsul */}
            {evalResult?.repreguntaDinamica && (
              <div className="sim-consul-box" style={{ textAlign: 'left' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <div className="sim-consul-avatar" aria-hidden="true">🇺🇸</div>
                  <div>
                    <div className="sim-consul-title">Repregunta del Oficial Consular</div>
                    <p className="sim-consul-question" style={{ fontSize: '14.5px', marginTop: '4px' }}>
                      "{adaptarGeneroTexto(evalResult.repreguntaDinamica, genero)}"
                    </p>
                  </div>
                </div>

                {!followUpResult ? (
                  <form onSubmit={handleFollowUpSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <label htmlFor="sim-followup-input" className="sr-only">
                      Responde a la repregunta del oficial consular
                    </label>
                    <input
                      id="sim-followup-input"
                      type="text"
                      className="sim-followup-input"
                      value={followUpAnswerText}
                      onChange={(e) => setFollowUpAnswerText(e.target.value)}
                      placeholder="Aclara este punto con una frase breve y directa..."
                    />
                    <button
                      type="submit"
                      className="sim-followup-btn"
                      disabled={analyzingFollowUp || !followUpAnswerText.trim()}
                    >
                      {analyzingFollowUp ? 'Evaluando aclaración...' : 'Responder repregunta del cónsul'}
                    </button>
                  </form>
                ) : (
                  <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '10px', padding: '12px', fontSize: '13px', lineHeight: '1.45', color: '#ffffff' }}>
                    <div style={{ fontWeight: '800', marginBottom: '4px' }}>
                      Reacción a tu aclaración: {followUpResult.veredicto.replace('_', ' ')} ({followUpResult.scoreTotal}/100)
                    </div>
                    <div>{followUpResult.analisisPersonalizado}</div>
                  </div>
                )}
              </div>
            )}

            {/* Acordeón accesible para Análisis Técnico y Contraste Estratégico */}
            <div>
              <button
                type="button"
                className="sim-accordion-btn"
                aria-expanded={isSubstantiationOpen}
                aria-controls="sim-substantiation-panel"
                onClick={() => setIsSubstantiationOpen((prev) => !prev)}
              >
                <span>⚖️ Cómo sustentar tu respuesta ante el cónsul (Análisis y Semáforo)</span>
                <svg
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  style={{
                    flexShrink: 0,
                    transform: isSubstantiationOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s ease'
                  }}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              <div
                id="sim-substantiation-panel"
                hidden={!isSubstantiationOpen}
                style={{ marginTop: '14px', display: isSubstantiationOpen ? 'flex' : 'none', flexDirection: 'column', gap: '16px' }}
              >
                {/* Análisis detallado de la respuesta */}
                <div style={{ backgroundColor: 'var(--g50)', border: '1px solid var(--g200)', borderRadius: '12px', padding: '14px', textAlign: 'left' }}>
                  <h2 style={{ fontSize: '11.5px', fontWeight: '800', color: 'var(--g600)', textTransform: 'uppercase', margin: '0 0 6px' }}>
                    Análisis Técnico de tu Respuesta
                  </h2>
                  <p style={{ fontSize: '13px', lineHeight: '1.45', color: 'var(--g700)', margin: 0 }}>
                    {(() => {
                      const palabras = userAnswerText.trim().split(/\s+/).filter(Boolean);
                      const totalPalabras = palabras.length;
                      
                      if (totalPalabras === 0) {
                        return "No ingresaste una respuesta escrita para ser analizada.";
                      }
                      
                      let analisisTxt = "";
                      
                      if (totalPalabras < 4) {
                        analisisTxt += "Tu respuesta es excesivamente corta. Aunque evita dar explicaciones innecesarias, en la ventanilla real puede interpretarse como una actitud evasiva, cortante o insegura. Intenta estructurar una oración simple completa. ";
                      } else if (totalPalabras > 24) {
                        analisisTxt += "Tu respuesta es demasiado extensa. Alargar tu discurso frente al oficial consular multiplica los riesgos de contradicción y aumenta la probabilidad de mencionar datos innecesarios (palabras trampa) que abran cuestionamientos adicionales. Simplifica tu estructura. ";
                      } else {
                        analisisTxt += "La longitud de tu respuesta es excelente. Es precisa, fácil de entender y no suministra detalles que el oficial no haya solicitado directamente. ";
                      }
                      
                      if (analisis.trampasDetectadas.length > 0) {
                        analisisTxt += `Cuidado: detectamos el término de riesgo "${analisis.trampasDetectadas[0]}". Mencionar a terceros informales, deudas o términos que denoten intención laboral despierta alarmas de arraigo débil en tu país de origen. Revisa la recomendación de abajo.`;
                      } else {
                        analisisTxt += "Felicitaciones: no utilizaste términos trampa obvios en tu redacción. La terminología es limpia y apta para tu postulación.";
                      }
                      
                      return analisisTxt;
                    })()}
                  </p>
                </div>

                {/* Contraste Estratégico (Semáforo Rediseñado) */}
                <div>
                  <h2 className="hdr2" style={{ marginBottom: '10px', textAlign: 'left', fontSize: '12.5px', fontWeight: '800', color: 'var(--g700)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    ⚖️ Contraste Estratégico de Respuestas
                  </h2>
                  
                  <div className="sim-contrast-grid">
                    
                    {/* Rojo */}
                    <div className="sim-contrast-card sim-contrast-card-red">
                      <div>
                        <div className="sim-contrast-header">
                          <div className="sim-contrast-icon sim-contrast-icon-red">✕</div>
                          <span className="sim-contrast-title sim-contrast-title-red">Qué evitar decir</span>
                        </div>
                        <p className="sim-contrast-text sim-contrast-text-red">
                          "{adaptarGeneroTexto(q.rojo, genero)}"
                        </p>
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--rojo)', fontWeight: '700', marginTop: '12px', borderTop: '1px solid var(--rojo-b)', paddingTop: '6px' }}>
                        🚩 Genera dudas de intención turística.
                      </div>
                    </div>

                    {/* Verde */}
                    <div className="sim-contrast-card sim-contrast-card-green">
                      <div>
                        <div className="sim-contrast-header">
                          <div className="sim-contrast-icon sim-contrast-icon-green">✓</div>
                          <span className="sim-contrast-title sim-contrast-title-green">Respuesta Estratégica</span>
                        </div>
                        <p className="sim-contrast-text sim-contrast-text-green">
                          "{adaptarGeneroTexto(q.verde, genero)}"
                        </p>
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--verde)', fontWeight: '700', marginTop: '12px', borderTop: '1px solid var(--verde-b)', paddingTop: '6px' }}>
                        💎 Estructura aprobada por asesores.
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </div>

            {/* Criterios de Autoevaluación */}
            <div className="sim-eval-card">
              <h2 style={{ fontSize: '13.5px', fontWeight: '800', color: 'var(--g700)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px', borderBottom: '1.5px solid var(--g100)', paddingBottom: '8px' }}>
                📋 Autoevaluación: ¿Cómo te fue?
              </h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {q.criterios.map((criterio, idx) => (
                  <label key={idx} className="sim-eval-label">
                    <input 
                      type="checkbox" 
                      checked={checkedCriterios[idx]} 
                      onChange={() => toggleCriterio(idx)}
                      className="sim-eval-checkbox"
                    />
                    <span>{adaptarGeneroTexto(criterio, genero)}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Siguiente Pregunta */}
            <button 
              onClick={handleNextQuestion} 
              className="sim-btn-primary"
              style={{ marginTop: '8px' }}
            >
              <span>{currentIdx < preguntas.length - 1 ? 'Siguiente Pregunta' : 'Finalizar Simulación'}</span>
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>
        )}
      </div>
    );
  }

  if (subStep === 'final') {
    return (
      <div className="rw" style={{ padding: '30px 24px' }}>
        <div className="rcirc cv" style={{ boxShadow: '0 8px 24px rgba(22, 163, 74, 0.25)', border: 'none' }}>🎖️</div>
        <div className="rpill pv">Evaluación Completada</div>
        
        <h1 className="rtitle" style={{ fontSize: '24px', fontWeight: '800', marginTop: '12px', color: 'var(--g900)' }}>
          Tu Reporte de Simulación
        </h1>
        
        {/* Score circular / Neon premium */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '28px 0', gap: '8px' }}>
          <div style={{ fontSize: '13px', fontWeight: '800', color: 'var(--g500)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Índice de Seguridad Consular
          </div>
          <div style={{
            fontSize: '54px',
            fontWeight: '900',
            background: 'linear-gradient(135deg, var(--blue) 0%, var(--purple) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '-0.03em',
            lineHeight: '1'
          }}>
            {finalScore}%
          </div>
          <div
            className="ptrack"
            style={{ height: '8px', borderRadius: '4px', overflow: 'hidden', width: '80%', maxWidth: '280px', marginTop: '8px', backgroundColor: 'var(--g100)' }}
            role="progressbar"
            aria-label="Índice de Seguridad Consular"
            aria-valuenow={finalScore}
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuetext={`${finalScore} por ciento`}
          >
            <div 
              className="pfill" 
              style={{ 
                width: `${finalScore}%`, 
                height: '100%', 
                background: 'linear-gradient(90deg, var(--blue) 0%, var(--purple) 100%)',
                boxShadow: '0 0 10px rgba(124, 58, 237, 0.4)',
                transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
            />
          </div>
          {finalReport && (
            <span className={`sim-verdict-pill sim-verdict-${finalReport.veredictoGeneral.toLowerCase()}`} style={{ marginTop: '8px' }}>
              Veredicto 214(b): {finalReport.veredictoGeneral.replace(/_/g, ' ')}
            </span>
          )}
        </div>

        {/* Reporte Consular 4-Ejes + Fortalezas / Vulnerabilidades */}
        {finalReport && (
          <div className="sim-telemetry-card" style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '13px', fontWeight: '800', color: 'var(--g700)', textTransform: 'uppercase', letterSpacing: '0.05em', margin: '0 0 10px', textAlign: 'left' }}>
              📊 Desglose Promedio Consular
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--g600)', lineHeight: '1.5', textAlign: 'left', margin: '0 0 14px' }}>
              {finalReport.resumenEjecutivo}
            </p>
            <div className="sim-axes-grid">
              {[
                { label: 'Claridad', value: finalReport.desglosePromedio.claridad },
                { label: 'Coherencia', value: finalReport.desglosePromedio.coherencia },
                { label: 'Arraigo', value: finalReport.desglosePromedio.arraigo },
                { label: 'Control Riesgo', value: finalReport.desglosePromedio.controlRiesgo },
              ].map((axis) => (
                <div key={axis.label} className="sim-axis-item">
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11.5px', fontWeight: '700', color: 'var(--g700)', marginBottom: '4px' }}>
                    <span>{axis.label}</span>
                    <span>{axis.value}%</span>
                  </div>
                  <div className="sim-axis-track">
                    <div className="sim-axis-fill" style={{ width: `${axis.value}%` }} />
                  </div>
                </div>
              ))}
            </div>

            {finalReport.fortalezas.length > 0 && (
              <div style={{ marginTop: '12px', textAlign: 'left' }}>
                <h3 style={{ fontSize: '12px', fontWeight: '800', color: 'var(--verde)', margin: '0 0 4px' }}>✓ Fortalezas detectadas</h3>
                <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '12.5px', color: 'var(--g700)', lineHeight: '1.45' }}>
                  {finalReport.fortalezas.map((f, i) => <li key={i}>{f}</li>)}
                </ul>
              </div>
            )}

            {finalReport.vulnerabilidades214b.length > 0 && (
              <div style={{ marginTop: '12px', textAlign: 'left' }}>
                <h3 style={{ fontSize: '12px', fontWeight: '800', color: 'var(--rojo)', margin: '0 0 4px' }}>⚠ Vulnerabilidades 214(b)</h3>
                <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '12.5px', color: 'var(--g700)', lineHeight: '1.45' }}>
                  {finalReport.vulnerabilidades214b.map((v, i) => <li key={i}>{v}</li>)}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Diagnóstico persuasivo */}
        {isPremiumRecomendado ? (
          <div style={{
            backgroundColor: 'var(--naranja-bg)',
            border: '1.5px solid var(--naranja-b)',
            borderRadius: '16px',
            padding: '18px',
            marginBottom: '28px',
            color: 'var(--g900)',
            textAlign: 'left'
          }}>
            <h2 style={{ color: 'var(--naranja)', fontWeight: '800', fontSize: '14.5px', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>⚠️</span> Alertas críticas sin mitigar
            </h2>
            <p style={{ fontSize: '13.5px', lineHeight: '1.5', color: 'var(--g700)', margin: 0 }}>
              Has practicado con el simulador, pero el cónsul real profundizará en tus debilidades. Si tu comunicación no verbal y coherencia con el Formulario DS-160 fallan, la visa puede ser negada.
            </p>
          </div>
        ) : (
          <div style={{
            backgroundColor: 'var(--verde-bg)',
            border: '1.5px solid var(--verde-b)',
            borderRadius: '16px',
            padding: '18px',
            marginBottom: '28px',
            color: 'var(--g900)',
            textAlign: 'left'
          }}>
            <h2 style={{ color: 'var(--verde)', fontWeight: '800', fontSize: '14.5px', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>👍</span> Perfil con fuerte probabilidad
            </h2>
            <p style={{ fontSize: '13.5px', lineHeight: '1.5', color: 'var(--g700)', margin: 0 }}>
              ¡Tu perfil es fuerte! Sin embargo, un error menor o titubeo en la ventanilla puede arruinar tu expediente. No dejes tu proceso al azar.
            </p>
          </div>
        )}

        {/* CTAs Finales */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '16px' }}>
          
          {/* CTA Plan Premium Videollamada */}
          {onOpenPlanModal && (
            <button
              type="button"
              className="sim-btn-primary"
              onClick={() => onOpenPlanModal('PLAN_PREMIUM')}
              style={{
                width: '100%',
                padding: '16px',
                borderRadius: '12px',
                fontSize: '14.5px',
                fontWeight: '800',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                background: 'linear-gradient(135deg, var(--purple) 0%, var(--blue) 100%)'
              }}
            >
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                <polygon points="23 7 16 12 23 17 23 7" />
                <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
              </svg>
              <span>Agendar Videollamada de Preparación (Plan Premium)</span>
            </button>
          )}
          
          {/* Botón de Diagnóstico de Viabilidad */}
          <button 
            className="sim-btn-primary" 
            onClick={() => {
              window.location.hash = '';
              if (onBack) onBack();
            }}
            style={{ 
              width: '100%', 
              padding: '16px', 
              borderRadius: '12px', 
              fontSize: '14.5px', 
              fontWeight: '800', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '10px' 
            }}
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
            <span>Realizar Diagnóstico de Viabilidad (Gratuito)</span>
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>

          {/* Botón de Descargar Reporte PDF */}
          <button 
            className="sim-btn-primary" 
            onClick={handleDownloadPdf}
            disabled={isGeneratingPdf}
            style={{ 
              width: '100%', 
              padding: '16px', 
              borderRadius: '12px', 
              fontSize: '14.5px', 
              fontWeight: '800', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '10px',
              background: 'linear-gradient(135deg, var(--blue) 0%, var(--purple) 100%)',
              opacity: isGeneratingPdf ? 0.75 : 1
            }}
          >
            {isGeneratingPdf ? (
              <span>Generando PDF...</span>
            ) : (
              <>
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>Descargar Reporte PDF de Simulación</span>
              </>
            )}
          </button>

          <button className="sim-btn-secondary" style={{ marginTop: '10px' }} onClick={startSimulation}>
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" style={{ marginRight: '6px' }}>
              <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
            </svg>
            <span>Repetir simulación interactiva</span>
          </button>

          <button className="sim-btn-secondary" onClick={onBack}>
            Volver a la página anterior
          </button>
        </div>
      </div>
    );
  }

  return null;
}
