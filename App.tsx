import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
// import { Navigation } from './src/navigation/BottomNavigation';
import OnBoarding from './src/screens/OnBoarding';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <OnBoarding />
      {/* <BottomTabBar  /> */}
    </SafeAreaProvider>
  );
}

export default App;
