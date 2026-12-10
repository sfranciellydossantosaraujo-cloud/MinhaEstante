import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import colors from '../styles/colors';

export default function BookCard({ book, onPress }) {
  const cover = book.formats?.['image/jpeg'];
  const author =
    book.authors?.[0]?.name || 'Autor desconhecido';

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {cover ? (
        <Image
          source={{ uri: cover }}
          style={styles.cover}
          resizeMode="cover"
        />
      ) : (
        <View style={styles.noCover}>
          <Text style={styles.noCoverText}>Sem capa</Text>
        </View>
      )}

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {book.title}
        </Text>

        <Text style={styles.author} numberOfLines={2}>
          {author}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 12,
    marginBottom: 14,
    elevation: 2,
  },
  cover: {
    width: 76,
    height: 108,
    borderRadius: 8,
    backgroundColor: colors.border,
  },
  noCover: {
    width: 76,
    height: 108,
    borderRadius: 8,
    backgroundColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noCoverText: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  info: {
    flex: 1,
    justifyContent: 'center',
    marginLeft: 14,
  },
  title: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  author: {
    fontSize: 13,
    color: colors.textSecondary,
  },
});