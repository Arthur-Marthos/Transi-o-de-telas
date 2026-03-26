import { router } from "expo-router";
import { useEffect } from "react";
import { Image, StyleSheet, View } from "react-native";

export default function Splash() {

  useEffect(() => {
    setTimeout(() => {
      router.replace("/(tabs)");
    }, 4000);
  }, []);

  return (
    <View style={styles.container}>
      <Image 
        source={require("../assets/images/sonic.gif")}
        style={styles.image}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff', // ou a cor de fundo do seu app
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
});
