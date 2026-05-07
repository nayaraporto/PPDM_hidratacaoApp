import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';

export default function App() {
  const [agua, setAgua] = useState<number>(0);
  const [darkMode, setDarkMode] = useState<boolean>(false);

  const metaDiaria: number = 2000;
  const metaAtingida: boolean = agua >= metaDiaria;

  function adicionarAgua(): void {
    setAgua(agua + 250);
  }

  function removerAgua(): void {
    if (agua >= 250) {
      setAgua(agua - 250);
    }
  }

  function resetarAgua(): void {
    setAgua(0);
  }

  return (
    <SafeAreaView
      style={[
        styles.container,
        metaAtingida
          ? styles.metaContainer
          : darkMode
            ? styles.darkContainer
            : styles.lightContainer
      ]}
    >
      <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} />

      <Text style={[styles.titulo, darkMode ? styles.darkText : styles.lightText]}>
        Controle de Água
      </Text>

      <Text style={[styles.valor, darkMode ? styles.darkText : styles.lightText]}>
        {agua} ml
      </Text>

      {metaAtingida && (
        <Text style={styles.parabens}>🎉 Meta atingida!</Text>
      )}

      <View style={styles.buttonGroup}>
        

        <TouchableOpacity 
          style={[styles.botao, { backgroundColor: darkMode ? '#4CC9F0' : '#4361EE' }]} 
          onPress={adicionarAgua}
        >
          <Text style={styles.textoBotao}>Beber Água</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.botao, { backgroundColor: darkMode ? '#F72585' : '#B5179E' }]} 
          onPress={removerAgua}
        >
          <Text style={styles.textoBotao}>Remover Água</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.botao, { backgroundColor: darkMode ? '#FFD166' : '#5A189A' }]} 
          onPress={() => setDarkMode(!darkMode)}
        >
          <Text style={[styles.textoBotao, { color: darkMode ? '#000' : '#bc90f2' }]}>Trocar Tema</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.botao, { backgroundColor: '#c73131' }]} 
          onPress={resetarAgua}
        >
          <Text style={styles.textoBotao}>Resetar Tudo</Text>
        </TouchableOpacity>

      </View>
      
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 15,
  },
  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
  },
  valor: {
    fontSize: 40,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  parabens: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 10,
  },
  buttonGroup: {
    width: '100%',
    alignItems: 'center',
    gap: 10,
  },
  botao: {
    width: '70%',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  
  metaContainer: { backgroundColor: '#34C759' },
  darkContainer: { backgroundColor: '#b06bed' },
  lightContainer: { backgroundColor: '#e5affa' },
  
  darkText: { color: '#FFFFFF' },
  lightText: { color: '#000000' }
});