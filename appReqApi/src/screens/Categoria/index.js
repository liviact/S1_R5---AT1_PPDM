import { StatusBar } from 'expo-status-bar';
import { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  Alert
} from 'react-native';

import { useNavigation, useFocusEffect } from '@react-navigation/native';
import API from '../../api/api';

export default function CategoriaScreen() {

  const navigation = useNavigation();
  const [categorias, setCategorias] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  // 📌 LISTAR CATEGORIAS
  async function loadData() {
    try {
      const response = await API.get('/categorias');
      setCategorias(response.data.result);
    } catch (error) {
      console.log(error);
      Alert.alert('Erro', 'Não foi possível carregar categorias');
    }
  }

  // 📌 DELETAR CATEGORIA (CORRIGIDO)
  async function deletarCategoria(id) {

    const idNumber = Number(id);

    if (!idNumber || idNumber <= 0) {
      Alert.alert('Atenção', 'ID da categoria inválido');
      return;
    }

    Alert.alert(
      'Confirmação',
      'Deseja realmente excluir esta categoria?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {

              await API.delete(`/categorias/${idNumber}`);

              await loadData();

              Alert.alert('Sucesso', 'Categoria excluída com sucesso!');

            } catch (error) {
              console.log(error);

              Alert.alert(
                'Erro',
                error.response?.data?.message ||
                'Não foi possível excluir a categoria'
              );
            }
          }
        }
      ]
    );
  }

  // 📌 EDITAR CATEGORIA
  function editarCategoria(item) {
    navigation.navigate('CategoriaScreenEditar', item);
  }

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.titleScreen}>Gestão de categorias</Text>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('CategoriaScreenIncluir')}
        >
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      {/* LISTA */}
      <FlatList
        data={categorias}
        keyExtractor={(item) => String(item.Id)}
        renderItem={({ item }) => (

          <View style={styles.card}>
            <View style={styles.sideBar} />

            <View style={styles.conteudo}>

              <Text style={styles.title}>ID: {item.Id}</Text>
              <Text style={styles.title}>
                Categoria: {item.Nome}
              </Text>

              {/* BOTÕES */}
              <View style={styles.actions}>

                <TouchableOpacity
                  style={[styles.iconButton, { backgroundColor: "#E3F2FD" }]}
                  onPress={() => editarCategoria(item)}
                >
                  <Text>✏️ Editar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.iconButton, { backgroundColor: "#FFEBEE" }]}
                  onPress={() => deletarCategoria(item.Id)}
                >
                  <Text>🗑️ Excluir</Text>
                </TouchableOpacity>

              </View>

            </View>
          </View>

        )}
      />
    </View>
  );
}

// ESTILOS
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    alignItems: "center"
  },

  titleScreen: {
    fontSize: 18,
    fontWeight: "bold"
  },

  addButton: {
    backgroundColor: "#4CAF50",
    padding: 10,
    borderRadius: 20
  },

  addButtonText: {
    color: "#fff",
    fontSize: 18
  },

  card: {
    flexDirection: 'row',
    margin: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 3,
    overflow: 'hidden'
  },

  sideBar: {
    width: 5,
    backgroundColor: "#FF9800"
  },

  conteudo: {
    flex: 1,
    padding: 10
  },

  title: {
    fontSize: 14,
    fontWeight: "600"
  },

  actions: {
    flexDirection: "row",
    marginTop: 10,
    gap: 10
  },

  iconButton: {
    padding: 10,
    borderRadius: 6
  }
});