// src/screens/CategoryPage.tsx
import React, { useState, useMemo, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { theme } from '../theme';
import TagChip from '../components/TagChip';
import ServiceCard from '../components/ServiceCard';
import { db } from '../utils/firebaseConfig';
import { collection, getDocs, query, where } from 'firebase/firestore';

const CATEGORIES = ['Todo', 'Barbería', 'Limpieza', 'Mecánica', 'Electricidad', 'Pintura'];

type ProviderDoc = {
  uid: string;
  name: string;
  email: string;
  phone?: string | null;
  role: string;          // "Prestador" o "Cliente"
  specialty?: string | null;
  photoURL?: string | null;
};

type CardItem = {
  id: string;
  name: string;
  role: string;
  photo: string;
  rating: number;
  done: number;
  priceHr: string;
};

export default function CategoryPage({ navigation }: any) {
  const [cat, setCat] = useState('Todo');
  const [loading, setLoading] = useState(false);
  const [providers, setProviders] = useState<CardItem[]>([]);

  useEffect(() => {
    const loadProviders = async () => {
      setLoading(true);
      try {
        // 🔹 Leer solo usuarios con role = "Prestador"
        const q = query(
          collection(db, 'users'),
          where('role', '==', 'Prestador')
        );
        const snap = await getDocs(q);

        const items: CardItem[] = [];
        snap.forEach((docSnap) => {
          const d = docSnap.data() as ProviderDoc;

          // Adaptar a lo que espera ServiceCard
          items.push({
            id: docSnap.id,
            name: d.name || 'Sin nombre',
            role: d.specialty || 'Prestador de servicios',
            photo:
              d.photoURL ||
              'https://images.unsplash.com/photo-1581579188871-45ea61f2a0c8?w=300',
            rating: 5,          // luego lo hacemos real
            done: 0,            // luego lo hacemos real
            priceHr: 'A convenir', // luego lo hacemos real
          });
        });

        setProviders(items);
      } catch (e) {
        console.error('loadProviders error', e);
        Alert.alert('Error', 'No se pudieron cargar los prestadores.');
      } finally {
        setLoading(false);
      }
    };

    loadProviders();
  }, []);

  const filtered = useMemo(() => {
    if (cat === 'Todo') return providers;

    // 🔹 Por ahora filtramos por texto en specialty/role
    return providers.filter((p) => {
      const r = p.role.toLowerCase();
      if (cat === 'Barbería') return r.includes('barber');
      if (cat === 'Limpieza') return r.includes('limpieza') || r.includes('aseo') || r.includes('clean');
      if (cat === 'Mecánica') return r.includes('mecanic');
      if (cat === 'Electricidad') return r.includes('electric');
      if (cat === 'Pintura') return r.includes('pintur') || r.includes('paint');
      return true;
    });
  }, [cat, providers]);

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.title}>Categorías</Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tags}
      >
        {CATEGORIES.map((c) => (
          <TagChip key={c} label={c} active={c === cat} onPress={() => setCat(c)} />
        ))}
      </ScrollView>

      {loading ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(i) => i.id}
          contentContainerStyle={{ padding: 16, paddingBottom: 24 }}
          renderItem={({ item }) => <ServiceCard
      item={item}
      onPress={() => navigation.navigate('Detail', { id: item.id })} />}
          ListEmptyComponent={
            <Text
              style={{
                color: theme.colors.textDim,
                textAlign: 'center',
                marginTop: 40,
              }}
            >
              No hay prestadores registrados en esta categoría todavía.
            </Text>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.colors.bg },
  header: { padding: 16, paddingTop: 18 },
  title: { color: theme.colors.text, fontSize: 20, fontWeight: '800' },
  tags: { paddingHorizontal: 16, gap: 10 },
});
