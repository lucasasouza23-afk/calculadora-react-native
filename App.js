import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function App() {
  const [display, setDisplay] = useState('0');

  const addValue = (value) => {
    if (display === '0' && value !== '.') {
      setDisplay(value);
    } else {
      setDisplay(display + value);
    }
  };

  const clearAll = () => {
    setDisplay('0');
  };

  const deleteLast = () => {
    if (display.length === 1) {
      setDisplay('0');
    } else {
      setDisplay(display.slice(0, -1));
    }
  };

  const calculate = () => {
    try {
      const expression = display.replace(/×/g, '*').replace(/÷/g, '/');

      const result = solveExpression(expression);

      setDisplay(String(result));
    } catch {
      setDisplay('Erro');
    }
  };

  const solveExpression = (expression) => {
    const tokens = expression.match(/(\d+(\.\d+)?)|[+\-*/]/g);

    if (!tokens) return 0;

    const stack = [];
    let currentOp = '+';

    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i];

      if (!isNaN(token)) {
        const num = parseFloat(token);

        switch (currentOp) {
          case '+':
            stack.push(num);
            break;
          case '-':
            stack.push(-num);
            break;
          case '*':
            stack.push(stack.pop() * num);
            break;
          case '/':
            stack.push(stack.pop() / num);
            break;
        }
      } else {
        currentOp = token;
      }
    }

    return stack.reduce((acc, val) => acc + val, 0);
  };

  const buttons = [
    ['AC', 'DEL', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '.', '='],
  ];

  const handlePress = (value) => {
    switch (value) {
      case 'AC':
        clearAll();
        break;

      case 'DEL':
        deleteLast();
        break;

      case '=':
        calculate();
        break;

      default:
        addValue(value);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.displayContainer}>
        <Text style={styles.display}>{display}</Text>
      </View>

      {buttons.map((row, index) => (
        <View key={index} style={styles.row}>
          {row.map((btn) => (
            <TouchableOpacity
              key={btn}
              style={[
                styles.button,
                ['+', '-', '×', '÷', '='].includes(btn) &&
                  styles.operator,
                btn === 'AC' && styles.special,
                btn === 'DEL' && styles.special,
              ]}
              onPress={() => handlePress(btn)}
            >
              <Text style={styles.buttonText}>{btn}</Text>
            </TouchableOpacity>
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'flex-end',
    padding: 10,
  },

  displayContainer: {
    padding: 20,
    alignItems: 'flex-end',
  },

  display: {
    color: '#fff',
    fontSize: 60,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 5,
  },

  button: {
    flex: 1,
    height: 80,
    margin: 4,
    borderRadius: 40,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },

  operator: {
    backgroundColor: '#ff9500',
  },

  special: {
    backgroundColor: '#a5a5a5',
  },

  buttonText: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 'bold',
  },
});