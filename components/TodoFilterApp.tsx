import { View, Text, TextInput, ScrollView, StyleSheet } from "react-native";
import { useState } from "react";
import todos from "../data/todos";

type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

export default function TodoFilterApp() {
  // Search/filter state
  const [searchText, setSearchText] = useState("");

  // Filter todos based on search
  const filteredTodos = todos.filter((todo) =>
    todo.title.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Todos 📝</Text>

      {/* Search Bar */}
      <TextInput
        style={styles.searchBar}
        placeholder="Search todos..."
        value={searchText}
        onChangeText={setSearchText}
      />

      {/* Results count */}
      <Text style={styles.resultsText}>
        Showing {filteredTodos.length} of {todos.length} todos
      </Text>

      {/* Todo List */}
      <ScrollView style={styles.todoList}>
        {filteredTodos.length > 0 ? (
          filteredTodos.map((todo) => (
            <View
              key={todo.id}
              style={[styles.todoCard, todo.completed && styles.completedTodo]}
            >
              <View style={styles.todoContent}>
                <Text
                  style={[
                    styles.todoTitle,
                    todo.completed && styles.completedText,
                  ]}
                >
                  {todo.title}
                </Text>
                <Text style={styles.todoStatus}>
                  {todo.completed ? "✅ Done" : "⏳ Pending"}
                </Text>
              </View>
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No todos found 😔</Text>
            <Text style={styles.emptySubtext}>Try a different search</Text>
          </View>
        )}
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
