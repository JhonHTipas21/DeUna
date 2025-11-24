// src/screens/MessagesPage.tsx
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { theme } from '../theme';
import { auth, db } from '../utils/firebaseConfig';
import { collection, getDocs } from 'firebase/firestore';

type Contact = {
  id: string;
  uid?: string;
  name?: string;
  email?: string;
  lastMessage?: string;
};

export default function MessagesPage({ navigation }: any) {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      const current = auth.currentUser;
      if (!current) return;

      setLoading(true);
      try {
        const snap = await getDocs(collection(db, 'users'));
        const list: Contact[] = snap.docs.map((d) => {
          const data = d.data() as any;
          return {
            id: d.id,
            uid: data.uid,
            name: data.name,
            email: data.email,
            // de momento no tenemos chats -> texto fijo
            lastMessage: 'Toca para iniciar el chat',
          };
        });

        const filtered = list.filter(
          (u) => u.uid !== current.uid && u.id !== current.uid
        );

        setContacts(filtered);
      } catch (e) {
        console.warn('MessagesPage load error', e);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const renderItem = ({ item }: { item: Contact }) => (
    <Pressable
      style={styles.row}
      onPress={() =>
        navigation.navigate('Chat', {
          userId: item.uid || item.id,
          name: item.name,
          email: item.email,
        })
      }
    >
      <Text style={styles.name}>{item.name || 'Sin nombre'}</Text>
      <Text style={styles.last}>{item.lastMessage}</Text>
    </Pressable>
  );

  if (loading && !contacts.length) {
    return (
      <View style={{ flex: 1, backgroundColor: theme.colors.bg, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.bg }}>
      <FlatList
        data={contacts}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ padding: 16 }}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        renderItem={renderItem}
        ListEmptyComponent={
          !loading ? (
            <Text style={{ color: theme.colors.textDim, textAlign: 'center', marginTop: 20 }}>
              Aún no tienes contactos para chatear.
            </Text>
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    padding: 12,
  },
  name: { color: theme.colors.text, fontWeight: '800' },
  last: { color: theme.colors.textDim, marginTop: 4 },
});
