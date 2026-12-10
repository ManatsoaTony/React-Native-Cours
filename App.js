import { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function App() {
  const nom = "Rakotobe";
  const numeroCompte = "000123456";
  const soldeInitial = 100000;

  const [montant, setMontant] = useState('');
  const [solde, setSolde] = useState(soldeInitial);
  const [dernier, setDernier] = useState('Aucune opération');

  const deposer = () => {
    const m = Number(montant);
    if (m > 0) {
      setSolde(solde + m);
      setDernier('Dépôt de ' + m + ' Ar');
      setMontant('');
    }
  };

  const retirer = () => {
    const m = Number(montant);
    if (m > 0 && m <= solde) {
      setSolde(solde - m);
      setDernier('Retrait de ' + m + ' Ar');
      setMontant('');
    }
  };

  const reinitialiser = () => {
    setSolde(soldeInitial);
    setDernier('Aucune opération');
    setMontant('');
  };

  return (
    <View>
      {/* Vue 1 : informations du compte */}
      <View>
        <Text>Information du compte</Text>
        <Text>Nom : {nom}</Text>
        <Text>N° de compte : {numeroCompte}</Text>
        <Text>Solde initial : {soldeInitial} Ar</Text>
      </View>

      {/* Vue 2 : opérations */}
      <View>
        <Text>Opérations</Text>
        <TextInput
          placeholder="Montant"
          value={montant}
          onChangeText={setMontant}
          keyboardType="numeric"
        />
        <Button title="Déposer" onPress={deposer} />
        <Button title="Retirer" onPress={retirer} />
      </View>

      {/* Vue 3 : affichage */}
      <View>
        <Text>Solde actuel : {solde} Ar</Text>
        <Text>Dernière opération : {dernier}</Text>
        <Button title="Réinitialiser" onPress={reinitialiser} />
      </View>
    </View>
  );
}