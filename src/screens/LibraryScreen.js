
import React from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';

import BookCard from '../components/BookCard';
import { useLibrary } from '../context/LibraryContext';
import colors from '../styles/colors';

export default function LibraryScreen({ navigation }) {
  const { books, loading } = useLibrary();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Minha Estante</Text>

      <Text style={styles.subtitle}>
        Seus livros favoritos em um só lugar.
      </Text>

      {loading ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.empty}>
            Carregando sua estante...
          </Text>
        </View>
      ) : (
        <FlatList
          data={books}
          keyExtractor={item => String(item.id)}
          renderItem={({ item }) => (
            <BookCard
              book={item}
              onPress={() =>
                navigation.navigate('Notes', {
                  book: item,
                })
              }
            />
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyIcon}>📚</Text>

              <Text style={styles.emptyTitle}>
                Sua estante está vazia!
              </Text>

              <Text style={styles.empty}>
                Explore os livros e salve seus favoritos
                para encontrá-los aqui.
              </Text>
            </View>
          }
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
  },

  heading: {
    fontSize: 27,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: 30,
    marginBottom: 2,
  },

  subtitle: {
    color: colors.textSecondary,
    fontSize: 14,
    marginTop: 5,
    marginBottom: 22,
  },

  list: {
    flexGrow: 1,
    paddingBottom: 25,
  },

  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 25,
  },

  emptyIcon: {
    fontSize: 55,
    marginBottom: 15,
  },

  emptyTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: colors.primary,
    textAlign: 'center',
  },

  empty: {
    color: colors.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 21,
  },
});
