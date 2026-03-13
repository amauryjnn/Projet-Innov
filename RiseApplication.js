import React, { useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

const FEED_BG = '#000000';
const PERFS_BG = '#000000';
const PROFILE_BG = '#000000';

const GLASS_VIOLET = 'rgba(177, 0, 255, 0.22)';
const GLASS_VIOLET_SOFT = 'rgba(177, 0, 255, 0.16)';
const GLASS_VIOLET_BORDER = 'rgba(220, 150, 255, 0.45)';

const APP_NAME = 'RISE';
const APP_LOGO = require('./assets/icon.png');
const LEAGUE_BADGE = require('./assets/blason.png');
const LEAGUE_NAME = 'Ligue Crystal III';

const ACTIVITY_IMAGES = {
  cardio: require('./assets/cardio.png'),
  progression: require('./assets/progression.png'),
  stretch: require('./assets/stretch.png'),
  bike: require('./assets/bike.jpg'),
  run: require('./assets/run.jpg'),
  musclor: require('./assets/musclor.jpg'),
  walkinthesea: require('./assets/walkinthesea.png'),
};

const getTabScreenOptions = (routeName) => {
  const sceneColor =
    routeName === 'Activités' ? FEED_BG : routeName === 'Mes perfs' ? PERFS_BG : PROFILE_BG;

  return {
    sceneContainerStyle: { backgroundColor: sceneColor },
    sceneStyle: { backgroundColor: sceneColor },
    headerStyle: { backgroundColor: sceneColor },
    headerTintColor: '#FFFFFF',
    headerTitleAlign: 'center',
    headerTitle: () => (
      <View style={styles.headerBrand}>
        <Image source={APP_LOGO} style={styles.headerLogo} />
        <Text style={styles.headerBrandText}>{APP_NAME}</Text>
      </View>
    ),
    tabBarStyle: { backgroundColor: sceneColor, borderTopColor: 'rgba(255,255,255,0.12)' },
    tabBarActiveTintColor: '#FFFFFF',
    tabBarInactiveTintColor: 'rgba(255,255,255,0.75)',
    tabBarIcon: ({ size, color }) => {
      const iconName =
        routeName === 'Activités' ? 'home' : routeName === 'Mes perfs' ? 'flash' : 'person';
      return <Ionicons name={iconName} size={size} color={color} />;
    },
  };
};

function FeedMedia({ source }) {
  if (!source) {
    return (
      <View style={styles.feedMockMedia}>
        <Text style={styles.feedMockMediaText}>Aperçu indisponible</Text>
      </View>
    );
  }

  return (
    <View style={styles.feedMediaFrame}>
      <Image source={source} style={styles.feedMediaImage} resizeMode="cover" />
    </View>
  );
}

function FeedScreen({ persona }) {
  const [classementExpanded, setClassementExpanded] = useState(false);

  const mesPoints = 420;
  const objectifHebdo = persona.objectifHebdo;

  // Classement ligue (amis dans ta ligue)
  const classementLigue = [
    { nom: 'Lina', points: 510 },
    { nom: `${persona.prenom} (toi)`, points: mesPoints },
    { nom: 'Noah', points: 390 },
    { nom: 'Inès', points: 340 },
  ].sort((a, b) => b.points - a.points);

  // Classement scratch (amis toutes ligues confondues)
  const classementScratch = [
    { nom: 'Élodie', points: 780 },
    { nom: 'Karim', points: 620 },
    { nom: 'Lina', points: 510 },
    { nom: 'Jules', points: 475 },
    { nom: `${persona.prenom} (toi)`, points: mesPoints },
    { nom: 'Noah', points: 390 },
    { nom: 'Inès', points: 340 },
    { nom: 'Chloé', points: 310 },
    { nom: 'Mattéo', points: 285 },
  ].sort((a, b) => b.points - a.points);

  // Classement monde (tous les joueurs de ta ligue Crystal III)
  const classementMonde = [
    { nom: 'Yuki_Tokyo', points: 890 },
    { nom: 'MaxFit_Berlin', points: 745 },
    { nom: 'RunnerPaul_NYC', points: 680 },
    { nom: 'SofiaRun_BCN', points: 635 },
    { nom: 'TrainHard_Seoul', points: 590 },
    { nom: 'Lina', points: 510 },
    { nom: 'FitAna_Lisboa', points: 485 },
    { nom: `${persona.prenom} (toi)`, points: mesPoints },
    { nom: 'Noah', points: 390 },
    { nom: 'Inès', points: 340 },
    { nom: 'VeloRider_MTL', points: 320 },
    { nom: 'IronMike_London', points: 295 },
  ].sort((a, b) => b.points - a.points);

  const podium = classementLigue.slice(0, 3);

  const feed = [
    {
      user: 'Lina', type: '🏃 Running', action: 'a terminé une sortie running',
      stats: '6,2 km • 34 min • +95 pts', time: 'il y a 18 min',
      likes: 21, comments: 6, note: 'Nouveau record perso sur 5 km 🚀',
      image: ACTIVITY_IMAGES.run,
    },
    {
      user: 'Noah', type: '🔥 Défi', action: 'a validé le défi hebdo cardio',
      stats: '125 / 120 min • +80 pts', time: 'il y a 42 min',
      likes: 14, comments: 3, note: 'Qui rejoint mon défi "4 séances/semaine" ?',
      image: ACTIVITY_IMAGES.cardio,
    },
    {
      user: 'Inès', type: '🚶 Marche active', action: 'a fait une marche active au parc',
      stats: '35 min • 3,1 km • +45 pts', time: 'il y a 1 h',
      likes: 9, comments: 2, note: 'Parfait pour une pause entre deux visios.',
      image: ACTIVITY_IMAGES.walkinthesea,
    },
    {
      user: 'Tom', type: '👥 Collectif', action: 'a lancé un défi collectif',
      stats: 'Objectif équipe : 5000 pts', time: 'il y a 2 h',
      likes: 32, comments: 11, note: 'On est déjà à 1840 pts, continuez !',
      image: ACTIVITY_IMAGES.progression,
    },
    {
      user: 'Sara', type: '🏋️ Renfo', action: 'a terminé une séance full body',
      stats: '28 min • +70 pts', time: 'il y a 3 h',
      likes: 17, comments: 4, note: 'Séance courte mais intense 💪',
      image: ACTIVITY_IMAGES.musclor,
    },
    {
      user: 'Yanis', type: '🧘 Récupération', action: 'a fait une session mobilité',
      stats: '20 min • +25 pts', time: 'il y a 4 h',
      likes: 8, comments: 1, note: 'Dos beaucoup plus détendu après la séance.',
      image: ACTIVITY_IMAGES.stretch,
    },
    {
      user: 'Maya', type: '🚴 Vélo', action: 'a bouclé une sortie vélo urbain',
      stats: '12,4 km • 41 min • +90 pts', time: 'il y a 5 h',
      likes: 26, comments: 7, note: 'Trajet boulot + détour bord de mer 🌊',
      image: ACTIVITY_IMAGES.bike,
    },
  ];

  const renderClassement = (titre, data) => (
    <View style={styles.subClassementBlock}>
      <Text style={styles.subClassementTitle}>{titre}</Text>
      {data.map((item, index) => (
        <View
          key={`${titre}-${item.nom}-${index}`}
          style={[styles.rankRow, item.nom.includes('(toi)') && styles.rankRowMe]}
        >
          <Text style={styles.rankText}>{index + 1}. {item.nom}</Text>
          <Text style={styles.rankPoints}>{item.points} pts</Text>
        </View>
      ))}
    </View>
  );

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.contentContainer}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Mes points hebdomadaires</Text>
        <Text style={{ marginTop: 6, fontSize: 15, color: '#fff' }}>
          {mesPoints} / {objectifHebdo} points
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Podium hebdomadaire de ligue Crystal III</Text>
        <View style={styles.podiumRow}>
          <View style={[styles.podiumBox, styles.podiumSecond]}>
            <Text style={styles.podiumPlace}>🥈 2</Text>
            <Text style={styles.podiumName}>{podium[1]?.nom ?? '-'}</Text>
            <Text style={styles.podiumPts}>{podium[1]?.points ?? 0} pts</Text>
          </View>
          <View style={[styles.podiumBox, styles.podiumFirst]}>
            <Text style={styles.podiumPlace}>🥇 1</Text>
            <Text style={styles.podiumName}>{podium[0]?.nom ?? '-'}</Text>
            <Text style={styles.podiumPts}>{podium[0]?.points ?? 0} pts</Text>
          </View>
          <View style={[styles.podiumBox, styles.podiumThird]}>
            <Text style={styles.podiumPlace}>🥉 3</Text>
            <Text style={styles.podiumName}>{podium[2]?.nom ?? '-'}</Text>
            <Text style={styles.podiumPts}>{podium[2]?.points ?? 0} pts</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <TouchableOpacity
          style={styles.classementHeaderRow}
          onPress={() => setClassementExpanded(!classementExpanded)}
          activeOpacity={0.7}
        >
          <Text style={styles.cardTitle}>Classements hebdomadaires</Text>
          <Ionicons
            name={classementExpanded ? 'chevron-up' : 'chevron-down'}
            size={22}
            color="#fff"
          />
        </TouchableOpacity>

        {renderClassement('Ligue Crystal III — Amis', classementLigue)}

        {classementExpanded && (
          <>
            <View style={styles.classementDivider} />
            {renderClassement('Scratch — Amis (toutes ligues)', classementScratch)}

            <View style={styles.classementDivider} />
            {renderClassement('France — Ligue Crystal III', classementMonde)}
          </>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Feed des abonnés</Text>
        {feed.map((item, index) => (
          <View key={`${item.user}-${index}`} style={styles.feedCard}>
            <View style={styles.feedHeader}>
              <Text style={styles.feedUser}>{item.user}</Text>
              <Text style={styles.feedTime}>{item.time}</Text>
            </View>
            <Text style={styles.feedType}>{item.type}</Text>
            <Text style={styles.feedText}>{item.action}</Text>
            <Text style={styles.feedStats}>{item.stats}</Text>

            <FeedMedia source={item.image} />

            <Text style={styles.feedNote}>"{item.note}"</Text>
            <View style={styles.feedFooterRow}>
              <Text style={styles.feedMeta}>❤️ {item.likes}</Text>
              <Text style={styles.feedMeta}>💬 {item.comments}</Text>
            </View>
            <Text style={styles.feedShare}>↗ Partager</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

function MesPerfsScreen({ persona }) {
  const pointsActuels = 420;
  const objectifHebdo = persona.objectifHebdo;
  const progression = Math.min(100, Math.round((pointsActuels / objectifHebdo) * 100));

  const activitesPassees = [
    { nom: 'Marche rapide', heure: '08:10', points: 80 },
    { nom: 'Circuit maison', heure: '12:30', points: 120 },
  ];
  const activitesAVenir = [
    { nom: 'Footing léger', heure: '18:45' },
    { nom: 'Mobilité / étirements', heure: '21:00' },
  ];
  const defisSemaine = [
    { titre: '3 jours actifs', etat: '2/3' },
    { titre: '120 min de cardio', etat: '75/120 min' },
    { titre: '2 séances renfo', etat: '1/2' },
  ];

  const pointsDuJour = activitesPassees.reduce((sum, a) => sum + a.points, 0);
  const pointsRestants = Math.max(0, objectifHebdo - pointsActuels);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.contentContainer}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Objectif hebdo</Text>
        <Text style={styles.cardSubtitle}>{pointsActuels} / {objectifHebdo} points ({progression}%)</Text>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progression}%` }]} />
          <View style={[styles.flameBadge, { left: `${progression}%` }]}>
            <Text style={styles.flameText}>🔥</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Le regard du coach</Text>
        <Text style={styles.listItem}>Bien joué {persona.prenom}, tu as déjà pris {pointsDuJour} points aujourd'hui.</Text>
        <Text style={styles.listItem}>Tu es à {progression}% de ton objectif hebdo : c'est une progression solide.</Text>
        <Text style={styles.listItem}>Cap sur les {pointsRestants} points restants avec une séance légère ce soir, et la semaine est validée.</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Activités du jour (passées)</Text>
        {activitesPassees.map((a, i) => (
          <Text key={i} style={styles.listItem}>• {a.heure} — {a.nom} (+{a.points} pts)</Text>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Activités à venir</Text>
        {activitesAVenir.map((a, i) => (
          <Text key={i} style={styles.listItem}>• {a.heure} — {a.nom}</Text>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Défis de la semaine</Text>
        {defisSemaine.map((d, i) => (
          <Text key={i} style={styles.listItem}>• {d.titre} : {d.etat}</Text>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Mes perfs</Text>
        <Text style={styles.listItem}>Calories : 1 950 kcal</Text>
        <Text style={styles.listItem}>Distance : 18.4 km</Text>
        <Text style={styles.listItem}>Temps d'effort : 3h25</Text>
        <Text style={styles.listItem}>BPM moyen : 118</Text>
      </View>
    </ScrollView>
  );
}

function ProfilScreen({ profile, persona }) {
  const tailleCm = Number(profile.taille);
  const poidsKg = Number(profile.poids);
  const tailleM = tailleCm > 0 ? tailleCm / 100 : 0;
  const imc = tailleM > 0 ? (poidsKg / (tailleM * tailleM)).toFixed(1) : '—';

  const boolLabel = (value) => (value ? 'Oui' : 'Non');
  const formatValue = (value, suffix = '') =>
    value === 0 || value === '0' ? `0${suffix}` : value ? `${value}${suffix}` : '—';

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: PROFILE_BG }]}
      contentContainerStyle={[styles.contentContainer, { backgroundColor: PROFILE_BG }]}
    >
      <Text style={styles.pageTitle}>Profil & Persona</Text>

      <View style={styles.profileHeaderCard}>
        <View style={styles.leagueBlasonFrame}>
          <Image source={LEAGUE_BADGE} style={styles.leagueBlason} resizeMode="contain" />
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Informations utilisateur</Text>
        <Text style={styles.listItem}>• Prénom : {formatValue(profile.prenom)}</Text>
        <Text style={styles.listItem}>• Sexe : {formatValue(profile.sexe)}</Text>
        <Text style={styles.listItem}>• Âge : {formatValue(profile.age, ' ans')}</Text>
        <Text style={styles.listItem}>• Taille : {formatValue(profile.taille, ' cm')}</Text>
        <Text style={styles.listItem}>• Poids : {formatValue(profile.poids, ' kg')}</Text>
        <Text style={styles.listItem}>• IMC estimé : {imc}</Text>
        <Text style={styles.listItem}>
          • Contraintes médicales : {formatValue(profile.contraintesMedicales) === '—' ? 'Aucune' : profile.contraintesMedicales}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Contexte de vie</Text>
        <Text style={styles.listItem}>• Télétravail : {formatValue(profile.joursTeletravail, ' j/sem')}</Text>
        <Text style={styles.listItem}>• Distance domicile-travail : {formatValue(profile.distanceTravailKm, ' km')}</Text>
        <Text style={styles.listItem}>• Transport principal : {formatValue(profile.transportPrincipal)}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Objectifs & coaching</Text>
        <Text style={styles.listItem}>• Objectif principal : {formatValue(profile.objectifPrincipal)}</Text>
        <Text style={styles.listItem}>• Niveau sportif : {formatValue(profile.niveauSportif)}</Text>
        <Text style={styles.listItem}>• Exigence coach : {formatValue(profile.exigenceCoach)}</Text>
        <Text style={styles.listItem}>• Objectif hebdo recommandé : {formatValue(persona?.objectifHebdo, ' pts')}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Préférences d'entraînement</Text>
        <Text style={styles.listItem}>• Séances / semaine : {formatValue(profile.seancesParSemaine)}</Text>
        <Text style={styles.listItem}>• Durée moyenne : {formatValue(profile.dureeSeanceMin, ' min')}</Text>
        <Text style={styles.listItem}>• Horaire habituel : {formatValue(profile.horaireEntrainement)}</Text>
        <Text style={styles.listItem}>• Environnement : {formatValue(profile.preferenceEnvironnement)}</Text>
        <Text style={styles.listItem}>• Matériel : {formatValue(profile.accesMateriel)}</Text>
        <Text style={styles.listItem}>• Intégration calendrier : {boolLabel(!!profile.integrationCalendrier)}</Text>
      </View>
    </ScrollView>
  );
}

export function buildPersona(profile) {
  const prenom = profile.prenom || 'Alex';
  const niveau = profile.niveauSportif || 'débutant';
  const teletravail = Number(profile.joursTeletravail || 0);
  const distance = Number(profile.distanceTravailKm || 0);

  const base = niveau === 'avancé' ? 900 : niveau === 'intermédiaire' ? 750 : 600;
  const bonusMobilite = distance >= 10 ? 60 : distance >= 5 ? 30 : 0;
  const malusSedentarite = teletravail >= 4 ? -40 : 0;
  const objectifHebdo = Math.max(450, base + bonusMobilite + malusSedentarite);

  return {
    prenom,
    niveau,
    objectifHebdo,
    transport: profile.transportPrincipal || 'Non renseigné',
    teletravail,
    distanceTravailKm: distance,
    contraintes: {
      cardio: Number(profile.contrainteCardio || 0),
      articulaire: Number(profile.contrainteArticulaire || 0),
      fatigue: Number(profile.contrainteFatigue || 0),
    },
  };
}

// ⚠️ PAS de NavigationContainer ici — c'est App.js qui le fournit
export default function RiseApplication({ profile, persona }) {
  return (
    <Tab.Navigator screenOptions={({ route }) => getTabScreenOptions(route.name)}>
      <Tab.Screen name="Activités" children={() => <FeedScreen persona={persona} />} />
      <Tab.Screen name="Mes perfs" children={() => <MesPerfsScreen persona={persona} />} />
      <Tab.Screen name="Profil" children={() => <ProfilScreen profile={profile} persona={persona} />} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#000' },
  contentContainer: { padding: 16, paddingBottom: 28, gap: 12, backgroundColor: '#000' },
  card: {
    backgroundColor: GLASS_VIOLET, borderRadius: 16, padding: 14,
    borderWidth: 1, borderColor: GLASS_VIOLET_BORDER,
    shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 }, elevation: 8,
  },
  pageTitle: { color: '#fff', fontSize: 20, fontWeight: '800', marginBottom: 4 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#fff' },
  cardSubtitle: { marginTop: 6, color: '#fff' },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 6, color: '#fff' },
  listItem: { marginBottom: 4, color: '#fff' },
  progressTrack: {
    marginTop: 10, height: 12, borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.18)', overflow: 'visible', position: 'relative',
  },
  progressFill: { height: '100%', borderRadius: 999, backgroundColor: '#FFD600' },
  flameBadge: { position: 'absolute', top: -12, marginLeft: -10 },
  flameText: { fontSize: 16 },
  rankRow: {
    marginTop: 8, paddingVertical: 8, paddingHorizontal: 10, borderRadius: 10,
    backgroundColor: GLASS_VIOLET_SOFT, flexDirection: 'row',
    justifyContent: 'space-between', alignItems: 'center',
  },
  rankRowMe: { borderWidth: 1, borderColor: GLASS_VIOLET_BORDER },
  rankText: { color: '#fff', fontWeight: '600' },
  rankPoints: { color: '#fff', fontWeight: '700' },
  podiumRow: {
    marginTop: 12, flexDirection: 'row', alignItems: 'flex-end',
    justifyContent: 'space-between', gap: 10,
  },
  podiumBox: {
    flex: 1, borderTopLeftRadius: 12, borderTopRightRadius: 12,
    borderBottomLeftRadius: 6, borderBottomRightRadius: 6,
    paddingHorizontal: 8, paddingTop: 8, paddingBottom: 10,
    backgroundColor: GLASS_VIOLET_SOFT, borderWidth: 1,
    borderColor: GLASS_VIOLET_BORDER, alignItems: 'center', justifyContent: 'flex-end',
  },
  podiumFirst: { minHeight: 145 },
  podiumSecond: { minHeight: 115 },
  podiumThird: { minHeight: 95 },
  podiumPlace: { color: '#fff', fontWeight: '800', fontSize: 16 },
  podiumName: { color: '#fff', fontWeight: '700', marginTop: 4, textAlign: 'center' },
  podiumPts: { color: '#fff', fontWeight: '700', marginTop: 2 },
  feedCard: {
    marginTop: 10, padding: 12, borderRadius: 12,
    backgroundColor: GLASS_VIOLET_SOFT, borderWidth: 1, borderColor: GLASS_VIOLET_BORDER,
  },
  feedHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  feedUser: { color: '#fff', fontWeight: '700' },
  feedTime: { color: 'rgba(255,255,255,0.72)', fontSize: 12 },
  feedType: { marginTop: 6, color: '#fff', fontWeight: '700' },
  feedText: { marginTop: 2, color: '#fff' },
  feedStats: { marginTop: 4, color: '#fff', fontWeight: '600' },
  feedMedia: {
    marginTop: 8,
    width: '100%',
    borderRadius: 10,
    backgroundColor: 'rgba(177, 0, 255, 0.08)',
    borderWidth: 1,
    borderColor: GLASS_VIOLET_BORDER,
  },
  feedMediaFrame: {
    marginTop: 8,
    width: '100%',
    borderRadius: 10,
    backgroundColor: 'rgba(177, 0, 255, 0.08)',
    borderWidth: 1,
    borderColor: GLASS_VIOLET_BORDER,
    overflow: 'hidden',
  },
  feedMediaImage: {
    width: '100%',
    height: 180,
  },
  feedMockMedia: {
    marginTop: 8, height: 68, borderRadius: 10,
    backgroundColor: 'rgba(177, 0, 255, 0.12)', alignItems: 'center', justifyContent: 'center',
  },
  feedMockMediaText: { color: 'rgba(255,255,255,0.75)', fontWeight: '600' },
  feedNote: { marginTop: 8, color: '#fff', fontStyle: 'italic' },
  feedMeta: { marginTop: 4, color: 'rgba(255,255,255,0.85)', fontSize: 12 },
  feedFooterRow: { marginTop: 8, flexDirection: 'row', gap: 14 },
  feedShare: { marginTop: 6, color: '#fff', fontWeight: '600' },
  headerBrand: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  headerLogo: { width: 22, height: 22, borderRadius: 6 },
  headerBrandText: { color: '#fff', fontSize: 18, fontWeight: '800', letterSpacing: 0.5 },
  profileHeaderCard: {
    backgroundColor: GLASS_VIOLET_SOFT,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: GLASS_VIOLET_BORDER,
    paddingVertical: 30,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  leagueBlasonFrame: {
    width: 220,
    height: 220,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  leagueBlason: {
    width: 450,   // zoom fort
    height: 450,  // zoom fort
  },
  classementHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  subClassementBlock: {
    marginTop: 10,
  },
  subClassementTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
    opacity: 0.85,
  },
  classementDivider: {
    height: 1,
    backgroundColor: 'rgba(220, 150, 255, 0.3)',
    marginTop: 14,
    marginBottom: 4,
  },
});