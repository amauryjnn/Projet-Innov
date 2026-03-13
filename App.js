import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { INITIAL_PROFILE, OnboardingScreen } from './ProfileCreation';
import RiseApplication, { buildPersona } from './RiseApplication';

export default function App() {
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [profile, setProfile] = useState(INITIAL_PROFILE);

  const persona = buildPersona(profile);

  if (!isOnboarded) {
    return (
      <OnboardingScreen
        profile={profile}
        setProfile={setProfile}
        onContinue={() => setIsOnboarded(true)}
      />
    );
  }

  return (
    <NavigationContainer>
      <RiseApplication profile={profile} persona={persona} />
    </NavigationContainer>
  );
}