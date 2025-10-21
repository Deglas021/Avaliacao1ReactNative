import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, TextInput, TouchableOpacity, Text } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { Slider } from 'react-native-elements';


export default function CampoFormulario() {
    const [nome, setNome] = React.useState('');
    const [idade, setIdade] = React.useState('');
    const [valor, setValor] = React.useState(0); 
    const [sexo, setSexo] = React.useState('');
    
    function enviarDados() {
       alert(`Nome: ${nome}\nIdade: ${idade}\nSexo: ${sexo} \nLimite: ${valor}`);
    }

  return (
    <View style={styles.container}>
        <TextInput
            value={nome}
            onChangeText={setNome}
            style={styles.input}
            placeholder="Digite seu nome"
            autoCapitalize='words'
            placeholderTextColor="#94a3b8"
        />
        <TextInput
            value={idade}
            onChangeText={setIdade}
            style={[styles.input , { marginTop: 10 }]}
            placeholder="Digite sua idade"
            keyboardType="numeric"
            placeholderTextColor="#94a3b8"
        />
        <View style={styles.pickerContainer}>
        <Text style={styles.pickerLabel}>Selecione seu sexo:</Text>
        <Picker 
        selectedValue={sexo}
        onValueChange={(itemValue) => setSexo(itemValue)}
        style={styles.picker}
        dropdownIconColor='#475569'
        >
            <Picker.Item key={1} label="Masculino" value="masculino" />
            <Picker.Item key={2} label="Feminino" value="feminino" />
            <Picker.Item key={3} label="Outro" value="outro" />
        </Picker>
        </View>


        <TouchableOpacity style={styles.botao} onPress={enviarDados} activeOpacity={0.8}>
            <Text style={styles.textoBotao}>Cadastrar</Text>
        </TouchableOpacity>
        
        <View style={styles.pickerContainer}>
        <Text style={styles.pickerLabel}>Selecione o limite do cartão:</Text>
        <Slider
        value={valor}
        onValueChange={setValor}
        minimumValue={0}
        maximumValue={5000}
        step={50}
        minimumTrackTintColor='#2563eb'
        maximumTrackTintColor='#e2e8f0'
        />

        <Text style= {styles.miniLabel}>Limite selecionado: R$ {valor}</Text>
        </View>



      
      <StatusBar style="light"/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f1f5f9',
  },
  input: {
    width: 260,
    height: 45,
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#cbd5e1', // cinza claro
    fontSize: 16,
    color: '#1e293b',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 1,
  },
  textoBotao: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  botao: {
    backgroundColor: '#3b82f6', // azul forte
    fontSize: 16,
    fontWeight: 'bold',
    paddingVertical: 12,
    paddingHorizontal: 25,
  },
  pickerContainer: {
    width: "100%",
    backgroundColor: '#fff',
    marginTop: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e6eef8',
    overflow: 'hidden',
  },
  pickerLabel: {
    paddingHorizontal: 14,
    paddingTop: 10,
    color: '#475569',
    fontSize: 13,
    fontWeight: '600',
    paddingBottom: 6,
  },
  picker: {
    width: '100%',
    height: 44,
    color: '#0f172a',
  },
  botao: {
    backgroundColor: '#2563eb', // azul forte
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 18,
    marginLeft:12 ,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoBotao: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
  miniLabel: {
    width: 36,
    textAlign: 'center',
    color: '#64748b',
    fontSize: 12,
  },

});
