// src/navigation/RootNavigator.tsx
import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { theme } from '../theme';

// screens
import SplashScreen from '../screens/SplashScreen';
import HomePage from '../screens/HomePage';
import SignInPage from '../screens/SignInPage';
import SignupPage from '../screens/SignupPage';
import ForgotPasswordPage from '../screens/ForgotPasswordPage';
import CategoryPage from '../screens/CategoryPage';
import DashboardPage from '../screens/DashboardPage';
import MessagesPage from '../screens/MessagesPage';
import AllUsersPage from '../screens/AllUsersPage';
import ProfilePage from '../screens/ProfilePage';
import DetailPage from '../screens/DetailPage';

const navTheme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: theme.colors.bg },
};

const Root = createNativeStackNavigator();
const Auth = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

/**
 * Stack de autenticación (Splash, Home, Login, Registro)
 */
function AuthStack() {
  return (
  <Auth.Navigator screenOptions={{ headerShown: false }}>
  <Auth.Screen name="Splash" component={SplashScreen} />
  <Auth.Screen name="Home" component={HomePage} />
  <Auth.Screen name="SignIn" component={SignInPage} />
  <Auth.Screen name="SignUp" component={SignupPage} />
  <Auth.Screen name="ForgotPassword" component={ForgotPasswordPage} />
</Auth.Navigator>

  );
}

/**
 * Tabs para CLIENTE
 * - Más sencilla: solo Perfil y Mensajes
 */
function ClientTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Profile"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.colors.card,
          borderTopColor: theme.colors.border,
          height: 62,
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textDim,
        tabBarIcon: ({ color, size }) => {
          const map: Record<string, string> = {
            Profile: 'account-circle',
            Messages: 'message-text',
          };
          return <Icon name={map[route.name] || 'circle-outline'} color={color} size={size} />;
        },
      })}
    >
      <Tab.Screen name="Profile" component={ProfilePage} options={{ title: 'Perfil' }} />
      <Tab.Screen name="Messages" component={MessagesPage} options={{ title: 'Mensajes' }} />
    </Tab.Navigator>
  );
}

/**
 * Tabs para PRESTADOR
 * - Más completa: Dashboard, Mensajes, Todos los usuarios, Perfil
 */
function ProviderTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Dashboard"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.colors.card,
          borderTopColor: theme.colors.border,
          height: 62,
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textDim,
        tabBarIcon: ({ color, size }) => {
          const map: Record<string, string> = {
            Dashboard: 'view-dashboard',
            Messages: 'message-text',
            AllUsers: 'account-multiple',
            Profile: 'account-circle',
          };
          return <Icon name={map[route.name] || 'circle-outline'} color={color} size={size} />;
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardPage} options={{ title: 'Panel' }} />
      <Tab.Screen name="Messages" component={MessagesPage} options={{ title: 'Mensajes' }} />
      <Tab.Screen name="AllUsers" component={AllUsersPage} options={{ title: 'Usuarios' }} />
      <Tab.Screen name="Profile" component={ProfilePage} options={{ title: 'Perfil' }} />
    </Tab.Navigator>
  );
}

/**
 * RootNavigator:
 * - decide si muestra AuthStack o Tabs según login
 * - y qué Tabs mostrar según userRole
 */
export default function RootNavigator({
  isLogged,
  userRole,
}: {
  isLogged: boolean;
  userRole?: string;
}) {
  const isProvider = userRole === 'Prestador';

  return (
    <NavigationContainer theme={navTheme}>
      <Root.Navigator screenOptions={{ headerShown: false }}>
        {!isLogged ? (
          //  NO autenticado
          <Root.Screen name="Auth" component={AuthStack} />
        ) : isProvider ? (
          //  Prestador de servicios
          <Root.Screen name="Provider" component={ProviderTabs} />
        ) : (
          //  Cliente
          <Root.Screen name="Main" component={ClientTabs} />
        )}

        {/* Rutas extra que ambos pueden abrir */}
        <Root.Screen name="Category" component={CategoryPage} />
        <Root.Screen name="Detail" component={DetailPage} />
      </Root.Navigator>
    </NavigationContainer>
  );
}
