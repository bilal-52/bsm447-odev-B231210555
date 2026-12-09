import React, { useContext, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BooksContext } from '../context/BooksContext';

export default function DetailScreen({ route }) {
  const { book } = route.params;
  const { savedBooks, toggleSave } = useContext(BooksContext);
  const [imageError, setImageError] = useState(false);

  const isSaved = savedBooks.some((item) => item.key === book.key);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerSection}>
        {book.coverUrl && !imageError ? (
          <Image
            source={{ uri: book.coverUrl }}
            style={styles.cover}
            onError={() => setImageError(true)}
          />
        ) : (
          <View style={styles.placeholder}>
            <Ionicons name="book-outline" size={48} color="#64748b" />
          </View>
        )}

        <Text style={styles.title}>{book.title}</Text>
        <Text style={styles.author}>{book.author}</Text>

        {book.isClassic && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Klasik</Text>
          </View>
        )}
      </View>

      <View style={styles.detailsCard}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>İlk Yayın Yılı</Text>
          <Text style={styles.detailValue}>
            {book.firstPublishYear || 'Bilinmiyor'}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Baskı Sayısı</Text>
          <Text style={styles.detailValue}>{book.editionCount}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.subjectsSection}>
          <Text style={styles.detailLabel}>Konular (İlk 5)</Text>
          {book.subjects && book.subjects.length > 0 ? (
            <View style={styles.chipsContainer}>
              {book.subjects.map((subject, index) => (
                <View key={`${subject}-${index}`} style={styles.chip}>
                  <Text style={styles.chipText}>{subject}</Text>
                </View>
              ))}
            </View>
          ) : (
            <Text style={styles.noSubjectsText}>Konu bilgisi yok</Text>
          )}
        </View>
      </View>

      <TouchableOpacity
        style={[
          styles.saveButton,
          isSaved ? styles.removeButton : styles.addButton,
        ]}
        onPress={() => toggleSave(book)}
        activeOpacity={0.8}
      >
        <Ionicons
          name={isSaved ? 'bookmark' : 'bookmark-outline'}
          size={20}
          color="#ffffff"
          style={styles.buttonIcon}
        />
        <Text style={styles.saveButtonText}>
          {isSaved ? 'Kaydedilenlerden Çıkar' : 'Kaydet'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  cover: {
    width: 140,
    height: 200,
    borderRadius: 10,
    backgroundColor: '#e2e8f0',
    marginBottom: 16,
  },
  placeholder: {
    width: 140,
    height: 200,
    borderRadius: 10,
    backgroundColor: '#e2e8f0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
    textAlign: 'center',
    marginBottom: 6,
  },
  author: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 10,
  },
  badge: {
    backgroundColor: '#fef3c7',
    borderColor: '#f59e0b',
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 14,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#b45309',
  },
  detailsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 24,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  detailLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#475569',
  },
  detailValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0f172a',
  },
  divider: {
    height: 1,
    backgroundColor: '#f1f5f9',
  },
  subjectsSection: {
    paddingTop: 12,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
    gap: 8,
  },
  chip: {
    backgroundColor: '#eff6ff',
    borderColor: '#bfdbfe',
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  chipText: {
    fontSize: 13,
    color: '#1e40af',
  },
  noSubjectsText: {
    marginTop: 8,
    fontSize: 14,
    color: '#94a3b8',
    fontStyle: 'italic',
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 10,
  },
  addButton: {
    backgroundColor: '#1e3a8a',
  },
  removeButton: {
    backgroundColor: '#dc2626',
  },
  buttonIcon: {
    marginRight: 8,
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
