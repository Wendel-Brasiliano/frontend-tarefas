import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert
} from 'react-native';
import axios from 'axios';


const API_URL = 'http://192.168.137.1:3000/tasks';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState(null);

  const loadTasks = async () => {
    try {
      const response = await axios.get(API_URL);
      setTasks(response.data);
    } catch (error) {
      console.log('Erro ao buscar tarefas:', error);
      Alert.alert('Erro', 'Não foi possível carregar as tarefas.');
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const clearForm = () => {
    setTitle('');
    setDescription('');
    setEditingId(null);
  };

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Atenção', 'Digite o título da tarefa.');
      return;
    }

    const taskData = {
      title,
      description
    };

    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, taskData);
        Alert.alert('Sucesso', 'Tarefa atualizada com sucesso!');
      } else {
        await axios.post(API_URL, taskData);
        Alert.alert('Sucesso', 'Tarefa cadastrada com sucesso!');
      }

      clearForm();
      loadTasks();
    } catch (error) {
      console.log('Erro ao salvar tarefa:', error);
      Alert.alert('Erro', 'Não foi possível salvar a tarefa.');
    }
  };

  const handleEdit = (task) => {
    setTitle(task.title);
    setDescription(task.description);
    setEditingId(task.id);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);

      if (editingId === id) {
        clearForm();
      }

      Alert.alert('Sucesso', 'Tarefa excluída com sucesso!');
      loadTasks();
    } catch (error) {
      console.log('Erro ao excluir tarefa:', error);
      Alert.alert('Erro', 'Não foi possível excluir a tarefa.');
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.taskCard}>
      <Text style={styles.taskTitle}>{item.title}</Text>
      <Text style={styles.taskDescription}>
        {item.description ? item.description : 'Sem descrição'}
      </Text>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.button, styles.editButton]}
          onPress={() => handleEdit(item)}
        >
          <Text style={styles.buttonText}>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.deleteButton]}
          onPress={() => handleDelete(item.id)}
        >
          <Text style={styles.buttonText}>Excluir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>CRUD de Tarefas</Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Título da tarefa"
          value={title}
          onChangeText={setTitle}
        />

        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Descrição"
          value={description}
          onChangeText={setDescription}
          multiline
        />

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.buttonText}>
            {editingId ? 'Atualizar Tarefa' : 'Cadastrar Tarefa'}
          </Text>
        </TouchableOpacity>

        {editingId && (
          <TouchableOpacity style={styles.cancelButton} onPress={clearForm}>
            <Text style={styles.buttonText}>Cancelar Edição</Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.subHeader}>Lista de Tarefas</Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nenhuma tarefa cadastrada.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa',
    padding: 20
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#2f3640'
  },
  subHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    marginTop: 10,
    color: '#2f3640'
  },
  form: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2
  },
  input: {
    borderWidth: 1,
    borderColor: '#dcdde1',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    backgroundColor: '#fff'
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top'
  },
  saveButton: {
    backgroundColor: '#273c75',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10
  },
  cancelButton: {
    backgroundColor: '#7f8fa6',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center'
  },
  taskCard: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 2
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2f3640'
  },
  taskDescription: {
    fontSize: 14,
    color: '#636e72',
    marginTop: 5,
    marginBottom: 10
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  button: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 5
  },
  editButton: {
    backgroundColor: '#44bd32'
  },
  deleteButton: {
    backgroundColor: '#c23616'
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold'
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 30,
    color: '#7f8fa6',
    fontSize: 16
  }
});