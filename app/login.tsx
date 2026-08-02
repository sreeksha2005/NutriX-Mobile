import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function Login() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🥗</Text>

      <Text style={styles.title}>NutriX</Text>

      <TextInput
        placeholder="Email"
        placeholderTextColor="#777"
        style={styles.input}
      />

      <TextInput
        placeholder="Password"
        placeholderTextColor="#777"
        secureTextEntry
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.replace("/(tabs)")}
      >
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/register")}>
        <Text style={styles.link}>
          Don't have an account? Sign Up
        </Text>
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