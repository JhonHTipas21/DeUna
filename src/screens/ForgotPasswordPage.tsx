// src/screens/ForgotPasswordPage.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';
import { theme } from '../theme';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../utils/firebaseConfig';

export default function ForgotPasswordPage({ navigation }: any) {
  const [email, setEmail] = useState('');

  const onReset = async () => {
    if (!email.trim()) {
      return Alert.alert("Correo requerido", "Ingresa tu correo para continuar.");
    }

    try {
      await sendPasswordResetEmail(auth, email.trim());
      Alert.alert(
        "Correo enviado",
        "Hemos enviado un enlace para restablecer tu contraseña.",
        [{ text: "OK", onPress: () => navigation.goBack() }]
      );
    } catch (err: any) {
      console.error("reset error", err);
      const code = err?.code || "";

      if (code.includes("auth/user-not-found"))
        Alert.alert("Error", "No existe una cuenta con ese correo.");

      else if (code.includes("auth/invalid-email"))
        Alert.alert("Correo inválido", "Ingresa un correo válido.");

      else
        Alert.alert("Error", "No se pudo enviar el correo. Intenta nuevamente.");
    }
  };

  return (
    <View style={styles.root}>
      <Text style={styles.title}>Restablecer contraseña</Text>

      <AppInput
        label="Correo"
        value={email}
        onChangeText={setEmail}
        placeholder="tuemail@mail.com"
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <AppButton title="Enviar enlace" onPress={onReset} />

      <Text style={styles.link} onPress={() => navigation.goBack()}>
        Volver al inicio de sesión
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.colors.bg,
    padding: 20,
    justifyContent: 'center'
  },
  title: {
    color: theme.colors.text,
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 20
  },
  link: {
    marginTop: 20,
    color: theme.colors.primary,
    fontWeight: '700',
    textAlign: 'center'
  }
});
