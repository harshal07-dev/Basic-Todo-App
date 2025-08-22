import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { 
  FlatList, 
  Image, 
  StatusBar, 
  StyleSheet, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  View, 
  Modal, 
  Animated, 
  Dimensions,
  KeyboardAvoidingView,
  Platform
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width, height } = Dimensions.get('window');

export default function Index() {
  const [searchText, setSearchText] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTodoText, setNewTodoText] = useState("");
  const [fadeAnim] = useState(new Animated.Value(0));
  const [scaleAnim] = useState(new Animated.Value(0));
  const [fabRotation] = useState(new Animated.Value(0));
  
  const [todoData, setTodoData] = useState([
    {
      id: "1",
      title: "Buy groceries",
      completed: false,
    },
    {
      id: "2",
      title: "Walk the dog",
      completed: true,
    },
    {
      id: "3",
      title: "Read a book",
      completed: false,
    },
    {
      id: "4",
      title: "Drink 7 glasses of water",
      completed: false,
    }
  ]);

  const toggleTodo = (id: string) => {
    setTodoData(prevTodos => 
      prevTodos.map(todo => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodoData(prevTodos => prevTodos.filter(todo => todo.id !== id));
  };

  const openAddModal = () => {
    setShowAddModal(true);
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.timing(fabRotation, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const closeAddModal = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(fabRotation, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setShowAddModal(false);
      setNewTodoText("");
    });
  };

  const addTodo = () => {
    if (newTodoText.trim()) {
      const newTodo = {
        id: Date.now().toString(),
        title: newTodoText.trim(),
        completed: false,
      };
      setTodoData(prevTodos => [newTodo, ...prevTodos]);
      closeAddModal();
    }
  };

  const fabRotate = fabRotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '45deg'],
  });

  return (
   <SafeAreaView style={styles.container}>
    <StatusBar barStyle="dark-content"/>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => {alert('Clicked')}}>
        <Ionicons name="menu" size={35}/>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => {alert('Clicked')}}>
        <Image source={{uri: 'https://xsgames.co/randomusers/avatar.php?g=male'}} style={styles.avatar}/>
        </TouchableOpacity>
      </View>
      
      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} style={styles.searchIcon}/>
        <TextInput 
          placeholder="Search todos..." 
          style={styles.searchInput}
          value={searchText}
          onChangeText={setSearchText}
          clearButtonMode="while-editing"
        />
        {searchText.length > 0 ? (
          <TouchableOpacity onPress={() => setSearchText("")} style={styles.clearButton}>
            <Ionicons name="close-circle" size={20} style={styles.clearIcon}/>
          </TouchableOpacity>
        ) : null}
      </View>
      
      <FlatList 
        data={todoData} 
        keyExtractor={(item) => item.id.toString()} 
        renderItem={({item}) => (
          <View style={styles.todoItem}>
            <TouchableOpacity 
              style={styles.todoContent}
              onPress={() => toggleTodo(item.id)}
            >
              <View style={styles.checkboxContainer}>
                <Ionicons 
                  name={item.completed ? "checkbox" : "square-outline"} 
                  size={24} 
                  color={item.completed ? "#4CAF50" : "#999"}
                />
              </View>
              <Text style={[
                styles.todoText,
                item.completed ? styles.completedText : null
              ]}>
                {item.title}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.deleteButton}
              onPress={() => deleteTodo(item.id)}
            >
              <Ionicons name="trash" size={20} color="#FF6B6B"/>
            </TouchableOpacity>
          </View>
        )}
      />

      {/* Floating Action Button */}
      <Animated.View style={[styles.fab, { transform: [{ rotate: fabRotate }] }]}>
        <TouchableOpacity onPress={openAddModal} style={styles.fabButton}>
          <Ionicons name="add" size={28} color="#fff" />
        </TouchableOpacity>
      </Animated.View>

      {/* Add Todo Modal */}
      <Modal
        visible={showAddModal}
        transparent={true}
        animationType="none"
        onRequestClose={closeAddModal}
      >
        <Animated.View style={[styles.modalOverlay, { opacity: fadeAnim }]}>
          <TouchableOpacity 
            style={styles.modalBackground} 
            activeOpacity={1} 
            onPress={closeAddModal}
          >
            <KeyboardAvoidingView 
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
              style={styles.keyboardAvoid}
            >
              <Animated.View 
                style={[
                  styles.modalContent, 
                  { transform: [{ scale: scaleAnim }] }
                ]}
              >
                <TouchableOpacity activeOpacity={1}>
                  <View style={styles.modalHeader}>
                    <Text style={styles.modalTitle}>Add New Todo</Text>
                    <TouchableOpacity onPress={closeAddModal} style={styles.closeButton}>
                      <Ionicons name="close" size={24} color="#666" />
                    </TouchableOpacity>
                  </View>
                  
                  <View style={styles.inputContainer}>
                    <TextInput
                      style={styles.todoInput}
                      placeholder="What needs to be done?"
                      value={newTodoText}
                      onChangeText={setNewTodoText}
                      multiline={true}
                      maxLength={200}
                      autoFocus={true}
                      placeholderTextColor="#999"
                    />
                  </View>
                  
                  <View style={styles.modalActions}>
                    <TouchableOpacity 
                      style={styles.cancelButton} 
                      onPress={closeAddModal}
                    >
                      <Text style={styles.cancelButtonText}>Cancel</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity 
                      style={[
                        styles.addButton, 
                        !newTodoText.trim() ? styles.addButtonDisabled : null
                      ]} 
                      onPress={addTodo}
                      disabled={!newTodoText.trim()}
                    >
                      <Ionicons name="checkmark" size={20} color="#fff" style={styles.addButtonIcon} />
                      <Text style={styles.addButtonText}>Add Todo</Text>
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            </KeyboardAvoidingView>
          </TouchableOpacity>
        </Animated.View>
      </Modal>
  
   </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#e3ffdaff'
  },
  header: {
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderColor: '#000'
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  searchIcon: {
    color: '#666',
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  todoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    marginVertical: 5,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  checkboxContainer: {
    marginRight: 15,
  },
  todoText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#FF0000',
  },
  clearButton: {
    marginLeft: 10,
  },
  clearIcon: {
    color: '#999',
  },
  todoContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  deleteButton: {
    padding: 8,
    marginLeft: 10,
  },
  // Floating Action Button Styles
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#6C63FF',
    shadowColor: '#6C63FF',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  fabButton: {
    width: '100%',
    height: '100%',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#6C63FF',
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBackground: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  keyboardAvoid: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 25,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    padding: 5,
  },
  inputContainer: {
    marginBottom: 25,
  },
  todoInput: {
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    color: '#333',
    minHeight: 100,
    textAlignVertical: 'top',
    backgroundColor: '#F8F9FA',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 15,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  addButton: {
    flex: 1,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: '#6C63FF',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    shadowColor: '#6C63FF',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  addButtonDisabled: {
    backgroundColor: '#CCC',
    shadowOpacity: 0,
    elevation: 0,
  },
  addButtonIcon: {
    marginRight: 8,
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  }
})