import React, { useState, useEffect } from "react";
import { View, StyleSheet, Pressable, Image, RefreshControl } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { Card } from "@/components/Card";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/hooks/useTheme";
import { StorageService } from "@/services/storage";
import { MOCK_MATERIALS } from "@/services/mockData";
import { ShoppingList } from "@/types";
import { Spacing, Typography, BorderRadius, Shadows } from "@/constants/theme";

export function HomeScreen() {
  const [lists, setLists] = useState<ShoppingList[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const { user } = useAuth();
  const { theme: colors } = useTheme();

  useEffect(() => {
    loadLists();
    initializeMaterials();
  }, []);

  const loadLists = async () => {
    const allLists = await StorageService.getLists();
    const userLists = allLists.filter(
      l => l.homeId === user?.homeId && l.status !== 'purchased'
    );
    setLists(userLists);
  };

  const initializeMaterials = async () => {
    const existing = await StorageService.getMaterials();
    if (existing.length === 0) {
      await StorageService.saveMaterials(MOCK_MATERIALS);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadLists();
    setRefreshing(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new':
        return colors.primary;
      case 'in_progress':
        return colors.warning;
      case 'purchased':
        return colors.success;
      default:
        return colors.textSecondary;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'new':
        return 'New List';
      case 'in_progress':
        return 'In Progress';
      case 'purchased':
        return 'Purchased';
      default:
        return status;
    }
  };

  return (
    <ScreenScrollView
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.container}>
        <Card style={styles.householdCard}>
          <View style={styles.cardHeader}>
            <Feather name="home" size={24} color={colors.primary} />
            <ThemedText style={[Typography.h3, { marginLeft: Spacing.sm }]}>
              My Household
            </ThemedText>
          </View>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <ThemedText style={[Typography.h2, { color: colors.primary }]}>
                {lists.length}
              </ThemedText>
              <ThemedText style={[Typography.caption, { color: colors.textSecondary }]}>
                Active Lists
              </ThemedText>
            </View>
            <View style={styles.statItem}>
              <ThemedText style={[Typography.h2, { color: colors.secondary }]}>
                1
              </ThemedText>
              <ThemedText style={[Typography.caption, { color: colors.textSecondary }]}>
                Members
              </ThemedText>
            </View>
          </View>
        </Card>

        {user?.role === 'main' && (
          <Card style={styles.inviteCard}>
            <View style={styles.inviteContent}>
              <Feather name="user-plus" size={20} color={colors.primary} />
              <ThemedText style={[Typography.body, { marginLeft: Spacing.sm, flex: 1 }]}>
                Invite family members to your household
              </ThemedText>
              <Feather name="chevron-right" size={20} color={colors.textSecondary} />
            </View>
          </Card>
        )}

        <View style={styles.sectionHeader}>
          <ThemedText style={Typography.h3}>Active Lists</ThemedText>
        </View>

        {lists.length === 0 ? (
          <View style={styles.emptyState}>
            <Image
              source={require('../assets/images/icon.png')}
              style={styles.emptyImage}
            />
            <ThemedText style={[Typography.body, { color: colors.textSecondary, textAlign: 'center', marginTop: Spacing.lg }]}>
              No active shopping lists.{'\n'}Tap the + button to create one.
            </ThemedText>
          </View>
        ) : (
          lists.map((list) => (
            <Card key={list.id} style={styles.listCard}>
              <View style={styles.listHeader}>
                <ThemedText style={Typography.h3}>{list.name}</ThemedText>
                <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(list.status)}20` }]}>
                  <ThemedText style={[Typography.small, { color: getStatusColor(list.status), fontWeight: '600' }]}>
                    {getStatusText(list.status)}
                  </ThemedText>
                </View>
              </View>
              <ThemedText style={[Typography.caption, { color: colors.textSecondary, marginTop: Spacing.xs }]}>
                {list.items.length} items • Created {new Date(list.createdAt).toLocaleDateString()}
              </ThemedText>
            </Card>
          ))
        )}
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.xl,
  },
  householdCard: {
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing['2xl'],
  },
  statItem: {
    alignItems: 'center',
  },
  inviteCard: {
    padding: Spacing.md,
    marginBottom: Spacing.lg,
  },
  inviteContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionHeader: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.md,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing['4xl'],
  },
  emptyImage: {
    width: 120,
    height: 120,
    opacity: 0.3,
  },
  listCard: {
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.xs / 2,
  },
});
