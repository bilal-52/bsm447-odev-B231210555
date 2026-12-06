import React, { createContext, useState, useEffect } from 'react';
import { fetchPhilosophyBooks } from '../api/openLibraryApi';
import { getSavedBooks, saveBooksList } from '../storage/savedStorage';

export const BooksContext = createContext();

export function BooksProvider({ children }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [savedBooks, setSavedBooks] = useState([]);

  const loadBooks = async () => {
    try {
      setError(null);
      const fetchedBooks = await fetchPhilosophyBooks();
      setBooks(fetchedBooks);
    } catch (err) {
      setError('Kitaplar yüklenirken bir hata oluştu. Lütfen tekrar deneyin.');
    }
  };

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      const [storedBooks] = await Promise.all([
        getSavedBooks(),
        loadBooks(),
      ]);
      setSavedBooks(storedBooks);
      setLoading(false);
    };

    init();
  }, []);

  const retryLoad = async () => {
    setLoading(true);
    await loadBooks();
    setLoading(false);
  };

  const refreshBooks = async () => {
    setRefreshing(true);
    await loadBooks();
    setRefreshing(false);
  };

  const toggleSave = async (book) => {
    const exists = savedBooks.some((item) => item.key === book.key);
    const updatedList = exists
      ? savedBooks.filter((item) => item.key !== book.key)
      : [book, ...savedBooks];

    setSavedBooks(updatedList);
    await saveBooksList(updatedList);
  };

  return (
    <BooksContext.Provider
      value={{
        books,
        loading,
        refreshing,
        error,
        savedBooks,
        retryLoad,
        refreshBooks,
        toggleSave,
      }}
    >
      {children}
    </BooksContext.Provider>
  );
}
