import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.boxesContainer}>
        <View style={[styles.box, { backgroundColor: '#BC8F8F' }]} />
        <View style={[styles.box, { backgroundColor: '#F5DEB3' }]} />
        <View style={[styles.box, { backgroundColor: '#9AD3C2' }]} />
      </View>
      <StatusBar style="auto" />
    </View>
  )
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  box: {
    width: 80,
    height: 80,
  },
});