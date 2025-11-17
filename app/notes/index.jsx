import { FlatList, StyleSheet, Text, View, Button, TextInput, TouchableOpacity } from "react-native";
import { useState } from "react";

export default function NotesScreen() {
  const [notes, setNotes] = useState([
    { id: "sdfd", text: "Вивчити перший модуль", completed: false },
    { id: "sdf34d", text: "Вивчити другий модуль", completed: false },
    { id: "sd22fd", text: "Зробити домашку", completed: false },
  ]);

  const [text, setText] = useState("");

  const addNote = () => {
    if (!text) return;

    setNotes(prevNotes => [
      ...prevNotes,
      { id: Date.now().toString(), text: text, completed: false },
    ]);

    setText("");
  };

  const deleteNote = (id) => {
    setNotes(prevNotes => prevNotes.filter(note => note.id !== id));
  };

  return (
    <View style={styles.container}>
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder="Введіть текст"
          multiline={true}
          numberOfLines={2}
        />

        <Button 
          title="Додати замітку"
          onPress={addNote}
        />
      </View>

      <Text style={styles.title}>Список наших заміток</Text>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <Text style={styles.itemText}>{item.text}</Text>

            <TouchableOpacity onPress={() => deleteNote(item.id)}>
              <Text style={styles.delete}>✖</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "white",
  },
  title: {
    textAlign: "center",
    color: "green",
    marginBottom: 20,
    fontSize: 25,
  },

  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    backgroundColor: "lightgray",
    padding: 10,
    borderColor: "gray",
    borderWidth: 2,
    marginBottom: 5,
    borderRadius: 10,
  },

  itemText: {
    fontSize: 16,
  },

  delete: {
    color: "red",
    fontSize: 22,
    fontWeight: "bold",
    paddingHorizontal: 8,
  },

  form: {
    gap: 10,
    marginBottom: 20,
  },
  input: {
    borderColor: "green",
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
});
