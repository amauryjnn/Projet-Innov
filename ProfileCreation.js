import React, { useMemo, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Switch,
  Image,
} from 'react-native';
import Slider from '@react-native-community/slider'; // ← manquant !

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const ANIM_DURATION = 320;

const GLASS_VIOLET = 'rgba(177, 0, 255, 0.22)';
const GLASS_VIOLET_SOFT = 'rgba(177, 0, 255, 0.16)';
const GLASS_VIOLET_BORDER = 'rgba(220, 150, 255, 0.45)';

const SPORT_LEVELS = ['débutant', 'intermédiaire', 'avancé'];
const COACH_LEVELS = ['sympa', 'intermédiaire', 'exigeant'];
const SEX_OPTIONS = ['Masculin', 'Féminin'];
const HORAIRES_OPTIONS = ['matin', 'midi', 'soir'];
const ENV_OPTIONS = ['indoor', 'outdoor', 'mixte'];
const OBJECTIF_OPTIONS = [
  'Reprendre doucement',
  'Perte de poids',
  'Amélioration cardio',
  'Renforcement musculaire',
  'Préparer une compétition',
  'Routine bien-être',
  'Tester un peu tout pour voir ce qui me plait',
];

const STEPS = [
  { key: 'welcome', title: 'Bienvenue', subtitle: 'On prépare ton expérience' },
  { key: 'identite', title: 'Identité', subtitle: 'Ton profil de base' },
  { key: 'quotidien', title: 'Quotidien', subtitle: 'Contexte de vie' },
  { key: 'objectifs', title: 'Objectifs', subtitle: 'Niveau et ambition' },
  { key: 'entrainement', title: 'Entraînement', subtitle: 'Préférences pratiques' },
  { key: 'apps', title: "Connectivité de l'application", subtitle: 'Matériel & applis fitness' },
];

export const INITIAL_PROFILE = {
  sexe: 'Masculin',
  prenom: '',
  age: '',
  taille: '',
  poids: '',
  joursTeletravail: '',
  distanceTravailKm: '',
  transportPrincipal: '',
  contraintesMedicales: '',
  niveauSportif: 'débutant',
  exigenceCoach: 'intermédiaire',
  objectifPrincipal: 'Reprendre doucement',
  seancesParSemaine: 3,
  dureeSeanceMin: 45,
  horaireEntrainement: 'soir',
  accesMateriel: '',
  preferenceEnvironnement: 'mixte',
  integrationCalendrier: false,
};

export function OnboardingScreen({ profile, setProfile, onContinue }) {
  const [step, setStep] = useState(0);
  const maxStep = STEPS.length - 1;

  // ── animation ──
  const slideAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const scrollRef = useRef(null);

  const animateTo = (nextStep) => {
    const direction = nextStep > step ? 1 : -1;

    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: -direction * SCREEN_WIDTH * 0.25,
        duration: ANIM_DURATION / 2,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: ANIM_DURATION / 2,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setStep(nextStep);
      scrollRef.current?.scrollTo({ y: 0, animated: false });

      slideAnim.setValue(direction * SCREEN_WIDTH * 0.25);
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: ANIM_DURATION / 2,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: ANIM_DURATION / 2,
          useNativeDriver: true,
        }),
      ]).start();
    });
  };

  const update = (key, value) => setProfile((prev) => ({ ...prev, [key]: value }));

  const sexeIndex = Math.max(0, SEX_OPTIONS.indexOf(profile.sexe || 'Masculin'));
  const niveauIndex = Math.max(0, SPORT_LEVELS.indexOf(profile.niveauSportif || 'débutant'));
  const coachIndex = Math.max(0, COACH_LEVELS.indexOf(profile.exigenceCoach || 'intermédiaire'));
  const envIndex = Math.max(0, ENV_OPTIONS.indexOf(profile.preferenceEnvironnement || 'mixte'));

  const canGoNext = useMemo(() => {
    if (step === 0) return !!profile.prenom?.trim() && !!profile.sexe?.trim();
    if (step === 1) return !!String(profile.age || '').trim();
    return true;
  }, [step, profile.prenom, profile.sexe, profile.age]);

  const goNext = () => {
    if (step < maxStep) animateTo(step + 1);
    else onContinue?.();
  };

  const goBack = () => {
    if (step > 0) animateTo(step - 1);
  };

  /* ── étapes ── */

  const renderWelcome = () => (
    <>
      <View style={styles.welcomeCard}>
        <View style={styles.logoBadge}>
          <Image
            source={require('./assets/icon.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.welcomeAppName}>RISE</Text>
        <Text style={styles.welcomeTagline}>L'app qui va te faire bouger.</Text>
        <Text style={styles.welcomeTagline}>Un coach, tes potes, ton matos, des classements et des récompenses à gogo, toute la motivation pour faire du sport.</Text>
      </View>

      <Text style={styles.inputLabel}>Ton prénom</Text>
      <TextInput
        style={styles.input}
        value={profile.prenom}
        onChangeText={(v) => update('prenom', v)}
        placeholderTextColor="rgba(255,255,255,0.5)"
      />

      <Text style={styles.inputLabel}>Sexe</Text>
      <View style={styles.genderRow}>
        {SEX_OPTIONS.map((sex) => {
          const selected = profile.sexe === sex;
          return (
            <TouchableOpacity
              key={sex}
              style={[styles.genderBox, selected && styles.genderBoxSelected]}
              onPress={() => update('sexe', sex)}
            >
              <Text
                style={[styles.genderBoxText, selected && styles.genderBoxTextSelected]}
              >
                {selected ? '✓ ' : ''}{sex}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </>
  );

  const renderIdentite = () => {
    const isHomme = profile.sexe === 'Masculin';
    const compliment = isHomme ? 'un futur champion' : 'une future championne';
    const rejoint = isHomme ? 'nous rejoint' : 'nous rejoint';

    return (
      <>
        <View style={styles.personalizedMessageCard}>
          <Text style={styles.personalizedMessageText}>
            Salut <Text style={{ color: '#B100FF' }}>{profile.prenom}</Text>, heureux d'apprendre qu'{compliment} {rejoint} !
            {"\n\n"}Pour cerner tes attentes et ton profil, on va avoir besoin de quelques infos sur toi.
          </Text>
        </View>

        <Text style={styles.inputLabel}>Âge</Text>
        <TextInput
          style={styles.input}
          keyboardType="number-pad"
          value={profile.age}
          onChangeText={(v) => update('age', v)}
        />

        <Text style={styles.inputLabel}>Taille (cm)</Text>
        <TextInput
          style={styles.input}
          keyboardType="number-pad"
          value={profile.taille}
          onChangeText={(v) => update('taille', v)}
        />

        <Text style={styles.inputLabel}>Poids (kg)</Text>
        <TextInput
          style={styles.input}
          keyboardType="decimal-pad"
          value={profile.poids}
          onChangeText={(v) => update('poids', v)}
        />
      </>
    );
  };

  const renderQuotidien = () => (
    <>
      <Text style={styles.inputLabel}>Nombre jours de télétravail / semaine</Text>
      <TextInput
        style={styles.input}
        keyboardType="number-pad"
        value={profile.joursTeletravail}
        onChangeText={(v) => update('joursTeletravail', v)}
      />

      <Text style={styles.inputLabel}>Distance domicile‑travail (km)</Text>
      <TextInput
        style={styles.input}
        keyboardType="decimal-pad"
        value={profile.distanceTravailKm}
        onChangeText={(v) => update('distanceTravailKm', v)}
      />

      <Text style={styles.inputLabel}>Transport principal</Text>
      <TextInput
        style={styles.input}
        value={profile.transportPrincipal}
        onChangeText={(v) => update('transportPrincipal', v)}
      />

      <Text style={styles.inputLabel}>Contraintes médicales (optionnel)</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: Asthme, genou fragile…"
        placeholderTextColor="rgba(255,255,255,0.5)"
        value={profile.contraintesMedicales}
        onChangeText={(v) => update('contraintesMedicales', v)}
      />
    </>
  );

  const renderObjectifs = () => (
    <>
      <View style={styles.formSectionCard}>
        <Text style={styles.inputLabel}>Objectif principal</Text>
        <View style={styles.objectifList}>
          {OBJECTIF_OPTIONS.map((objectif) => {
            const selected = profile.objectifPrincipal === objectif;
            return (
              <TouchableOpacity
                key={objectif}
                style={[styles.objectifOption, selected && styles.objectifOptionSelected]}
                onPress={() => update('objectifPrincipal', objectif)}
              >
                <Text
                  style={[styles.objectifOptionText, selected && styles.objectifOptionTextSelected]}
                >
                  {objectif}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <View style={styles.formSectionCard}>
        <Text style={styles.inputLabel}>Niveau sportif actuel</Text>
        <Slider
          style={styles.sliderControl}
          minimumValue={0}
          maximumValue={2}
          step={1}
          value={niveauIndex}
          onValueChange={(v) => update('niveauSportif', SPORT_LEVELS[v])}
          minimumTrackTintColor="#B100FF"
          maximumTrackTintColor="rgba(255,255,255,0.25)"
          thumbTintColor="#FFFFFF"
        />
        <View style={styles.sliderStepsRow}>
          <Text style={styles.sliderStepText}>Débutant</Text>
          <Text style={styles.sliderStepText}>Intermédiaire</Text>
          <Text style={styles.sliderStepText}>Avancé</Text>
        </View>
      </View>

      <View style={styles.formSectionCard}>
        <Text style={styles.inputLabel}>Exigence du coach IA</Text>
        <Slider
          style={styles.sliderControl}
          minimumValue={0}
          maximumValue={2}
          step={1}
          value={coachIndex}
          onValueChange={(v) => update('exigenceCoach', COACH_LEVELS[v])}
          minimumTrackTintColor="#B100FF"
          maximumTrackTintColor="rgba(255,255,255,0.25)"
          thumbTintColor="#FFFFFF"
        />
        <View style={styles.sliderStepsRow}>
          <Text style={styles.sliderStepText}>Sympa</Text>
          <Text style={styles.sliderStepText}>Intermédiaire</Text>
          <Text style={styles.sliderStepText}>Exigeant</Text>
        </View>
      </View>
    </>
  );

  const renderEntrainement = () => (
    <>
      <View style={styles.formSectionCard}>
        <Text style={styles.inputLabel}>Nombre de séances / semaine</Text>
        <Slider
          style={styles.sliderControl}
          minimumValue={1}
          maximumValue={14}
          step={1}
          value={Number(profile.seancesParSemaine || 3)}
          onValueChange={(v) => update('seancesParSemaine', v)}
          minimumTrackTintColor="#B100FF"
          maximumTrackTintColor="rgba(255,255,255,0.25)"
          thumbTintColor="#FFFFFF"
        />
        <Text style={styles.infoText}>{profile.seancesParSemaine || 3} séance(s)</Text>
      </View>

      <View style={styles.formSectionCard}>
        <Text style={styles.inputLabel}>Durée moyenne par séance</Text>
        <Slider
          style={styles.sliderControl}
          minimumValue={15}
          maximumValue={180}
          step={5}
          value={Number(profile.dureeSeanceMin || 45)}
          onValueChange={(v) => update('dureeSeanceMin', v)}
          minimumTrackTintColor="#B100FF"
          maximumTrackTintColor="rgba(255,255,255,0.25)"
          thumbTintColor="#FFFFFF"
        />
        <Text style={styles.infoText}>{profile.dureeSeanceMin || 45} min</Text>
      </View>

      <View style={styles.formSectionCard}>
        <Text style={styles.inputLabel}>Horaires habituels</Text>
        <View style={styles.optionRow}>
          {HORAIRES_OPTIONS.map((item) => {
            const selected = profile.horaireEntrainement === item;
            return (
              <TouchableOpacity
                key={item}
                style={[styles.choiceChip, selected && styles.choiceChipSelected]}
                onPress={() => update('horaireEntrainement', item)}
              >
                <Text
                  style={[styles.choiceChipText, selected && styles.choiceChipTextSelected]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <Text style={styles.inputLabel}>Accès à du matériel ?</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: haltères, tapis, élastiques…"
        placeholderTextColor="rgba(255,255,255,0.5)"
        value={profile.accesMateriel}
        onChangeText={(v) => update('accesMateriel', v)}
      />

      <View style={styles.formSectionCard}>
        <Text style={styles.inputLabel}>Indoor / Outdoor</Text>
        <Slider
          style={styles.sliderControl}
          minimumValue={0}
          maximumValue={2}
          step={1}
          value={envIndex}
          onValueChange={(v) => update('preferenceEnvironnement', ENV_OPTIONS[v])}
          minimumTrackTintColor="#B100FF"
          maximumTrackTintColor="rgba(255,255,255,0.25)"
          thumbTintColor="#FFFFFF"
        />
        <View style={styles.sliderStepsRow}>
          <Text style={styles.sliderStepText}>Indoor</Text>
          <Text style={styles.sliderStepText}>Outdoor</Text>
          <Text style={styles.sliderStepText}>Mixte</Text>
        </View>
      </View>

      <View style={styles.formSectionCard}>
        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Intégration de ton entraînement calendrier</Text>
          <Switch
            value={!!profile.integrationCalendrier}
            onValueChange={(v) => update('integrationCalendrier', v)}
            trackColor={{ false: 'rgba(255,255,255,0.25)', true: '#B100FF' }}
            thumbColor="#FFFFFF"
            ios_backgroundColor="rgba(255,255,255,0.25)"
          />
        </View>
      </View>
    </>
  );

  const renderConnectivite = () => (
    <>
      <View style={[styles.capteursCard, { alignItems: 'center' }]}>
        <Text style={[styles.capteursTitle, { alignSelf: 'flex-start' }]}>Connexion à du matériel</Text>
        <Text style={[styles.capteursSubtitle, { alignSelf: 'flex-start' }]}>Montre, cardio, balance, capteurs, etc.</Text>

        <Image
          source={require('./assets/lafinalht.png')}
          style={styles.capteursImage}
          resizeMode="contain"
        />

        <View style={[styles.capteursActions, { width: '100%' }]}>
          <TouchableOpacity style={styles.capteursPrimaryBtn} onPress={() => {}}>
            <Text style={styles.capteursPrimaryBtnText}>Connecter un appareil</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.capteursSecondaryBtn} onPress={() => {}}>
            <Text style={styles.capteursSecondaryBtnText}>Configurer plus tard</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.appsConnectCard}>
        <Text style={styles.appsConnectTitle}>Connexion à tes applis fitness</Text>
        <Text style={styles.appsConnectText}>
          Connecte tes applications sport pour centraliser tes performances.
        </Text>

        <Image
          source={require('./assets/apps-connexion.png')}
          style={styles.appsConnectImage}
          resizeMode="contain"
        />

        <TouchableOpacity style={styles.appsPrimaryBtn} onPress={() => onContinue?.()}>
          <Text style={styles.appsPrimaryBtnText}>Connecter des services</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.appsSecondaryBtn} onPress={() => onContinue?.()}>
          <Text style={styles.appsSecondaryBtnText}>Connecter plus tard</Text>
        </TouchableOpacity>
      </View>
    </>
  );

  const renderStepContent = () => {
    if (step === 0) return renderWelcome();
    if (step === 1) return renderIdentite();
    if (step === 2) return renderQuotidien();
    if (step === 3) return renderObjectifs();
    if (step === 4) return renderEntrainement();
    return renderConnectivite();
  };

  /* ── rendu ── */

  return (
    <ScrollView ref={scrollRef} style={styles.screen} contentContainerStyle={styles.contentContainer}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Créer ton profil</Text>

        {/* ── barre de progression ── */}
        <View style={styles.progressHeader}>
          <Text style={styles.progressTitle}>
            Étape {step + 1}/{STEPS.length} · {STEPS[step].title}
          </Text>
          <Text style={styles.progressSubtitle}>{STEPS[step].subtitle}</Text>

          <View style={styles.progressDotsRow}>
            {STEPS.map((s, i) => (
              <View key={s.key} style={[styles.progressDot, i <= step && styles.progressDotActive]} />
            ))}
          </View>
        </View>

        {step === maxStep && (
          <View style={styles.lastStepHintCard}>
            <Text style={styles.lastStepHintText}>Dernière étape avant le grand saut !</Text>
          </View>
        )}

        {/* ── contenu animé ── */}
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateX: slideAnim }],
          }}
        >
          {renderStepContent()}
        </Animated.View>

        {/* ── navigation ── */}
        {step !== maxStep && (
          <View style={styles.footerNav}>
            {step > 0 ? (
              <TouchableOpacity style={styles.secondaryButton} onPress={goBack}>
                <Text style={styles.secondaryButtonText}>Retour</Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.secondaryButtonPlaceholder} />
            )}

            <TouchableOpacity
              style={[styles.primaryButton, !canGoNext && styles.primaryButtonDisabled]}
              onPress={goNext}
              disabled={!canGoNext}
            >
              <Text style={styles.primaryButtonText}>Continuer →</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#000' },
  contentContainer: { padding: 16, paddingBottom: 28, backgroundColor: '#000' },
  card: {
    backgroundColor: GLASS_VIOLET,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: GLASS_VIOLET_BORDER,
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
    overflow: 'hidden',
  },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#fff' },

  progressHeader: {
    marginTop: 10,
    padding: 12,
    borderRadius: 12,
    backgroundColor: GLASS_VIOLET_SOFT,
    borderWidth: 1,
    borderColor: GLASS_VIOLET_BORDER,
  },
  progressTitle: { color: '#fff', fontWeight: '800' },
  progressSubtitle: { color: 'rgba(255,255,255,0.75)', marginTop: 2, fontWeight: '600' },
  progressDotsRow: { marginTop: 10, flexDirection: 'row', gap: 6 },
  progressDot: { flex: 1, height: 6, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.18)' },
  progressDotActive: { backgroundColor: '#B100FF' },

  lastStepHintCard: {
    marginTop: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: GLASS_VIOLET_BORDER,
    backgroundColor: 'rgba(177, 0, 255, 0.14)',
  },
  lastStepHintText: {
    color: '#FFFFFF',
    fontWeight: '800',
    textAlign: 'center',
  },

  input: {
    marginTop: 0,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: 'rgba(220, 150, 255, 0.70)',
    backgroundColor: 'rgba(177, 0, 255, 0.20)',
    color: '#FFFFFF',
    fontWeight: '700',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  inputLabel: { color: '#FFFFFF', fontWeight: '800', fontSize: 14, marginTop: 14, marginBottom: 6 },

  formSectionCard: {
    marginTop: 18,
    padding: 14,
    borderRadius: 12,
    backgroundColor: GLASS_VIOLET_SOFT,
    borderWidth: 1,
    borderColor: GLASS_VIOLET_BORDER,
  },
  sliderControl: { width: '100%', height: 40, marginTop: 5 },
  sliderStepsRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 4 },
  sliderStepText: { color: '#FFFFFF', fontWeight: '700', fontSize: 12 },

  objectifList: { marginTop: 6, gap: 8 },
  objectifOption: {
    borderWidth: 1,
    borderColor: 'rgba(220, 150, 255, 0.50)',
    backgroundColor: 'rgba(177, 0, 255, 0.14)',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  objectifOptionSelected: { borderColor: '#FFFFFF', backgroundColor: 'rgba(177, 0, 255, 0.35)' },
  objectifOptionText: { color: '#FFFFFF', fontWeight: '600' },
  objectifOptionTextSelected: { fontWeight: '800' },

  infoText: { color: '#FFFFFF', fontWeight: '700', marginTop: 6 },

  optionRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', marginTop: 6 },
  choiceChip: {
    borderWidth: 1,
    borderColor: 'rgba(220, 150, 255, 0.50)',
    backgroundColor: 'rgba(177, 0, 255, 0.14)',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  choiceChipSelected: { borderColor: '#FFFFFF', backgroundColor: 'rgba(177, 0, 255, 0.35)' },
  choiceChipText: { color: '#FFFFFF', fontWeight: '600' },
  choiceChipTextSelected: { fontWeight: '800' },

  switchRow: {
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  switchLabel: {
    flex: 1,
    flexShrink: 1,
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 14,
    marginTop: 0,
    marginBottom: 0,
    paddingRight: 6,
  },
  footerNav: { marginTop: 18, flexDirection: 'row', gap: 10, alignItems: 'center' },
  secondaryButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: GLASS_VIOLET_BORDER,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  secondaryButtonText: { color: '#fff', fontWeight: '700' },
  secondaryButtonPlaceholder: { flex: 1 },

  primaryButton: {
    flex: 1.6,
    backgroundColor: '#B100FF',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  primaryButtonDisabled: { opacity: 0.45 },
  primaryButtonText: { color: '#fff', fontWeight: '700' },
  personalizedMessageCard: {
    marginTop: 18,
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderLeftWidth: 4,
    borderLeftColor: '#B100FF',
  },
  personalizedMessageText: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
  },
  welcomeCard: {
    marginTop: 14,
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    backgroundColor: GLASS_VIOLET_SOFT,
    borderWidth: 1,
    borderColor: GLASS_VIOLET_BORDER,
  },
  logoBadge: {
    width: 80,
    height: 80,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(177, 0, 255, 0.35)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.55)',
    overflow: 'hidden',
  },
  logoImage: {
    width: '100%',
    height: '100%',
  },
  logoText: {
    color: '#fff',
    fontWeight: '900',
    letterSpacing: 1,
    fontSize: 18,
  },
  welcomeAppName: {
    marginTop: 10,
    color: '#fff',
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  welcomeTagline: {
    marginTop: 4,
    color: 'rgba(255,255,255,0.85)',
    fontWeight: '600',
  },
  genderRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
    marginBottom: 8,
  },
  genderBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: 'rgba(220, 150, 255, 0.50)',
    backgroundColor: 'rgba(177, 0, 255, 0.14)',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  genderBoxSelected: {
    borderColor: '#FFFFFF',
    backgroundColor: 'rgba(177, 0, 255, 0.35)',
  },
  genderBoxText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  genderBoxTextSelected: {
    fontWeight: '900',
  },
  capteursCard: {
    marginTop: 14,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: GLASS_VIOLET_BORDER,
    backgroundColor: GLASS_VIOLET_SOFT,
  },
  capteursTitle: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 14,
  },
  capteursSubtitle: {
    marginTop: 4,
    color: 'rgba(255,255,255,0.75)',
    fontWeight: '600',
    fontSize: 12,
  },
  capteursImage: {
    width: '100%',
    height: 320, 
    marginTop: 12,
    marginBottom: 8,
  },

  capteursActions: {
    marginTop: 12,
    gap: 8,
  },
  capteursPrimaryBtn: {
    backgroundColor: '#B100FF',
    borderRadius: 10,
    paddingVertical: 11,
    alignItems: 'center',
  },
  capteursPrimaryBtnText: {
    color: '#fff',
    fontWeight: '800',
  },
  capteursSecondaryBtn: {
    borderWidth: 1,
    borderColor: GLASS_VIOLET_BORDER,
    borderRadius: 10,
    paddingVertical: 11,
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  capteursSecondaryBtnText: {
    color: '#fff',
    fontWeight: '700',
  },
  appsConnectCard: {
    marginTop: 16,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: GLASS_VIOLET_BORDER,
    backgroundColor: GLASS_VIOLET_SOFT,
  },
  appsConnectTitle: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 16,
    marginBottom: 8,
  },
  appsConnectText: {
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '600',
    lineHeight: 20,
    marginBottom: 8,
  },
  appsConnectImage: {
    width: '100%',
    height: 380, 
    marginTop: 12,
    marginBottom: 8,
  },
  appsPrimaryBtn: {
    backgroundColor: '#B100FF',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 8,
  },
  appsPrimaryBtnText: {
    color: '#fff',
    fontWeight: '900',
  },
  appsSecondaryBtn: {
    borderWidth: 1,
    borderColor: GLASS_VIOLET_BORDER,
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  appsSecondaryBtnText: {
    color: '#fff',
    fontWeight: '700',
  },
});