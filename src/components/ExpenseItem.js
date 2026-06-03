import { View, Text } from 'react-native';
import styles from '../styles/styles';

export default function ExpenseItem({ item }) {
  return (
    <View style={styles.card}>
      <Text style={styles.itemDescription}>{item.descricao}</Text>
      <Text style={styles.itemText}>Categoria: {item.categoria}</Text>
      <Text style={styles.itemText}>Valor: R$ {Number(item.valor).toFixed(2)}</Text>
      <Text style={styles.itemText}>Data: {item.data}</Text>
    </View>
  );
}