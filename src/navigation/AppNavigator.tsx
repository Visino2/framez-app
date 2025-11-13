import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { FeedScreen } from '../screens/FeedScreen';
import { CreatePostScreen } from '../screens/CreatePostScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { Text, View, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

const TabBarIcon = ({ focused, label, icon }: { focused: boolean; label: string; icon: React.ReactNode }) => (
  <View style={styles.tabIconContainer}>
    {icon}
    <Text style={[styles.labelText, focused && styles.labelTextActive]}>{label}</Text>
  </View>
);

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: styles.tabBar,
        }}
      >
        <Tab.Screen 
          name="Feed" 
          component={FeedScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <TabBarIcon 
                focused={focused}
                label="Home"
                icon={<Ionicons name="home" size={22} color={focused ? '#2563eb' : '#9ca3af'} />}
              />
            )
          }}
        />
        <Tab.Screen 
          name="Create" 
          component={CreatePostScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <TabBarIcon 
                focused={focused}
                label="Create"
                icon={<Ionicons name="add-circle" size={22} color={focused ? '#2563eb' : '#9ca3af'} />}
              />
            )
          }}
        />
        <Tab.Screen 
          name="Profile" 
          component={ProfileScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <TabBarIcon 
                focused={focused}
                label="Profile"
                icon={<Ionicons name="person" size={22} color={focused ? '#2563eb' : '#9ca3af'} />}
              />
            )
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    height: 65,
    paddingTop: 6,
    paddingBottom: 8,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapper: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 3,
  },
  iconWrapperActive: {
    backgroundColor: '#dbeafe',
  },
  iconText: {
    fontSize: 20, 
  },
  iconTextActive: {
    fontSize: 22,
  },
  labelText: {
    fontSize: 10,
    color: '#9ca3af',
    fontWeight: '400',
    letterSpacing: -0.3,
    fontFamily: Platform.select({ ios: 'System', android: 'Roboto' }),
  },
  labelTextActive: {
    fontSize: 10,
    color: '#2563eb',
    fontWeight: '600',
    letterSpacing: -0.3,
    fontFamily: Platform.select({ ios: 'System', android: 'Roboto' }),
  },
});