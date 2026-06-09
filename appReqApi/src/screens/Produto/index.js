import { StatusBar } from 'expo-status-bar';
import { useState, useCallback } from 'react';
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

export default function ProdutoScreen() {

  const navigation = useNavigation();
  const [produtos, setProdutos] = useState([]);

  // CARREGA SEMPRE QUE ENTRA NA TELA
  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  // BUSCAR PRODUTOS
  async function loadData() {
    try {
      const response = await API.get('/produtos');

      console.log("PRODUTOS:", response.data);

      setProdutos(response.data.result || response.data);

    } catch (error) {
      console.log(error);
      Alert.alert('Erro', 'Não foi possível carregar produtos');
    }
  }

  // EXCLUIR PRODUTO
  async function handleDelete(id) {

    console.log("DELETE ID:", id);

    if (!id || id <= 0) {
      Alert.alert('Erro', 'ID inválido');
      return;
    }

    Alert.alert(
      'Excluir',
      'Deseja realmente excluir este produto?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              await API.delete(`/produtos/${id}`);
              await loadData();

              Alert.alert('Sucesso', 'Produto excluído!');
            } catch (error) {
              console.log(error);
              Alert.alert('Erro', 'Falha ao excluir produto');
            }
          }
        }
      ]
    );
  }

  // EDITAR PRODUTO
  function openEdit(item) {

    console.log("EDIT CLICK:", item);

    navigation.navigate('ProdutoScreenEditar', {
      id: item.Id,
      nome: item.NomeProduto,
      valor: item.Valor,
      idCategoria: item.idCategoria
    });
  }

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Produtos</Text>

        <TouchableOpacity
          style={styles.btnAdd}
          onPress={() => navigation.navigate('ProdutoScreenIncluir')}
        >
          <Text style={{ color: '#fff', fontWeight: 'bold' }}>+ Novo</Text>
        </TouchableOpacity>
      </View>

      {/* LISTA */}
      <FlatList
        data={produtos}
        keyExtractor={(item) => String(item.Id)}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>

            <View style={styles.cardInner}>

              <Text>ID: {item.Id}</Text>
              <Text>Nome: {item.NomeProduto}</Text>
              <Text>Valor: R$ {item.Valor}</Text>
              <Text>Categoria: {item.NomeCategoria}</Text>

              {/* BOTÕES */}
              <View style={styles.actions}>

                <TouchableOpacity
                  activeOpacity={0.7}
                  style={styles.btnEdit}
                  onPress={() => openEdit(item)}
                >
                  <Text style={{ color: '#1976D2', fontWeight: 'bold' }}>
                    ✏️ Editar
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.7}
                  style={styles.btnDelete}
                  onPress={() => handleDelete(item.Id)}
                >
                  <Text style={{ color: '#C62828', fontWeight: 'bold' }}>
                    🗑️ Excluir
                  </Text>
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

  container: {
    flex: 1,
    backgroundColor: '#fff'
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    alignItems: 'center'
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold'
  },

  btnAdd: {
    backgroundColor: '#4CAF50',
    padding: 8,
    borderRadius: 8
  },

  card: {
    marginHorizontal: 10,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    backgroundColor: '#fff'
  },

  cardInner: {
    padding: 12
  },

  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10
  },

  btnEdit: {
    padding: 10,
    backgroundColor: '#E3F2FD',
    borderRadius: 8
  },

  btnDelete: {
    padding: 10,
    backgroundColor: '#FFEBEE',
    borderRadius: 8
  }
});