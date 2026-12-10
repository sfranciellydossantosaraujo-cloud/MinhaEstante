
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';

import { useLibrary } from '../context/LibraryContext';
import colors from '../styles/colors';

export default function NotesScreen({ route, navigation }) {
  const { book } = route.params;

  const { notes, saveNote, removeBook } = useLibrary();

  const [note, setNote] = useState(notes[book.id] || '');

  useEffect(() => {
    setNote(notes[book.id] || '');
  }, [book.id, notes]);

  async function handleSave() {
    try {
      await saveNote(book.id, note);

      Alert.alert(
        'Sucesso!',
        'Sua anotação foi salva com sucesso.'
      );
    } catch (error) {
      Alert.alert(
        'Erro',
        'Não foi possível salvar a anotação. Tente novamente.'
      );
    }
  }

  function handleRemove() {
    Alert.alert(
      'Excluir livro',
      'Deseja remover este livro e sua anotação da estante?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              await removeBook(book.id);
              navigation.goBack();
            } catch (error) {
              Alert.alert(
                'Erro',
                'Não foi possível remover o livro.'
              );
            }
          },
        },
      ]
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>
        Minhas Anotações
      </Text>

      <Text style={styles.subtitle}>
        Registre suas ideias e acompanhe suas leituras.
      </Text>

      <View style={styles.bookBox}>
        <Text style={styles.bookLabel}>
          LIVRO SELECIONADO
        </Text>

        <Text style={styles.bookTitle}>
          {book.title}
        </Text>
      </View>

      <Text style={styles.sectionTitle}>
        Minha anotação
      </Text>

      <Text style={styles.description}>
        Escreva suas ideias, resumos, frases favoritas
        e impressões sobre a leitura.
      </Text>

      <TextInput
        style={styles.input}
        multiline
        textAlignVertical="top"
        placeholder="Comece a escrever sua anotação..."
        placeholderTextColor={colors.textSecondary}
        value={note}
        onChangeText={setNote}
      />

      <Text style={styles.counter}>
        {note.length} caracteres
      </Text>

      <TouchableOpacity
        style={styles.saveButton}
        onPress={handleSave}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>
          Salvar anotação
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={handleRemove}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>
          Excluir livro da estante
        </Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        Minha Estante • Suas leituras organizadas
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    padding: 22,
    paddingTop: 30,
    paddingBottom: 35,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.primary,
  },

  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 8,
    lineHeight: 21,
  },

  bookBox: {
    backgroundColor: colors.surface,
    padding: 18,
    borderRadius: 14,
    marginTop: 25,
    borderWidth: 1,
    borderColor: colors.border,
  },

  bookLabel: {
    fontSize: 11,
    fontWeight: 'bold',
    color: colors.textSecondary,
    letterSpacing: 1,
    marginBottom: 8,
  },

  bookTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.primary,
    lineHeight: 24,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: 28,
  },

  description: {
    color: colors.textSecondary,
    fontSize: 14,
    marginTop: 8,
    lineHeight: 21,
  },

  input: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    minHeight: 230,
    padding: 16,
    fontSize: 15,
    marginTop: 18,
    color: colors.text,
    lineHeight: 23,
  },

  counter: {
    color: colors.textSecondary,
    fontSize: 12,
    textAlign: 'right',
    marginTop: 8,
  },

  saveButton: {
    backgroundColor: colors.primary,
    padding: 17,
    borderRadius: 12,
    marginTop: 22,
  },

  deleteButton: {
    backgroundColor: colors.danger,
    padding: 17,
    borderRadius: 12,
    marginTop: 12,
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 15,
  },

  footer: {
    color: colors.textSecondary,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 25,
  },
});
