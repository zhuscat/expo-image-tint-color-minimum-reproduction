import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Button } from "react-native";
import { Image } from "expo-image";
import { useState } from "react";

export default function App() {
  const [active, setActive] = useState(false);
  return (
    <View style={styles.container}>
      <Image
        source={require("./assets/outdoor_run.svg")}
        style={{
          width: 100,
          height: 100,
          backgroundColor: active ? "pink" : "gray",
        }}
        tintColor={active ? "red" : "black"}
      />
      <Button title="Toggle" onPress={() => setActive(!active)} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
