import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, RefreshControl, Image } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { ThemedText } from '../components/ThemedText';
import { Card } from '../components/Card';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../hooks/useTheme';
import { StorageService } from '../services/storage';
import { ShoppingList } from '../types';
import { Spacing, Typography, BorderRadius } from '../constants/theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';

export function ArchiveScreen() {
  const [archivedLists, setArchivedLists] = useState<ShoppingList[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const { user } = useAuth();
  const { theme: colors } = useTheme();
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();

  useEffect(() => {
    loadArchivedLists();
  }, []);

  const loadArchivedLists = async () => {
    const allLists = await StorageService.getLists();
    const archived = allLists.filter(
      l => l.homeId === user?.homeId && l.status === 'purchased'
    ).sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    setArchivedLists(archived);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadArchivedLists();
    setRefreshing(false);
  };

  const renderListItem = ({ item }: { item: ShoppingList }) => (
    <Card style={styles.listCard}>
      <View style={styles.listHeader}>
        <View style={styles.checkIconContainer}>
          <Feather name="check-circle" size={20} color={colors.success} />
        </View>
        <View style={styles.listInfo}>
          <ThemedText style={Typography.h3}>{item.name}</ThemedText>
          <ThemedText style={[Typography.caption, { color: colors.textSecondary, marginTop: Spacing.xs }]}>
            {item.items.length} items • Completed {new Date(item.updatedAt).toLocaleDateString()}
          </ThemedText>
        </View>
      </View>
    </Card>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top + 60, paddingBottom: tabBarHeight + Spacing.xl }]}>
      <FlatList
        data={archivedLists}
        renderItem={renderListItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Image
              source={require('../assets/images/icon.png')}
              style={styles.emptyImage}
            />
            <ThemedText style={[Typography.body, { color: colors.textSecondary, textAlign: 'center', marginTop: Spacing.lg }]}>
              No completed lists yet.{'\n'}Completed shopping lists will appear here.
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
  listContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
  },
  listCard: {
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkIconContainer: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.xs,
    backgroundColor: '#10B98110',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  listInfo: {
    flex: 1,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing['5xl'],
  },
  emptyImage: {
    width: 120,
    height: 120,
    opacity: 0.3,
  },
});
