import { useState, useEffect, useRef } from 'react';
import { obtenerPreguntasPersonalizadas, POOL_PREGUNTAS } from '../data/simulatorQuestions';
import { PLANES } from '../data/db';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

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
  
  // Checkboxes de autoevaluación para la pregunta actual
  const [checkedCriterios, setCheckedCriterios] = useState([false, false, false]);

  // Historial de respuestas para persistencia
  const [simulationHistory, setSimulationHistory] = useState([]);
  const [finalScore, setFinalScore] = useState(0);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  // Referencia para la API de reconocimiento de voz
  const recognitionRef = useRef(null);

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
    let respuestasDiagnostico = [];
    if (sol && sol.respuestas) {
      respuestasDiagnostico = sol.respuestas;
    }
    
    const fd = {};
    respuestasDiagnostico.forEach((r) => {
      fd[r.preguntaId] = r.respuesta;
    });
    const seleccionadas = obtenerPreguntasPersonalizadas(fd);
    setPreguntas(seleccionadas);
  }, [sol]);

  // Inicializar Web Speech API para dictado por voz
  useEffect(() => {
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
  }, []);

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
    const delPool = POOL_PREGUNTAS.filter(
      (p) => !preguntas.some((s) => s.id === p.id)
    );
    if (delPool.length > 0) {
      const nuevaPregunta = delPool[Math.floor(Math.random() * delPool.length)];
      setPreguntas((prev) => {
        const next = [...prev];
        next[currentIdx] = nuevaPregunta;
        return next;
      });
      setUserAnswerText('');
      setRecordingError('');
      setIsRecording(false);
    }
  };

  const startSimulation = () => {
    setSubStep('pregunta');
    setCurrentIdx(0);
    setUserAnswerText('');
    setShowFeedback(false);
    setCheckedCriterios([false, false, false]);
    setSimulationHistory([]);
    setFinalScore(0);
  };

  const handleAnswerSubmit = (e) => {
    e.preventDefault();
    if (isRecording) {
      recognitionRef.current.stop();
    }

    const q = preguntas[currentIdx];
    const analisis = resaltarPalabrasTrampa(userAnswerText);
    const precalificado = evaluarCriteriosAutomaticamente(q, userAnswerText, analisis.trampasDetectadas);
    setCheckedCriterios(precalificado);

    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setShowFeedback(true);
    }, 1600);
  };

  const handleNextQuestion = () => {
    const q = preguntas[currentIdx];
    const updatedHistory = [
      ...simulationHistory,
      {
        preguntaId: q.preguntaId,
        preguntaText: q.pregunta,
        respuestaUsuario: userAnswerText || '(Sin respuesta escrita)',
        criteriosCumplidos: checkedCriterios.filter(Boolean).length,
        criteriosTotales: q.criterios.length
      }
    ];
    setSimulationHistory(updatedHistory);

    if (currentIdx < preguntas.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setUserAnswerText('');
      setShowFeedback(false);
      setCheckedCriterios([false, false, false]);
    } else {
      setSubStep('final');
      
      const totalCumplidos = updatedHistory.reduce((sum, item) => sum + item.criteriosCumplidos, 0);
      const totalCriterios = updatedHistory.reduce((sum, item) => sum + item.criteriosTotales, 0);
      const puntaje = totalCriterios > 0 ? Math.round((totalCumplidos / totalCriterios) * 100) : 100;

      setFinalScore(puntaje);

      if (onSaveSimulationResults) {
        onSaveSimulationResults({
          preguntasRealizadas: updatedHistory,
          puntajeSeguridad: puntaje,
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

        <span className="sim-badge">Simulador Exclusivo</span>
        
        <h1 className="rtitle" style={{ fontSize: '24px', fontWeight: '800', marginBottom: '12px', color: 'var(--g900)' }}>
          Simulador de Entrevista Consular
        </h1>
        <p className="rdesc" style={{ color: 'var(--g500)', fontSize: '14px', lineHeight: '1.5', margin: '0 auto 24px', maxWidth: '440px' }}>
          El cónsul no solo evalúa tus papeles; evalúa tu coherencia, seguridad y tono de voz. Hemos preparado <strong>3 preguntas incómodas personalizadas</strong> según las alertas detectadas en tu perfil.
        </p>

        <div className="sim-features-box">
          <h3 className="sim-features-title">¿Cómo funciona el simulador?</h3>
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
            Simulador Activo
          </span>
        </div>

        <div className="ptrack" style={{ height: '6px', borderRadius: '3px', overflow: 'hidden', marginBottom: '24px', backgroundColor: 'var(--g100)' }} role="progressbar" aria-valuenow={currentIdx + 1} aria-valuemin="1" aria-valuemax={preguntas.length}>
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

        <h1 className="rtitle" style={{ display: 'none' }}>Simulador de Entrevista - Pregunta {currentIdx + 1}</h1>

        {/* Cabina del Cónsul */}
        <div className="sim-consul-box" style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <div className="sim-consul-avatar">🇺🇸</div>
            <div style={{ textAlign: 'left' }}>
              <div className="sim-consul-title">Oficial Consular</div>
              <p className="sim-consul-question">"{q.pregunta}"</p>
            </div>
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
                    outline: 'none',
                    resize: 'vertical',
                    backgroundColor: '#fff',
                    color: 'var(--g900)',
                    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)',
                    transition: 'border-color 0.2s ease'
                  }}
                  className="user-textarea"
                />

                {recognitionRef.current && (
                  <button
                    type="button"
                    onClick={handleMicToggle}
                    aria-label={isRecording ? "Detener dictado por voz" : "Dictar respuesta por voz"}
                    className={isRecording ? 'sim-mic-btn-active' : ''}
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
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '48px 20px', gap: '18px' }} aria-live="assertive" role="status">
            <div className="sim-dots">
              <div className="sim-dot"></div>
              <div className="sim-dot"></div>
              <div className="sim-dot"></div>
            </div>
            <p style={{ fontSize: '14px', fontWeight: '700', color: 'var(--g500)', maxWidth: '280px', lineHeight: '1.4' }}>
              Cónsul digitando en el sistema y evaluando coherencia...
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
              
              {/* Análisis detallado de la respuesta en la sección de notas */}
              <div style={{ marginTop: '14px', borderTop: '1px solid var(--g200)', paddingTop: '10px' }}>
                <span style={{ fontSize: '11px', fontWeight: '800', color: 'var(--g500)', textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>
                  Análisis Técnico de tu Respuesta
                </span>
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
                      "{q.rojo}"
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
                      "{q.verde}"
                    </p>
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--verde)', fontWeight: '700', marginTop: '12px', borderTop: '1px solid var(--verde-b)', paddingTop: '6px' }}>
                    💎 Estructura aprobada por asesores.
                  </div>
                </div>

              </div>
            </div>

            {/* Criterios de Autoevaluación */}
            <div className="sim-eval-card">
              <h3 style={{ fontSize: '13.5px', fontWeight: '800', color: 'var(--g700)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px', borderBottom: '1.5px solid var(--g100)', paddingBottom: '8px' }}>
                📋 Autoevaluación: ¿Cómo te fue?
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {q.criterios.map((criterio, idx) => (
                  <label key={idx} className="sim-eval-label">
                    <input 
                      type="checkbox" 
                      checked={checkedCriterios[idx]} 
                      onChange={() => toggleCriterio(idx)}
                      className="sim-eval-checkbox"
                    />
                    <span>{criterio}</span>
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
          <div className="ptrack" style={{ height: '8px', borderRadius: '4px', overflow: 'hidden', width: '80%', maxWidth: '280px', marginTop: '8px', backgroundColor: 'var(--g100)' }} role="progressbar" aria-valuenow={finalScore} aria-valuemin="0" aria-valuemax="100">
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
        </div>

        {/* Diagnóstico persuasivo */}
        {isPremiumRecomendado ? (
          <div style={{
            backgroundColor: 'var(--naranja-bg)',
            border: '1.5px solid var(--naranja-b)',
            borderColor: 'var(--naranja-b)',
            borderRadius: '16px',
            padding: '18px',
            marginBottom: '28px',
            color: 'var(--g900)',
            textAlign: 'left'
          }}>
            <h3 style={{ color: 'var(--naranja)', fontWeight: '800', fontSize: '14.5px', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>⚠️</span> Alertas críticas sin mitigar
            </h3>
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
            <h3 style={{ color: 'var(--verde)', fontWeight: '800', fontSize: '14.5px', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>👍</span> Perfil con fuerte probabilidad
            </h3>
            <p style={{ fontSize: '13.5px', lineHeight: '1.5', color: 'var(--g700)', margin: 0 }}>
              ¡Tu perfil es fuerte! Sin embargo, un error menor o titubeo en la ventanilla puede arruinar tu expediente. No dejes tu proceso al azar.
            </p>
          </div>
        )}

        {/* CTAs Finales */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '16px' }}>
          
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
