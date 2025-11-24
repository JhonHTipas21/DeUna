// src/screens/DetailPage.tsx
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Pressable,
  Dimensions,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { theme } from '../theme';
import OrderPlaced from '../components/OrderPlaced';
import { db } from '../utils/firebaseConfig';
import { doc, getDoc } from 'firebase/firestore';

const PLANS = [
  { id: 'p1', name: 'Básico', price: '20.000 COP', desc: ['Servicio estándar.', 'Revisión incluida.'] },
  { id: 'p2', name: 'Avanzado', price: '35.000 COP', desc: ['Servicio avanzado', 'Atención prioritaria'] },
  { id: 'p3', name: 'Premium', price: '60.000 COP', desc: ['Servicio completo', 'Soporte extendido'] },
];

type ProviderDoc = {
  name?: string;
  email?: string;
  phone?: string;
  specialty?: string;
  role?: string;
  photoURL?: string | null;
};

export default function DetailPage({ route }: any) {
  const { id } = route.params || {}; // uid del prestador
  const [ok, setOk] = useState(false);
  const [loading, setLoading] = useState(true);
  const [provider, setProvider] = useState<ProviderDoc | null>(null);

  useEffect(() => {
    const load = async () => {
      if (!id) {
        Alert.alert('Error', 'No se recibió el identificador del prestador.');
        return;
      }
      try {
        const ref = doc(db, 'users', id);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          setProvider(snap.data() as ProviderDoc);
        } else {
          Alert.alert('No encontrado', 'No se encontró información del prestador.');
        }
      } catch (e) {
        console.error('DetailPage load error', e);
        Alert.alert('Error', 'No se pudo cargar la información del prestador.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: theme.colors.bg, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (!provider) {
    return (
      <View style={{ flex: 1, backgroundColor: theme.colors.bg, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: theme.colors.text }}>No hay información del prestador.</Text>
      </View>
    );
  }

  const headerPhoto =
    provider.photoURL ||
    'https://images.unsplash.com/photo-1581090700227-1e37b190418e?w=1200';

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.colors.bg }}>
      {/* Foto grande de cabecera */}
      <Image
        source={{ uri: headerPhoto }}
        style={{ width: '100%', height: 220 }}
      />

      <View style={{ padding: 16 }}>
        {/* Info principal */}
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
          <Image
            source={{ uri: headerPhoto }}
            style={{ width: 56, height: 56, borderRadius: 999, marginRight: 12 }}
          />
          <View>
            <Text style={{ color: theme.colors.text, fontWeight: '800', fontSize: 18 }}>
              {provider.name || 'Prestador de servicios'}
            </Text>
            <Text style={{ color: theme.colors.textDim }}>
              {provider.specialty || 'Servicio profesional'}
            </Text>
          </View>
        </View>

        {/* Datos de contacto */}
        <Text style={styles.p}>
          Rol: <Text style={styles.highlight}>{provider.role || '—'}</Text>
        </Text>
        <Text style={styles.p}>
          Correo: <Text style={styles.highlight}>{provider.email || '—'}</Text>
        </Text>
        <Text style={styles.p}>
          Teléfono: <Text style={styles.highlight}>{provider.phone || '—'}</Text>
        </Text>

        <Text style={[styles.p, { marginTop: 10 }]}>
          Aquí podrás coordinar el servicio con este prestador, revisar sus planes y confirmar la solicitud.
        </Text>

        {/* Planes */}
        <Text style={styles.h2}>PLANES</Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {PLANS.map((p) => (
            <View key={p.id} style={styles.plan}>
              <Text style={styles.planTitle}>☆ {p.name}</Text>
              {p.desc.map((d, i) => (
                <Text key={i} style={styles.planItem}>- {d}</Text>
              ))}
              <Text style={styles.price}>{p.price}</Text>

              <Pressable onPress={() => setOk(true)} style={styles.buy}>
                <Text style={{ color: '#0b0f12', fontWeight: '800' }}>Solicitar</Text>
              </Pressable>
            </View>
          ))}
        </ScrollView>
      </View>

      <OrderPlaced visible={ok} onClose={() => setOk(false)} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  p: { color: theme.colors.text, lineHeight: 20, marginBottom: 4 },
  h2: { color: theme.colors.text, fontWeight: '800', marginTop: 16, marginBottom: 10, fontSize: 16 },
  highlight: { color: theme.colors.primary, fontWeight: '700' },

  plan: {
    width: Dimensions.get('window').width * 0.7,
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    padding: 16,
    marginRight: 12,
  },
  planTitle: { color: theme.colors.text, fontWeight: '800', marginBottom: 8 },
  planItem: { color: theme.colors.text, marginBottom: 4 },
  price: { color: theme.colors.textDim, marginTop: 8, marginBottom: 8 },
  buy: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.md,
    paddingVertical: 10,
    alignItems: 'center',
  },
});
