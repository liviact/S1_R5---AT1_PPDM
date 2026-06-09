import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// HOME
import HomeScreen from './src/screens/Home';

// CATEGORIAS
import CategoriaScreen from './src/screens/Categoria';
import CategoriaScreenIncluir from './src/screens/Categoria/incluirCategoria';
import CategoriaScreenEditar from './src/screens/Categoria/editarCategoria';

// PRODUTOS
import ProdutoScreen from './src/screens/Produto';
import ProdutoScreenIncluir from './src/screens/Produto/incluirProduto';
import ProdutoScreenEditar from './src/screens/Produto/editarProduto';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="HomeScreen"
        screenOptions={{
          headerStyle: { backgroundColor: '#4CAF50' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' }
        }}
      >

        {/* HOME */}
        <Stack.Screen
          name="HomeScreen"
          component={HomeScreen}
          options={{ headerShown: false }}
        />

        {/* CATEGORIAS */}
        <Stack.Screen
          name="CategoriaScreen"
          component={CategoriaScreen}
          options={{ title: 'Categorias' }}
        />

        <Stack.Screen
          name="CategoriaScreenIncluir"
          component={CategoriaScreenIncluir}
          options={{ title: 'Nova Categoria' }}
        />

        <Stack.Screen
          name="CategoriaScreenEditar"
          component={CategoriaScreenEditar}
          options={{ title: 'Editar Categoria' }}
        />

        {/* PRODUTOS */}
        <Stack.Screen
          name="ProdutoScreen"
          component={ProdutoScreen}
          options={{ title: 'Produtos' }}
        />

        <Stack.Screen
          name="ProdutoScreenIncluir"
          component={ProdutoScreenIncluir}
          options={{ title: 'Novo Produto' }}
        />

        <Stack.Screen
          name="ProdutoScreenEditar"
          component={ProdutoScreenEditar}
          options={{ title: 'Editar Produto' }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}