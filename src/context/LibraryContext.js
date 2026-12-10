import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import {
  getSavedBooks,
  saveBooks,
  getNotes,
  saveNotes,
} from '../services/storage';

const LibraryContext = createContext(null);

export function LibraryProvider({ children }) {
  const [books, setBooks] = useState([]);
  const [notes, setNotes] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const savedBooks = await getSavedBooks();
        const savedNotes = await getNotes();

        setBooks(savedBooks);
        setNotes(savedNotes);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  async function addBook(book) {
    const alreadySaved = books.some(
      item => item.id === book.id
    );

    if (alreadySaved) return;

    const updatedBooks = [...books, book];

    setBooks(updatedBooks);
    await saveBooks(updatedBooks);
  }

  async function removeBook(id) {
    const updatedBooks = books.filter(
      book => book.id !== id
    );

    const updatedNotes = { ...notes };
    delete updatedNotes[id];

    setBooks(updatedBooks);
    setNotes(updatedNotes);

    await saveBooks(updatedBooks);
    await saveNotes(updatedNotes);
  }

  async function saveNote(id, note) {
    const updatedNotes = {
      ...notes,
      [id]: note,
    };

    setNotes(updatedNotes);
    await saveNotes(updatedNotes);
  }

  return (
    <LibraryContext.Provider
      value={{
        books,
        notes,
        loading,
        addBook,
        removeBook,
        saveNote,
      }}
    >
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  return useContext(LibraryContext);
}