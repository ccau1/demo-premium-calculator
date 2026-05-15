import React, { useState } from 'react';
import { useAppContext } from '@demo/fe-shared';
import { Button, Text, Card } from '@demo/fe-shared-ui';
import { Formate, simpleMockData } from '@demo/formate';
import type { FormateConfig } from '@demo/formate';
import { Header } from './components';
import './App.css';

const ES_LOCALES: Record<string, string> = {
  step_1_title: 'Información Personal',
  step_2_title: 'Perfil de Salud',
  step_3_title: 'Estilo de Vida y Cobertura',
  fullName_label: 'Nombre Completo',
  fullName_description: 'Tu nombre legal completo según aparece en tu identificación',
  fullName_placeholder: 'Ingresa tu nombre completo',
  age_label: 'Edad',
  age_description: 'Tu edad actual en años',
  age_placeholder: 'p. ej. 35',
  gender_label: 'Género',
  gender_description: 'Género registrado para fines de suscripción',
  gender_placeholder: 'Selecciona género',
  gender_option_male: 'Masculino',
  gender_option_female: 'Femenino',
  gender_option_non_binary: 'No binario',
  height_label: 'Altura (cm)',
  height_description: 'Tu altura en centímetros',
  height_placeholder: 'p. ej. 175',
  weight_label: 'Peso (kg)',
  weight_description: 'Tu peso en kilogramos',
  weight_placeholder: 'p. ej. 70',
  smokingStatus_label: 'Estado de Fumador',
  smokingStatus_description: 'Tu estado actual de fumador afecta las tasas de prima',
  smokingStatus_placeholder: 'Selecciona estado de fumador',
  smokingStatus_option_never: 'Nunca fumó',
  smokingStatus_option_former: 'Ex fumador',
  smokingStatus_option_current: 'Fumador actual',
  yearsSmoked_label: 'Años Fumando',
  yearsSmoked_description: '¿Cuántos años has fumado?',
  yearsSmoked_placeholder: 'p. ej. 10',
  preExistingConditions_label: 'Condiciones Preexistentes',
  preExistingConditions_description: 'Cualquier condición médica conocida que pueda afectar la suscripción',
  preExistingConditions_placeholder: 'Selecciona condición',
  preExistingConditions_option_none: 'Ninguna',
  preExistingConditions_option_diabetes: 'Diabetes',
  preExistingConditions_option_hypertension: 'Hipertensión',
  preExistingConditions_option_heart_disease: 'Enfermedad cardíaca',
  preExistingConditions_option_asthma: 'Asma',
  preExistingConditions_option_cancer_history: 'Antecedentes de cáncer',
  preExistingConditions_option_other: 'Otra',
  occupation_label: 'Ocupación',
  occupation_description: 'Tu categoría de ocupación actual',
  occupation_placeholder: 'Selecciona ocupación',
  occupation_option_office_professional: 'Oficina / Profesional',
  occupation_option_manual_labour: 'Trabajo manual',
  occupation_option_driver: 'Conductor',
  occupation_option_healthcare: 'Trabajador de salud',
  occupation_option_construction: 'Construcción',
  occupation_option_student: 'Estudiante',
  occupation_option_retired: 'Jubilado',
  occupation_option_other: 'Otra',
  alcoholConsumption_label: 'Consumo de Alcohol',
  alcoholConsumption_description: 'Consumo promedio de alcohol por semana',
  alcoholConsumption_placeholder: 'Selecciona nivel de consumo',
  alcoholConsumption_option_none: 'Ninguno',
  alcoholConsumption_option_occasional: 'Ocasional (1-2 / semana)',
  alcoholConsumption_option_moderate: 'Moderado (3-7 / semana)',
  alcoholConsumption_option_heavy: 'Elevado (8+ / semana)',
  exerciseFrequency_label: 'Frecuencia de Ejercicio',
  exerciseFrequency_description: '¿Con qué frecuencia haces ejercicio por semana?',
  exerciseFrequency_placeholder: 'Selecciona frecuencia',
  exerciseFrequency_option_never: 'Nunca',
  exerciseFrequency_option_rarely: 'Rara vez (1 / semana)',
  exerciseFrequency_option_sometimes: 'A veces (2-3 / semana)',
  exerciseFrequency_option_regularly: 'Regularmente (4+ / semana)',
  coverageAmount_label: 'Monto de Cobertura',
  coverageAmount_description: 'Monto deseado de cobertura de seguro en tu moneda local',
  coverageAmount_placeholder: 'p. ej. 500000',
  __pos_of_step__: 'Paso {current} de {total}',
  Previous: 'Anterior',
  Next: 'Siguiente',
  Submit: 'Enviar',
};

const App: React.FC = () => {
  const [mode, setMode] = useState<'wizard' | 'inline'>('wizard');
  const [lang, setLang] = useState<'en' | 'es'>('en');

  const locales = lang === 'es' ? { ...simpleMockData.locales, ...ES_LOCALES } : simpleMockData.locales;

  const config: FormateConfig = {
    ...simpleMockData,
    locales,
    form: {
      ...simpleMockData.form,
      step_type: mode,
    },
  };

  const handleLogin = () => {
    setUser({ id: '1', name: 'Demo User' });
  };

  return (
    <div className="app">
      <Header />
      <main className="app__content">
        <Card style={{ marginTop: 24 }}>
          <div style={{ marginBottom: 16 }}>
            <Text variant="heading">Formate Demo</Text>
            <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
              <button
                onClick={() => setMode('wizard')}
                style={{
                  padding: '6px 12px',
                  borderRadius: 4,
                  border: '1px solid #ccc',
                  background: mode === 'wizard' ? '#007bff' : '#fff',
                  color: mode === 'wizard' ? '#fff' : '#333',
                  cursor: 'pointer',
                }}
              >
                Wizard
              </button>
              <button
                onClick={() => setMode('inline')}
                style={{
                  padding: '6px 12px',
                  borderRadius: 4,
                  border: '1px solid #ccc',
                  background: mode === 'inline' ? '#007bff' : '#fff',
                  color: mode === 'inline' ? '#fff' : '#333',
                  cursor: 'pointer',
                }}
              >
                Inline
              </button>
              <button
                onClick={() => setLang((l) => (l === 'en' ? 'es' : 'en'))}
                style={{
                  padding: '6px 12px',
                  borderRadius: 4,
                  border: '1px solid #ccc',
                  background: '#f8f9fa',
                  color: '#333',
                  cursor: 'pointer',
                }}
              >
                {lang === 'en' ? '🇪🇸 Español' : '🇺🇸 English'}
              </button>
            </div>
          </div>

          <Formate config={config} onSubmit={(values) => console.log('Formate onSubmit:', values)} />
        </Card>
      </main>
    </div>
  );
};

export default App;
