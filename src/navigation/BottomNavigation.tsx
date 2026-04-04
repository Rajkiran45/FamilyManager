import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Homescreen from '../screens/Homescreen';
import ProfileScreen from '../screens/ProfileScreen';
import GroceriesScreen from '../screens/GroceriesScreen';
import VaultScreen from '../screens/VaultScreen';
import FinancesScreen from '../screens/FinancesScreen';

type TabParamList = {
  Home: undefined;
  Groceries: undefined;
  Vault: undefined;
  Finances: undefined;
  Profile: undefined;
};

const BottomTabs = createBottomTabNavigator<TabParamList>();
const TAB_ITEMS: Array<keyof TabParamList> = [
  'Home',
  'Groceries',
  'Vault',
  'Finances',
  'Profile',
];

export function Navigation() {
  return (
    <NavigationContainer>
      <BottomTabs.Navigator screenOptions={{ headerShown: false }}>
        <BottomTabs.Screen name="Home" component={Homescreen} />
        <BottomTabs.Screen name="Groceries" component={GroceriesScreen} />
        <BottomTabs.Screen name="Vault" component={VaultScreen} />
        <BottomTabs.Screen name="Finances" component={FinancesScreen} />
        <BottomTabs.Screen name="Profile" component={ProfileScreen} />
      </BottomTabs.Navigator>
    </NavigationContainer>
  );
}

export function BottomTabBar() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.wrapper, { paddingBottom: Math.max(insets.bottom, 12) }]}>
      <View style={styles.tabBar}>
        {TAB_ITEMS.map((label, index) => {
          const isFocused = index === 0;

          return (
            <Pressable
              key={label}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              style={[styles.tabItem, isFocused && styles.activeTabItem]}
            >
              <Text style={[styles.tabText, isFocused && styles.activeTabText]}>
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: 'transparent',
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#111827',
    borderRadius: 24,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.22,
    shadowRadius: 14,
    elevation: 8,
  },
  tabItem: {
    flex: 1,
    borderRadius: 18,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeTabItem: {
    backgroundColor: '#F3F4F6',
  },
  tabText: {
    color: '#D1D5DB',
    fontSize: 13,
    fontWeight: '600',
  },
  activeTabText: {
    color: '#111827',
  },
});
