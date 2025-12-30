import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProfileCard from './components/ProfileCard';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Profile App</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <ProfileCard 
          name="Ada Lovelace" 
          role="Mathematician" 
          imageSource={require('./assets/ada.jpg')} 
        />
        <ProfileCard 
          name="Grace Hopper" 
          role="Computer Scientist" 
          imageSource={require('./assets/grace.png')} 
        />
        <ProfileCard 
          name="Hedy Lamarr" 
          role="Inventor" 
          imageSource={require('./assets/hedy.jpg')} 
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
  },
  header: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  scrollContainer: {
    padding: 20,
  },
});

