import { ScrollView, Text, View, StyleSheet } from 'react-native';
import pontosDescarte from '../../src/data/pontosDescarte';


export default function Explore() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Pontos de Descarte</Text>

      {pontosDescarte.map((ponto) => (
        <View key={ponto.id} style={styles.card}>
          <Text style={styles.nome}>{ponto.nome}</Text>
          <Text style={styles.endereco}>{ponto.endereco}</Text>
          <Text style={styles.aceita}>
            Aceita: {ponto.aceita}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#D9F5C7',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 15,
    marginTop: 20,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 3,
  },
  nome: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  endereco: {
    marginTop: 5,
    color: '#555',
  },
  aceita: {
    marginTop: 5,
    fontStyle: 'italic',
  },
});

