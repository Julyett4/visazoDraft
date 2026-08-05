import { useState } from 'react';
import PricingPage from './PricingPage';
import PlanModal from './PlanModal';
import { PLANES } from '../data/db';
import { guardarEnFirebase } from '../services/firebase';

const BASE_URL = import.meta.env.BASE_URL || '/';

export default function PricingPageWrapper() {
  const [activePlanKey, setActivePlanKey] = useState(null);

  const handleBack = () => {
    if (document.referrer && document.referrer.includes(window.location.host)) {
      window.history.back();
    } else {
      window.location.href = BASE_URL;
    }
  };

  const handleStartDiagnostic = (category) => {
    let url = `${BASE_URL}?start=true`;
    if (category) {
      url += `&tramite=${category}`;
    }
    window.location.href = url;
  };

  const handlePaymentConfirm = async (planKey) => {
    const plan = PLANES[planKey];
    if (!plan) return;

    const dataToSave = {
      solicitudId: 'VZP-DIRECT-' + Date.now().toString(36).toUpperCase(),
      fechaCreacion: new Date().toISOString(),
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
      <PricingPage 
        onBack={handleBack} 
        onSelectPlan={setActivePlanKey} 
        onStartDiagnostic={handleStartDiagnostic}
      />
      <PlanModal
        isOpen={activePlanKey !== null}
        planKey={activePlanKey}
        onClose={() => setActivePlanKey(null)}
        onConfirm={handlePaymentConfirm}
      />
    </>
  );
}
