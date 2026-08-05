import { useState, useEffect } from 'react';
import SimulatorScreen from './SimulatorScreen';
import PlanModal from './PlanModal';
import { PLANES } from '../data/db';
import { guardarEnFirebase } from '../services/firebase';

export default function SimulatorPageWrapper() {
  const [activePlanKey, setActivePlanKey] = useState(null);
  const [sol, setSol] = useState(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('visazo_solicitud');
      if (stored) {
        setSol(JSON.parse(stored));
      }
    } catch (err) {
      console.error("Error reading visazo_solicitud:", err);
    }
  }, []);

  const handleSaveResults = (resultados) => {
    if (sol) {
      const updatedSol = {
        ...sol,
        simulador: resultados
      };
      setSol(updatedSol);
      localStorage.setItem('visazo_solicitud', JSON.stringify(updatedSol));
    }
  };

  const handlePaymentConfirm = async (planKey) => {
    const plan = PLANES[planKey];
    if (!plan) return;

    const dataToSave = {
      ...sol,
      planSeleccionado: planKey,
      planTitulo: plan.titulo,
      planPrecio: plan.precio,
      metadata: {
        userAgent: navigator.userAgent,
        timestamp: new Date().toISOString(),
        version: '2.4'
      }
    };

    guardarEnFirebase(dataToSave);
    window.open(plan.link, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <div id="app">
        <div id="card">
          <SimulatorScreen
            sol={sol}
            onOpenPlanModal={setActivePlanKey}
            onSaveSimulationResults={handleSaveResults}
          />
        </div>
      </div>

      <PlanModal
        isOpen={activePlanKey !== null}
        planKey={activePlanKey}
        onClose={() => setActivePlanKey(null)}
        onConfirm={handlePaymentConfirm}
      />
    </>
  );
}
