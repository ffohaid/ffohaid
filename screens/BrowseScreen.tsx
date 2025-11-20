import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TextInput, Pressable, FlatList } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { ThemedText } from '../components/ThemedText';
import { Card } from '../components/Card';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../hooks/useTheme';
import { StorageService } from '../services/storage';
import { CATEGORIES } from '../services/mockData';
import { Material } from '../types';
import { Spacing, Typography, BorderRadius } from '../constants/theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';

export function BrowseScreen() {
  const [materials, setMaterials] = useState<Material[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const { user } = useAuth();
  const { theme: colors } = useTheme();
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();

  useEffect(() => {
    loadMaterials();
    loadFavorites();
  }, []);

  const loadMaterials = async () => {
    const data = await StorageService.getMaterials();
    setMaterials(data);
  };

  const loadFavorites = async () => {
    if (!user) return;
    const prefs = await StorageService.getUserPreferences(user.id);
    setFavorites(prefs.favoriteMaterialIds);
  };

  const toggleFavorite = async (materialId: string) => {
    if (!user) return;
    await StorageService.toggleFavorite(user.id, materialId);
    await loadFavorites();
  };

  const filteredMaterials = materials.filter((mat) => {
    const matchesSearch = searchQuery === '' ||
      mat.name[user?.language as keyof typeof mat.name]?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mat.name.en?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || mat.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const renderMaterialItem = ({ item }: { item: Material }) => {
    const isFavorite = favorites.includes(item.id);
    const displayName = item.name[user?.language as keyof typeof item.name] || item.name.en;

    return (
      <Card style={styles.materialCard}>
        <View style={styles.materialContent}>
          <View style={styles.materialIcon}>
            <Feather name="package" size={24} color={colors.primary} />
          </View>
          <View style={styles.materialInfo}>
            <ThemedText style={Typography.body}>{displayName}</ThemedText>
            <ThemedText style={[Typography.caption, { color: colors.textSecondary }]}>
              {item.units.length} units available
            </ThemedText>
          </View>
          <Pressable onPress={() => toggleFavorite(item.id)} style={styles.favoriteButton}>
            <Feather
              name={isFavorite ? 'heart' : 'heart'}
              size={20}
              color={isFavorite ? colors.error : colors.textSecondary}
              fill={isFavorite ? colors.error : 'none'}
            />
          </Pressable>
        </View>
      </Card>
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 60, paddingBottom: tabBarHeight + Spacing.xl }]}>
      <View style={styles.searchContainer}>
        <View style={[styles.searchBar, { borderColor: colors.border, backgroundColor: colors.cardBackground }]}>
          <Feather name="search" size={20} color={colors.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search materials..."
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery !== '' && (
            <Pressable onPress={() => setSearchQuery('')}>
              <Feather name="x" size={20} color={colors.textSecondary} />
            </Pressable>
          )}
        </View>
      </View>

      <View style={styles.categoryContainer}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={CATEGORIES}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.categoryList}
          renderItem={({ item }) => {
            const isSelected = selectedCategory === item.id;
            const categoryName = item.name[user?.language as keyof typeof item.name] || item.name.en;

            return (
              <Pressable
                style={[
                  styles.categoryChip,
                  {
                    borderColor: isSelected ? colors.primary : colors.border,
                    backgroundColor: isSelected ? `${colors.primary}15` : colors.cardBackground,
                  },
                ]}
                onPress={() => setSelectedCategory(isSelected ? null : item.id)}
              >
                <ThemedText
                  style={[
                    Typography.caption,
                    { color: isSelected ? colors.primary : colors.text },
                  ]}
                >
                  {categoryName}
                </ThemedText>
              </Pressable>
            );
          }}
        />
      </View>

      <FlatList
        data={filteredMaterials}
        renderItem={renderMaterialItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Feather name="inbox" size={48} color={colors.textSecondary} style={{ opacity: 0.3 }} />
            <ThemedText style={[Typography.body, { color: colors.textSecondary, marginTop: Spacing.md }]}>
              No materials found
            </ThemedText>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.md,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    height: Spacing.inputHeight,
    borderWidth: 1,
    borderRadius: BorderRadius.xs,
    paddingHorizontal: Spacing.md,
    gap: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: Typography.body.fontSize,
  },
  categoryContainer: {
    marginBottom: Spacing.md,
  },
  categoryList: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.sm,
  },
  categoryChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.xs,
    borderWidth: 1.5,
  },
  listContent: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
  materialCard: {
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },
  materialContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  materialIcon: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.xs,
    backgroundColor: '#2DD4BF10',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  materialInfo: {
    flex: 1,
  },
  favoriteButton: {
    padding: Spacing.sm,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing['4xl'],
  },
});
