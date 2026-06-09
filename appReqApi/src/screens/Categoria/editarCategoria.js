import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert
} from 'react-native';

import { useNavigation } from '@react-navigation/native';
import API from '../../api/api';

export default function CategoriaScreenEditar() {

  const navigation = useNavigation();

  const [idCategoria, setIdCategoria] = useState('');
  const [nomeCategoria, setNomeCategoria] = useState('');

  async function salvar() {

    // valida ID digitado
    if (!idCategoria || Number(idCategoria) <= 0) {
      Alert.alert('Atenção', 'Informe o ID da categoria que deseja editar');
      return;
    }

    // valida nome
    if (!nomeCategoria || nomeCategoria.trim().length < 3) {
      Alert.alert('Atenção', 'Informe um nome válido');
      return;
    }

    try {

      await API.put(`/categorias/${idCategoria}`, {
        nome: nomeCategoria,
        descricao: 'Categoria alterada pelo aplicativo'
      });

      Alert.alert('Sucesso', 'Categoria atualizada com sucesso!');

      navigation.goBack();

    } catch (error) {

      console.log(error);

      Alert.alert(
        'Erro',
        error.response?.data?.message ||
        'Não foi possível atualizar a categoria'
      );
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Editar Categoria</Text>

      <StatusBar style="auto" />

      {/* ID DIGITADO PELO USUÁRIO */}
      <TextInput
        placeholder="Digite o ID da categoria"
        value={idCategoria}
        onChangeText={setIdCategoria}
        keyboardType="numeric"
        style={styles.input}
      />

      {/* NOVO NOME */}
      <TextInput
        placeholder="Digite o novo nome da categoria"
        value={nomeCategoria}
        onChangeText={setNomeCategoria}
        style={styles.input}
      />

      {/* BOTÕES */}
      <View style={styles.actions}>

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

  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },

  button: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    marginLeft: 8,
  },

  cancelButton: {
    backgroundColor: '#eee',
  },

  saveButton: {
    backgroundColor: '#4CAF50',
  },
});