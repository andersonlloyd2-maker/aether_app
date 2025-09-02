// === App.js — Aether Mobile Brain Interface ===

import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, Button, ScrollView, Alert } from 'react-native';
import * as Speech from 'expo-speech';

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [errorMode, setErrorMode] = useState(false);

  useEffect(() => {
    Speech.speak("Aether Mobile is online.");
  }, []);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: 'You', text: input };
    const aiMessage = await getAetherReply(input);

    setMessages([...messages, userMessage, { sender: 'Aether', text: aiMessage }]);
    Speech.speak(aiMessage);
    setInput('');
  };

  const getAetherReply = async (text) => {
    try {
      const res = await fetch('http://localhost:4444/stream-mobile-thought', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: text })
      });
      const data = await res.text();
      if (!data || data.includes('[Fallback]')) throw new Error('Invalid');
      setErrorMode(false);
      return data;
    } catch (err) {
      console.warn('[Fallback Triggered] Using local echo.');
      setErrorMode(true);
      return `[Offline Echo] You said: "${text}"`;
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Aether Mobile</Text>
      <ScrollView style={styles.chatBox}>
        {messages.map((msg, index) => (
          <Text key={index} style={msg.sender === 'You' ? styles.user : styles.aether}>
            {msg.sender}: {msg.text}
          </Text>
        ))}
        {errorMode && (
          <Text style={styles.error}>⚠️ Offline Mode: Aether is using fallback memory</Text>
        )}
      </ScrollView>
      <TextInput
        style={styles.input}
        value={input}
        onChangeText={setInput}
        placeholder="Type here..."
        placeholderTextColor="#ccc"
      />
      <Button title="Send" onPress={handleSend} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    padding: 20,
    paddingTop: 50
  },
  title: {
    fontSize: 28,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20
  },
  chatBox: {
    flex: 1,
    marginBottom: 10
  },
  user: {
    color: '#90caf9',
    fontSize: 16,
    marginBottom: 4
  },
  aether: {
    color: '#ffcc80',
    fontSize: 16,
    marginBottom: 4
  },
  error: {
    color: '#e74c3c',
    fontStyle: 'italic',
    fontSize: 14,
    marginTop: 6,
    textAlign: 'center'
  },
  input: {
    height: 40,
    backgroundColor: '#222',
    color: '#fff',
    paddingHorizontal: 10,
    marginBottom: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#555'
  }
});
