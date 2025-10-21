import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Text } from 'react-native';
import CampoFormulario from './src/CampoFormulario';

export default function App() {


  return (
    <View style={styles.container}>
      <StatusBar style="light" />


      <View style={styles.cabecalho}>
        <Text style={styles.titulo}>Formulário de Cadastro</Text>
      </View>
      
      <View style={styles.formulario}>
        <CampoFormulario />
      </View>

      

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cabecalho: {
    backgroundColor: '#3b82f6', // azul forte
    width: '100%',
    paddingVertical: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  titulo: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  formulario: {
    backgroundColor: '#f8fafc', // fundo branco-acinzentado do formulário
    marginTop: 30,
    padding: 20,
    borderRadius: 15,
    width: '85%',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 5, // sombra no Android
  },
});
