import { StatusBar } from 'expo-status-bar';
import { useNavigation, useRoute } from '@react-navigation/native';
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

export default function ProdutoScreenEditar() {

  const navigation = useNavigation();
  const route = useRoute();

  const [id, setId] = useState(null);
  const [nome, setNome] = useState('');
  const [valor, setValor] = useState('');
  const [categoriaId, setCategoriaId] = useState(null);
  const [categorias, setCategorias] = useState([]);

  // 🔥 CARREGA DADOS CORRETAMENTE
  useEffect(() => {

    if (route.params) {
      setId(route.params.Id || route.params.id);
      setNome(route.params.NomeProduto || route.params.nome);
      setValor(String(route.params.Valor || route.params.valor));
      setCategoriaId(route.params.IdCategoria || route.params.idCategoria);
    }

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

    if (!id) {
      Alert.alert('Erro', 'Produto inválido');
      return;
    }

    if (!nome || nome.trim().length < 3) {
      Alert.alert('Atenção', 'Informe o nome do produto');
      return;
    }

    if (!categoriaId) {
      Alert.alert('Atenção', 'Selecione uma categoria');
      return;
    }

    const valorNum = Number(valor);

    if (!valorNum || valorNum <= 0) {
      Alert.alert('Atenção', 'Informe um valor válido');
      return;
    }

    try {

      await API.put(`/produtos/${id}`, {
        idCategoria: Number(categoriaId),
        nome: nome.trim(),
        valor: valorNum,
        caminhoImagem: null
      });

      Alert.alert('Sucesso', 'Produto atualizado com sucesso!');
      navigation.goBack();

    } catch (error) {
      console.log(error);

      Alert.alert(
        'Erro',
        error.response?.data?.message ||
        'Não foi possível atualizar o produto'
      );
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Editar Produto</Text>
      <StatusBar style="auto" />

      {/* ID */}
      <TextInput
        value={id ? String(id) : ''}
        editable={false}
        style={[styles.input, { backgroundColor: '#f2f2f2' }]}
      />

      {/* NOME */}
      <TextInput
        placeholder="Nome do produto"
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />

      {/* VALOR */}
      <TextInput
        placeholder="Valor"
        value={valor}
        keyboardType="numeric"
        onChangeText={(text) => {
          const cleaned = text.replace(/[^0-9.]/g, '');
          setValor(cleaned);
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
              key={cat.Id}
              label={cat.NomeCategoria}
              value={cat.Id}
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