import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import MainTabNavigator from './MainTabNavigator';
import { FloatingActionButton } from '../components/FloatingActionButton';
import { RootStackParamList } from './RootNavigator';

export default function MainTabNavigatorWithFAB() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleCreateList = () => {
    navigation.navigate('CreateList');
  };

  return (
    <View style={styles.container}>
      <MainTabNavigator />
      <FloatingActionButton onPress={handleCreateList} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
