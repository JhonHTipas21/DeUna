// src/screens/AllUsersPage.tsx
import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TextInput,
  StyleSheet,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { theme } from '../theme';
import { auth, db } from '../utils/firebaseConfig';
import { collection, getDocs } from 'firebase/firestore';

type DbUser = {
  id: string;
  uid?: string;
  name?: string;
  email?: string;
  photoURL?: string | null;
  role?: string;
};

export default function AllUsersPage({ navigation }: any) {
  const [q, setQ] = useState('');
  const [users, setUsers] = useState<DbUser[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      const current = auth.currentUser;
      if (!current) return;

      setLoading(true);
      try {
        const snap = await getDocs(collection(db, 'users'));
        const list: DbUser[] = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as any),
        }));

          // quitar al usuario actual de la lista
         const filtered = list.filter((u) => u.uid !== current.uid);
         setUsers(filtered);


        setUsers(filtered);
      } catch (e) {
        console.warn('AllUsersPage load error', e);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const data = useMemo(() => {
    if (!q) return users;
    const s = q.toLowerCase();
    return users.filter(
      (u) =>
        (u.name && u.name.toLowerCase().includes(s)) ||
        (u.email && u.email.toLowerCase().includes(s))
    );
  }, [q, users]);

  const renderItem = ({ item }: { item: DbUser }) => {
    const avatar =
      item.photoURL ||
      'https://ui-avatars.com/api/?name=' +
        encodeURIComponent(item.name || 'U') +
        '&background=0D8ABC&color=fff';

    return (
      <Pressable
        style={styles.row}
        onPress={() =>
          navigation.navigate('Chat', {
            userId: item.uid || item.id,
            name: item.name,
            email: item.email,
            photoURL: item.photoURL,
          })
        }
      >
        <Image source={{ uri: avatar }} style={styles.avatar} />
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{item.name || 'Sin nombre'}</Text>
          <Text style={styles.email}>{item.email || '—'}</Text>
        </View>
      </Pressable>
    );
  };

  if (loading && !users.length) {
    return (
      <View style={{ flex: 1, backgroundColor: theme.colors.bg, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.bg }}>
      <View style={{ padding: 16 }}>
        <Text style={styles.title}>Añadir amigos al chat</Text>
        <TextInput
          placeholder="Ingrese el nombre a buscar"
          placeholderTextColor={theme.colors.textDim}
          value={q}
          onChangeText={setQ}
          style={styles.search}
        />
      </View>

      <FlatList
        data={data}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24 }}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        renderItem={renderItem}
        ListEmptyComponent={
          !loading ? (
            <Text style={{ color: theme.colors.textDim, textAlign: 'center', marginTop: 20 }}>
              No se encontraron usuarios.
            </Text>
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    color: theme.colors.text,
    fontWeight: '800',
    fontSize: 16,
    marginBottom: 12,
  },
  search: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    color: theme.colors.text,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  row: {
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: { width: 42, height: 42, borderRadius: 999, marginRight: 12 },
  name: { color: theme.colors.text, fontWeight: '700' },
  email: { color: theme.colors.textDim, marginTop: 3 },
});
