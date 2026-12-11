import { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function App() {
  const [nom, setNom] = useState('');
  const [math, setMath] = useState('');
  const [prenom, setPrenom] = useState('');
  const [react, setReact] = useState('');
  const [devops, setDevops] = useState('');
  const [moyenne, setMoyenne] = useState(0);
  const [affiche, setAffiche] = useState(false);
  const calculer = () => {
    const total = Number(math) + Number(react) + Number(devops);
    setMoyenne(total / 3);
  };



  return (
    <View>

      <View>
        <Text>Informations</Text>
        <Text>Nom :</Text>
        <TextInput placeholder="Entrez le nom" value={nom} onChangeText={setNom} />
        <Text>Prénom :</Text>
        <TextInput placeholder="Entrez le prénom" value={prenom} onChangeText={setPrenom} />
      </View>

      {/* Vue 2 : notes */}
      <View>
        <Text>Notes</Text>
        <Text>Note math :</Text>
        <TextInput placeholder="Note math" value={math} onChangeText={setMath} keyboardType="numeric" />
        <Text>Note react :</Text>
        <TextInput placeholder="Note react" value={react} onChangeText={setReact} keyboardType="numeric" />
        <Text>Note devops :</Text>
        <TextInput placeholder="Note devops" value={devops} onChangeText={setDevops} keyboardType="numeric" />
      </View>

      {/* Vue 3 : résultat */}
      <View>
        <Text>Résultat</Text>
        <Button title="Calculer" onPress={calculer} />
        <Button title="Afficher" onPress={() => setAffiche(true)} />
        {affiche && (
          <View>
            <Text>Étudiant : {nom} {prenom}</Text>
            <Text>Moyenne : {moyenne.toFixed(2)}</Text>
            <Text>{moyenne >= 10 ? 'Admis' : 'Non admis'}</Text>
          </View>
        )}
      </View>
    </View>
  );
}