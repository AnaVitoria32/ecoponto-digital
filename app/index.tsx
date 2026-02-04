import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/ecoponto.png')}
        style={styles.image}
        resizeMode="contain"
      />

      <Text style={styles.title}>Ecoponto Digital</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.replace('/explore')}
      >
        <Text style={styles.buttonText}>Explorar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#D9F5C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: 260,
    height: 360,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 20,
    color: '#2E7D32',
  },
  button: {
    marginTop: 30,
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

