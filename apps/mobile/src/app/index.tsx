import { CONSENT_VERSION } from '@naqa/shared';
import { Redirect } from 'expo-router';
import { useApp } from '../lib/app-context';
import { backendConfigured } from '../lib/supabase';

export default function Index() {
  const { onboarded, session, demo, profileDone, consent, tour } = useApp();
  if (!onboarded) return <Redirect href="/welcome" />;
  if (backendConfigured && !session && !demo) return <Redirect href="/auth" />;
  // Terms, privacy and disclaimer must be accepted (again whenever they change) before anything else.
  if (consent?.version !== CONSENT_VERSION) return <Redirect href="/consent" />;
  // First time after creating an account: finish location, machines and clothes (skippable).
  if (!profileDone) return <Redirect href="/profile" />;
  if (tour.intro === 'pending') return <Redirect href="/tour" />;
  return <Redirect href="/(tabs)" />;
}
