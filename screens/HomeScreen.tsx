import React, { useState, useEffect } from "react";
import { View, StyleSheet, Pressable, Image, RefreshControl, TextInput, Alert } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/hooks/useTheme";
import { StorageService } from "@/services/storage";
import { sharingService } from "@/services/sharing";
import { ShoppingList } from "@/types";
import { Spacing, Typography, BorderRadius, Colors } from "@/constants/theme";

export function HomeScreen() {
  const [lists, setLists] = useState<ShoppingList[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const { user, household, refreshHousehold } = useAuth();
  const { theme: colors } = useTheme();

  useEffect(() => {
    loadLists();
  }, [user?.homeId]);

  const loadLists = async () => {
    if (!user?.homeId) return;
    const allLists = await StorageService.getLists();
    const userLists = allLists.filter(
      l => l.homeId === user.homeId && l.status !== 'purchased'
    );
    setLists(userLists);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadLists();
    await refreshHousehold();
    setRefreshing(false);
  };

  const handleShareInviteCode = async () => {
    if (!household) return;
    
    try {
      await sharingService.shareInviteCode(household.inviteCode, household.name);
    } catch (error) {
      Alert.alert(
        'Share Invite Code',
        `Invite Code: ${household.inviteCode}\n\nShare this code with family members to invite them to your household.`
      );
    }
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
              {household?.name || 'My Household'}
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
                {household?.members.length || 0}
              </ThemedText>
              <ThemedText style={[Typography.caption, { color: colors.textSecondary }]}>
                Members
              </ThemedText>
            </View>
          </View>
        </Card>

        {user?.role === 'main' && household && (
          <Pressable onPress={handleShareInviteCode}>
            <Card style={styles.inviteCard}>
              <View style={styles.inviteContent}>
                <Feather name="user-plus" size={20} color={colors.primary} />
                <View style={{ flex: 1, marginLeft: Spacing.sm }}>
                  <ThemedText style={Typography.body}>
                    Invite family members
                  </ThemedText>
                  <ThemedText style={[Typography.small, { color: colors.textSecondary, marginTop: Spacing.xs }]}>
                    Code: {household.inviteCode}
                  </ThemedText>
                </View>
                <Feather name="share-2" size={20} color={colors.primary} />
              </View>
            </Card>
          </Pressable>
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
