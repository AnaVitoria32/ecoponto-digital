import { ScrollView, Text, View, StyleSheet } from 'react-native';

export default function Reciclagem() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Reciclagem Eletrônica</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>O que é lixo eletrônico?</Text>
        <Text style={styles.cardText}>
          Lixo eletrônico são equipamentos eletroeletrônicos descartados,
          como celulares, computadores, pilhas e cabos.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Por que reciclar?</Text>
        <Text style={styles.cardText}>
          O descarte incorreto pode causar poluição do solo e da água,
          além de riscos à saúde humana.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Quais materiais eletrônicos são descartáveis?</Text>
        <Text style={styles.cardText}>
          Os materiais eletrônicos que podem ser descartados são: baterias, celulares, computadores, cabos e entre outros.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Benefícios da reciclagem</Text>
        <Text style={styles.cardText}>
          Reduz impactos ambientais, economiza recursos naturais e
          contribui para um futuro sustentável.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#D9F5C7',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 15,
    paddingTop: 20,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 3, // sombra Android
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 5,
  },
  cardText: {
    fontSize: 16,
    color: '#333',
  },
});


