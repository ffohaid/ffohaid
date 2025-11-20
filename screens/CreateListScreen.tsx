import React, { useState } from 'react';
import { View, StyleSheet, TextInput, Pressable, Alert, FlatList } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenKeyboardAwareScrollView } from '../components/ScreenKeyboardAwareScrollView';
import { ThemedText } from '../components/ThemedText';
import { Card } from '../components/Card';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../hooks/useTheme';
import { StorageService } from '../services/storage';
import { ShoppingList, ListItem } from '../types';
import { Spacing, Typography, BorderRadius } from '../constants/theme';
import { RootStackParamList } from '../navigation/RootNavigator';

type CreateListScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'CreateList'>;
};

export function CreateListScreen({ navigation }: CreateListScreenProps) {
  const [listName, setListName] = useState('');
  const [items, setItems] = useState<ListItem[]>([]);
  const { user } = useAuth();
  const { theme: colors } = useTheme();

  const handleSave = async () => {
    if (!listName.trim()) {
      Alert.alert('Error', 'Please enter a list name');
      return;
    }

    if (items.length === 0) {
      Alert.alert('Error', 'Please add at least one item to the list');
      return;
    }

    const newList: ShoppingList = {
      id: `list_${Date.now()}`,
      name: listName,
      homeId: user!.homeId,
      creatorId: user!.id,
      items,
      status: 'new',
      recipientIds: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    try {
      await StorageService.saveList(newList);
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to save list. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      <View style={[styles.header, { borderBottomColor: colors.border, backgroundColor: colors.cardBackground }]}>
        <Pressable onPress={() => navigation.goBack()} style={styles.headerButton}>
          <ThemedText style={[Typography.body, { color: colors.primary }]}>
            Cancel
          </ThemedText>
        </Pressable>
        <ThemedText style={Typography.h3}>New List</ThemedText>
        <Pressable onPress={handleSave} style={styles.headerButton}>
          <ThemedText style={[Typography.body, { color: colors.primary, fontWeight: '600' }]}>
            Save
          </ThemedText>
        </Pressable>
      </View>

      <ScreenKeyboardAwareScrollView>
        <View style={styles.content}>
          <View style={styles.inputGroup}>
            <ThemedText style={[Typography.caption, { color: colors.textSecondary, marginBottom: Spacing.xs }]}>
              List Name
            </ThemedText>
            <TextInput
              style={[styles.input, { borderColor: colors.border, color: colors.text, backgroundColor: colors.cardBackground }]}
              placeholder="e.g., Weekly Groceries"
              placeholderTextColor={colors.textSecondary}
              value={listName}
              onChangeText={setListName}
              autoFocus
            />
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <ThemedText style={Typography.h3}>Items</ThemedText>
              <Pressable style={[styles.addButton, { backgroundColor: colors.primary }]}>
                <Feather name="plus" size={16} color="#FFFFFF" />
                <ThemedText style={[Typography.caption, { color: '#FFFFFF', marginLeft: Spacing.xs }]}>
                  Add Item
                </ThemedText>
              </Pressable>
            </View>

            {items.length === 0 ? (
              <Card style={styles.emptyCard}>
                <ThemedText style={[Typography.body, { color: colors.textSecondary, textAlign: 'center' }]}>
                  No items added yet.{'\n'}Tap "Add Item" to browse materials.
                </ThemedText>
              </Card>
            ) : (
              items.map((item, index) => (
                <Card key={index} style={styles.itemCard}>
                  <View style={styles.itemContent}>
                    <ThemedText style={Typography.body}>Item {index + 1}</ThemedText>
                    <Pressable>
                      <Feather name="x" size={20} color={colors.error} />
                    </Pressable>
                  </View>
                </Card>
              ))
            )}
          </View>
        </View>
      </ScreenKeyboardAwareScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
  },
  headerButton: {
    minWidth: 70,
  },
  content: {
    padding: Spacing.xl,
  },
  inputGroup: {
    marginBottom: Spacing.lg,
  },
  input: {
    height: Spacing.inputHeight,
    borderWidth: 1,
    borderRadius: BorderRadius.xs,
    paddingHorizontal: Spacing.md,
    fontSize: Typography.body.fontSize,
  },
  section: {
    marginTop: Spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.xs,
  },
  emptyCard: {
    padding: Spacing['3xl'],
  },
  itemCard: {
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  itemContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
