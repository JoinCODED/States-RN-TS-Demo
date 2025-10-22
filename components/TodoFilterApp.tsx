import { View, Text, TextInput, ScrollView, StyleSheet } from "react-native";
import todos from "../data/todos";
import TodoCard from "./TodoCard";

export default function TodoFilterApp() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Todos 📝</Text>

      {/* Search Bar */}
      <TextInput style={styles.searchBar} placeholder="Search todos..." />

      {/* Results count */}
      <Text style={styles.resultsText}>
        Showing {todos.length} of {todos.length} todos
      </Text>

      {/* Todo List */}
      <ScrollView style={styles.todoList}>
        {todos.map((todo) => (
          <TodoCard key={todo.id} todo={todo} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1A1A2E",
    marginBottom: 20,
  },
  searchBar: {
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 2,
    borderColor: "#E0E0E0",
    marginBottom: 15,
  },
  resultsText: {
    fontSize: 14,
    color: "#666",
    marginBottom: 15,
  },
  todoList: {
    flex: 1,
  },
  todoCard: {
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#007AFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  completedTodo: {
    backgroundColor: "#F0F9FF",
    borderLeftColor: "#10B981",
  },
  todoContent: {
    gap: 8,
  },
  todoTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1A1A2E",
  },
  completedText: {
    textDecorationLine: "line-through",
    color: "#999",
  },
  todoStatus: {
    fontSize: 14,
    color: "#666",
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#999",
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: "#CCC",
  },
});
