
import React from 'react';

import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

import { useLibrary } from '../context/LibraryContext';
import colors from '../styles/colors';

export default function DetailsScreen({ route }) {
  const { book } = route.params;

  const { books, addBook, removeBook } = useLibrary();

  const isSaved = books.some(item => item.id === book.id);

  const authors = book.authors?.map(a => a.name).join(', ')
    || 'Autor desconhecido';

  async function toggleSave() {
    try {
      if (isSaved) {
        await removeBook(book.id);
        Alert.alert(
          'Minha Estante',
          'Livro removido da sua estante.'
        );
      } else {
        await addBook(book);
        Alert.alert(
          'Minha Estante',
          'Livro salvo com sucesso!'
        );
      }
    } catch (error) {
      Alert.alert(
        'Erro',
        'Não foi possível realizar essa operação. Tente novamente.'
      );
    }
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.content}>

        {book.formats?.['image/jpeg'] ? (
          <Image
            source={{ uri: book.formats['image/jpeg'] }}
            style={styles.cover}
            resizeMode="contain"
          />
        ) : (
          <View style={styles.noCover}>
            <Text style={styles.noCoverIcon}>📖</Text>
            <Text style={styles.noCoverText}>
              Capa indisponível
            </Text>
          </View>
        )}

        <Text style={styles.title}>
          {book.title}
        </Text>

        <Text style={styles.author}>
          {authors}
        </Text>

        <View style={styles.infoBox}>
          <Text style={styles.sectionTitle}>
            Informações do livro
          </Text>

          <Text style={styles.label}>Idioma(s)</Text>
          <Text style={styles.value}>
            {book.languages?.join(', ') || 'Não informado'}
          </Text>

          <View style={styles.divider} />

          <Text style={styles.label}>Downloads</Text>
          <Text style={styles.value}>
            {Number(
              book.download_count || 0
            ).toLocaleString('pt-BR')}
          </Text>

          <View style={styles.divider} />

          <Text style={styles.label}>Autor(es)</Text>
          <Text style={styles.value}>
            {authors}
          </Text>
        </View>

        <TouchableOpacity
          style={[
            styles.button,
            isSaved && styles.removeButton,
          ]}
          onPress={toggleSave}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>
            {isSaved
              ? 'Remover da Estante'
              : '＋ Salvar na Estante'}
          </Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          Minha Estante • Organize suas leituras
        </Text>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  scrollContent: {
    flexGrow: 1,
  },

  content: {
    padding: 22,
    paddingTop: 30,
    alignItems: 'center',
  },

  cover: {
    width: 190,
    height: 270,
    borderRadius: 12,
    marginBottom: 25,
    backgroundColor: colors.border,
  },

  noCover: {
    width: 190,
    height: 270,
    borderRadius: 12,
    marginBottom: 25,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },

  noCoverIcon: {
    fontSize: 55,
  },

  noCoverText: {
    color: colors.textSecondary,
    marginTop: 10,
    fontSize: 14,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    textAlign: 'center',
    lineHeight: 31,
  },

  author: {
    color: colors.textSecondary,
    fontSize: 15,
    marginTop: 10,
    textAlign: 'center',
  },

  infoBox: {
    backgroundColor: colors.surface,
    width: '100%',
    borderRadius: 14,
    padding: 20,
    marginTop: 28,
  },

  sectionTitle: {
    color: colors.primary,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  label: {
    color: colors.primary,
    fontWeight: 'bold',
    fontSize: 14,
    marginTop: 12,
  },

  value: {
    color: colors.textSecondary,
    fontSize: 14,
    marginTop: 5,
    lineHeight: 21,
  },

  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginTop: 14,
  },

  button: {
    backgroundColor: colors.primary,
    width: '100%',
    padding: 17,
    borderRadius: 12,
    marginTop: 25,
  },

  removeButton: {
    backgroundColor: colors.danger,
  },

  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15,
  },

  footer: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 25,
    marginBottom: 15,
  },
});
