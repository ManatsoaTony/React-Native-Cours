import { useState } from 'react';
import { View, Text, TextInput } from 'react-native';

export default function App() {
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');

  return (
    <View>
      <Text>Nom</Text>
      <TextInput placeholder="Entrez le nom" value={nom} onChangeText={setNom} />

      <Text>Prénom</Text>
      <TextInput placeholder="Entrez le prénom" value={prenom} onChangeText={setPrenom} />

      <Text>{nom} {prenom}</Text>
    </View>
  );
}