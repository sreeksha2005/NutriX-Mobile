import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, } from "react-native";
import { router } from "expo-router";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {

    if (!email || !password) {
      Alert.alert("Error", "Please enter email and password");
      return;
    }

    router.replace("/(tabs)");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🥗</Text>

      <Text style={styles.title}>NutriX</Text>

       <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />


      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        value={password}
        onChangeText={setPassword}
      />

       <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}
      >
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:"center",
    padding:25,
    backgroundColor:"#F4FFF4"
  },

  logo:{
    fontSize:70,
    textAlign:"center",
    marginBottom:10
  },

  title:{
    fontSize:34,
    fontWeight:"bold",
    color:"#2E7D32",
    textAlign:"center",
    marginBottom:35
  },

  input:{
    backgroundColor:"#fff",
    padding:15,
    borderRadius:12,
    marginBottom:15,
    borderWidth:1,
    borderColor:"#ddd"
  },

  button:{
    backgroundColor:"#2E7D32",
    padding:16,
    borderRadius:12,
    marginTop:10
  },

  buttonText:{
    color:"#fff",
    textAlign:"center",
    fontWeight:"bold",
    fontSize:18
  },

  link:{
    marginTop:20,
    textAlign:"center",
    color:"#2E7D32",
    fontWeight:"600"
  }
});