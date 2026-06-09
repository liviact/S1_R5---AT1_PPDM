import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert
} from 'react-native';

import { Picker } from '@react-native-picker/picker';

import API from '../../api/api';

export default function ProdutoScreenIncluir() {

  const navigation = useNavigation();

  const [nomeProduto, setNomeProduto] = useState('');
  const [valorProduto, setValorProduto] = useState('');
  const [categorias, setCategorias] = useState([]);
  const [categoriaId, setCategoriaId] = useState(null);

  // carrega categorias
  useEffect(() => {
    loadCategorias();
  }, []);

  async function loadCategorias() {
    try {
      const response = await API.get('/categorias');
      setCategorias(response.data.result || []);
    } catch (error) {
      console.log(error);
      Alert.alert('Erro', 'Não foi possível carregar categorias');
    }
  }

  async function salvar() {

    // validações
    if (!nomeProduto || nomeProduto.trim().length < 3) {
      Alert.alert('Atenção', 'Informe o nome do produto');
      return;
    }

    if (!categoriaId) {
      Alert.alert('Atenção', 'Selecione uma categoria');
      return;
    }

    const valor = Number(valorProduto);

    if (!valor || valor <= 0) {
      Alert.alert('Atenção', 'Informe um valor válido');
      return;
    }

    try {

      await API.post('/produtos', {
        idCategoria: categoriaId,
        nome: nomeProduto.trim(),
        valor: valor
      });

      Alert.alert('Sucesso', 'Produto cadastrado com sucesso!');

      navigation.goBack();

    } catch (error) {

      console.log(error);

      Alert.alert(
        'Erro',
        error.response?.data?.message ||
        'Não foi possível cadastrar o produto'
      );
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Incluir Produto</Text>
      <StatusBar style="auto" />

      {/* NOME */}
      <TextInput
        placeholder="Nome do produto"
        value={nomeProduto}
        onChangeText={setNomeProduto}
        style={styles.input}
      />

      {/* VALOR */}
      <TextInput
        placeholder="Valor do produto"
        value={valorProduto}
        keyboardType="numeric"
        onChangeText={(text) => {
          const cleaned = text.replace(/[^0-9.]/g, '');
          setValorProduto(cleaned);
        }}
        style={styles.input}
      />

      {/* CATEGORIA */}
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={categoriaId}
          onValueChange={(value) => setCategoriaId(value)}
        >
          <Picker.Item label="Selecione uma categoria" value={null} />

          {categorias.map((cat) => (
            <Picker.Item
              key={cat.id}
              label={cat.nome}
              value={cat.id}
            />
          ))}

        </Picker>
      </View>

      {/* BOTÕES */}
      <TouchableOpacity
        style={[styles.button, styles.cancelButton]}
        onPress={() => navigation.goBack()}
      >
        <Text>Cancelar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.saveButton]}
        onPress={salvar}
      >
        <Text style={{ color: '#fff' }}>Salvar</Text>
      </TouchableOpacity>

    </View>
  );
}

// ESTILOS
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
  },

  titulo: {
    marginTop: 25,
    marginBottom: 25,
    fontSize: 18,
    fontWeight: 'bold'
  },

  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 10,
    marginBottom: 16,
    width: '95%',
  },

  pickerContainer: {
    width: '95%',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    marginBottom: 16,
  },

  button: {
    width: '95%',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10
  },

  cancelButton: {
    backgroundColor: '#eee',
  },

  saveButton: {
    backgroundColor: '#4CAF50',
  }
});