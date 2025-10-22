import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

export default function App() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [resultado, setResultado] = useState('');

  const validarEntradas = () => {
    if (num1.trim() === '' || num2.trim() === '') {
      Alert.alert('Erro', 'Por favor, preencha os dois números.');
      return false;
    }
    return true;
  };

  const soma = () => {
    if (!validarEntradas()) return;
    const res = parseFloat(num1) + parseFloat(num2);
    setResultado(`Resultado: ${res}`);
  };

  const subtracao = () => {
    if (!validarEntradas()) return;
    const res = parseFloat(num1) - parseFloat(num2);
    setResultado(`Resultado: ${res}`);
  };

  const multiplicacao = () => {
    if (!validarEntradas()) return;
    const res = parseFloat(num1) * parseFloat(num2);
    setResultado(`Resultado: ${res}`);
  };

  const divisao = () => {
    if (!validarEntradas()) return;
    if (parseFloat(num2) === 0) {
      setResultado('Não é possível dividir por zero');
      return;
    }
    const res = parseFloat(num1) / parseFloat(num2);
    setResultado(`Resultado: ${res}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Calculadora Simples</Text>

      <TextInput
        style={styles.input}
        placeholder="Número 1"
        keyboardType="numeric"
        value={num1}
        onChangeText={setNum1}
      />

      <TextInput
        style={styles.input}
        placeholder="Número 2"
        keyboardType="numeric"
        value={num2}
        onChangeText={setNum2}
      />

      <View style={styles.botoesContainer}>
        <TouchableOpacity style={styles.botao} onPress={soma}>
          <Text style={styles.textBotao}>➕</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botao} onPress={subtracao}>
          <Text style={styles.textBotao}>➖</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botao} onPress={multiplicacao}>
          <Text style={styles.textBotao}>✖️</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botao} onPress={divisao}>
          <Text style={styles.textBotao}>➗</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.resultado}>{resultado}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  input: {
    borderWidth: 1,
    borderColor: '#555',
    borderRadius: 8,
    width: '80%',
    height: 50,
    fontSize: 20,
    paddingHorizontal: 10,
    marginBottom: 20,
    textAlign: 'center',
  },
  botoesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    marginBottom: 30,
  },
  botao: {
    backgroundColor: '#4682B4',
    padding: 15,
    borderRadius: 8,
    width: 60,
    alignItems: 'center',
  },
  textBotao: {
    fontSize: 24,
    color: '#fff',
  },
  resultado: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});
