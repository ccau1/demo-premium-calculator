import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, View } from 'react-native';
import { AppProvider, useAppContext } from '@demo/fe-shared';
import { ThemeProvider, useTheme, themes, Button, Text, Card } from '@demo/fe-shared-ui';
import { Formate, simpleMockData } from '@demo/formate';
import type { FormateConfig } from '@demo/formate';

const EN_LOCALES: Record<string, string> = simpleMockData.locales || {};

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
};

const InnerApp: React.FC = () => {
  const { user, setUser } = useAppContext();
  const { theme } = useTheme();
  const token = themes[theme as keyof typeof themes] ?? themes.light;
  const [mode, setMode] = useState<'wizard' | 'inline'>('wizard');
  const [lang, setLang] = useState<'en' | 'es'>('en');

  const locales = lang === 'es' ? { ...EN_LOCALES, ...ES_LOCALES } : EN_LOCALES;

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
    <SafeAreaView style={[styles.container, { backgroundColor: token.bgPage }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Card style={{ marginTop: 24 }}>
          <Text variant="heading">Formate Demo</Text>

          <Text style={{ marginTop: 12, marginBottom: 8 }}>Mode:</Text>
          <Button
            title={mode === 'wizard' ? 'Wizard (active)' : 'Wizard'}
            variant={mode === 'wizard' ? 'primary' : 'secondary'}
            onPress={() => setMode('wizard')}
          />
          <View style={{ height: 8 }} />
          <Button
            title={mode === 'inline' ? 'Inline (active)' : 'Inline'}
            variant={mode === 'inline' ? 'primary' : 'secondary'}
            onPress={() => setMode('inline')}
          />

          <Text style={{ marginTop: 16, marginBottom: 8 }}>Language:</Text>
          <Button
            title={lang === 'en' ? '🇺🇸 English (active)' : '🇺🇸 English'}
            variant={lang === 'en' ? 'primary' : 'secondary'}
            onPress={() => setLang('en')}
          />
          <View style={{ height: 8 }} />
          <Button
            title={lang === 'es' ? '🇪🇸 Español (active)' : '🇪🇸 Español'}
            variant={lang === 'es' ? 'primary' : 'secondary'}
            onPress={() => setLang('es')}
          />

          <View style={{ marginTop: 24 }}>
            <Formate config={config} />
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
};

const App: React.FC = () => (
  <AppProvider>
    <ThemeProvider>
      <InnerApp />
    </ThemeProvider>
  </AppProvider>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
});

export default App;
