import { GoogleAuthProvider, getAuth, signInWithCredential } from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { GOOGLE_WEB_CLIENT_ID, isGoogleSignInConfigured } from '../../config';

let hasConfiguredGoogleSignin = false;

function configureGoogleSignin() {
  if (hasConfiguredGoogleSignin) {
    return;
  }

  if (!isGoogleSignInConfigured) {
    throw new Error(
      'Google Sign-In is not configured yet. Add your Firebase Web client ID in src/config.ts.',
    );
  }

  GoogleSignin.configure({
    webClientId: GOOGLE_WEB_CLIENT_ID,
  });

  console.log("GOOGLE CONFIGURATION SUCCESSFULL")

  hasConfiguredGoogleSignin = true;
}

async function onGoogleButtonPress() {
  configureGoogleSignin();
 // await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
  const signInResult = await GoogleSignin.signIn();
  console.log("SIGNIN RESULT", signInResult)
  const idToken = signInResult.data?.idToken;
  if (!idToken) {
    throw new Error('No ID token found');
  }

  const googleCredential = GoogleAuthProvider.credential(idToken);

  return signInWithCredential(getAuth(), googleCredential);
}

export {
  onGoogleButtonPress,
};
