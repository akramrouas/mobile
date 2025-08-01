import { Text, View, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function Index() {
  return (
    <View style={styles.view}>
      <Text>Edit app/index.tsx to edit this screen.</Text>
      <Text>hello rouas</Text>
      <Link href="/login" style={styles.navButton}>
        Go to Login
      </Link>

       
    </View>
  );
}

const styles = StyleSheet.create({
  view: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  navButton: {
    marginTop: 20,
    color: "red",
    backgroundColor: "yellow",
    padding: 10,
    borderRadius: 5,
  },
});
