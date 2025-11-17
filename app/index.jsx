import { Text, TouchableOpacity, View, StyleSheet } from "react-native";
import { useRouter } from "expo-router";



export default function HomeScreen() {
  const router = useRouter();
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={styles.title}>Edit app/index.tsx to edit this screen.</Text>
      <TouchableOpacity style={styles.button} onPress={() => router.push("/notes")}>
        <Text style={styles.textButton}>Перейти в наші нотатки</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    marginBottom: 16,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: "blue",
  },
  textButton: {
    color: "white",
  }
});

