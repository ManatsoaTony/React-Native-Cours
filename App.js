import { Text, View, TextInput, Button, Image } from 'react-native';

export default function App() {
  return (
    <View>
      <Text style={{ fontSize: 30, fontWeight: 'bold', marginBottom: 10, marginTop: 20, color: '#56f084' }}>Fiche étudiant</Text>

      <Image
        source={{ uri: 'https://i.pravatar.cc/150' }}
        style={{ width: 150, height: 150}}
      />

      
      <TextInput placeholder="Entrez le nom" />

      <TextInput placeholder="Entrez le prénom" />

      <TextInput placeholder="Entrez la filière" />

      <Button title="Envoyer" onPress={() => {}} />
    </View>
  );
}