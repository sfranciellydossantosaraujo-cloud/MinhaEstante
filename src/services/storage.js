import AsyncStorage from '@react-native-async-storage/async-storage';

const BOOKS_KEY = '@MinhaEstante:books';
const NOTES_KEY = '@MinhaEstante:notes';

export async function getSavedBooks() {
  try {
    const data = await AsyncStorage.getItem(BOOKS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log('Erro ao carregar livros:', error);
    return [];
  }
}

export async function saveBooks(books) {
  await AsyncStorage.setItem(
    BOOKS_KEY,
    JSON.stringify(books)
  );
}

export async function getNotes() {
  try {
    const data = await AsyncStorage.getItem(NOTES_KEY);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.log('Erro ao carregar anotações:', error);
    return {};
  }
}

export async function saveNotes(notes) {
  await AsyncStorage.setItem(
    NOTES_KEY,
    JSON.stringify(notes)
  );
}