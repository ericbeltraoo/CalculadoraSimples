import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  StatusBar
} from 'react-native';

export default function App() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [resultado, setResultado] = useState(null);

  const validarEntradas = () => {
    if (num1.trim() === '' || num2.trim() === '') {
      Alert.alert('Atenção', 'Digite os números para calcular.');
      return false;
    }
    return true;
  };

  const calcular = (operacao) => {
    if (!validarEntradas()) return;

    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);
    let res = 0;

    switch (operacao) {
      case '+': res = n1 + n2; break;
      case '-': res = n1 - n2; break;
      case '*': res = n1 * n2; break;
      case '/': 
        if (n2 === 0) {
          setResultado('Erro: Divisão por 0');
          return;
        }
        res = n1 / n2; 
        break;
    }
    // Formata para 2 casas decimais se for quebrado
    setResultado(Number.isInteger(res) ? res : res.toFixed(2));
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.card}>
        <Text style={styles.titulo}>Minha Calculadora</Text>
        
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Primeiro Número</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: 10"
            placeholderTextColor="#999"
            keyboardType="numeric"
            value={num1}
            onChangeText={setNum1}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Segundo Número</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: 5"
            placeholderTextColor="#999"
            keyboardType="numeric"
            value={num2}
            onChangeText={setNum2}
          />
        </View>

        <View style={styles.gridBotoes}>
          {['+', '-', '*', '/'].map((op) => (
            <TouchableOpacity 
              key={op} 
              style={styles.botao} 
              onPress={() => calcular(op)}
            >
              <Text style={styles.textBotao}>
                {op === '*' ? '×' : op === '/' ? '÷' : op}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {resultado !== null && (
          <View style={styles.areaResultado}>
            <Text style={styles.labelResultado}>Resultado Final:</Text>
            <Text style={styles.valorResultado}>{resultado}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e272e', // Fundo escuro 
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    width: '100%',
    borderRadius: 20,
    padding: 25,
    elevation: 5, // Sombra leve para Android
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2f3640',
    marginBottom: 25,
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: 15,
    width: '100%',
  },
  label: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 5,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#f5f6fa',
    borderRadius: 10,
    height: 50,
    paddingHorizontal: 15,
    fontSize: 18,
    color: '#2f3640',
    borderWidth: 1,
    borderColor: '#dcdde1',
  },
  gridBotoes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  botao: {
    backgroundColor: '#3498db',
    width: '22%',
    height: 60,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textBotao: {
    fontSize: 28,
    color: '#fff',
    fontWeight: 'bold',
  },
  areaResultado: {
    marginTop: 30,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#f1f2f6',
    alignItems: 'center',
  },
  labelResultado: {
    fontSize: 16,
    color: '#7f8c8d',
  },
  valorResultado: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#2ecc71', // Verde para o resultado
  },
});