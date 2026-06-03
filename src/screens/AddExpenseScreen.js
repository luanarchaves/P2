import { useState } from 'react';
import {
  ScrollView,
  TextInput,
  Text,
  TouchableOpacity,
  Alert
} from 'react-native';

import { insertExpense } from '../database/database';
import styles from '../styles/styles';

export default function AddExpenseScreen({
  navigation
}) {
  const [descricao, setDescricao] = useState('');
  const [categoria, setCategoria] = useState('');
  const [valor, setValor] = useState('');
  const [data, setData] = useState('');

  async function salvar() {
    if (!descricao || !categoria || !valor || !data) {
      Alert.alert('Preencha todos os campos');
      return;
    }

    const valorNumero = Number(valor.replace(',', '.'));
    if (Number.isNaN(valorNumero) || valorNumero <= 0) {
      Alert.alert('Valor inválido');
      return;
    }

    await insertExpense({
      descricao,
      categoria,
      valor: valorNumero,
      data
    });

    navigation.goBack();
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.formTitle}>Cadastro de Gasto</Text>

      <TextInput
        style={styles.input}
        placeholder="Descrição"
        placeholderTextColor="#999"
        value={descricao}
        onChangeText={setDescricao}
      />

      <TextInput
        style={styles.input}
        placeholder="Categoria"
        placeholderTextColor="#999"
        value={categoria}
        onChangeText={setCategoria}
      />

      <TextInput
        style={styles.input}
        placeholder="Valor"
        keyboardType="numeric"
        placeholderTextColor="#999"
        value={valor}
        onChangeText={setValor}
      />

      <TextInput
        style={styles.input}
        placeholder="Data (DD/MM/AAAA)"
        placeholderTextColor="#999"
        value={data}
        onChangeText={setData}
      />

      <TouchableOpacity style={styles.primaryButton} onPress={salvar}>
        <Text style={styles.buttonText}>Salvar</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}