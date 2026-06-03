import { useCallback, useState } from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  Text
} from 'react-native';

import ExpenseItem from '../components/ExpenseItem';
import { getExpenses } from '../database/database';
import { useFocusEffect } from '@react-navigation/native';
import styles from '../styles/styles';

export default function HomeScreen({ navigation }) {
  const [expenses, setExpenses] = useState([]);

  async function loadExpenses() {
    const data = await getExpenses();
    setExpenses(data || []);
  }

  useFocusEffect(
    useCallback(() => {
      loadExpenses();
    }, [])
  );

  const total = expenses.reduce(
    (sum, item) => sum + Number(item.valor),
    0
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Controle de Gastos</Text>
        <Text style={styles.totalText}>Total: R$ {total.toFixed(2)}</Text>
      </View>

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => navigation.navigate('Cadastro')}
      >
        <Text style={styles.buttonText}>Novo Gasto</Text>
      </TouchableOpacity>

      {expenses.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            Nenhum gasto cadastrado ainda.
          </Text>
        </View>
      ) : (
        <FlatList
          data={expenses}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <ExpenseItem item={item} />}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}