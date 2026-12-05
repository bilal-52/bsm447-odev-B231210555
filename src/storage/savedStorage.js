import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@felsefe_rafi_saved_books';

export async function getSavedBooks() {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error('Kaydedilen kitaplar okunamadı:', error);
    return [];
  }
}

export async function saveBooksList(books) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  } catch (error) {
    console.error('Kitaplar kaydedilemedi:', error);
  }
}
