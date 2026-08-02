import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function Register() { 
  return (
    <View style={styles.container}>

      <Text style={styles.title}>Create Account</Text>

      <TextInput
        placeholder="Full Name"
        style={styles.input}
      />

      <TextInput
        placeholder="Email"
        style={styles.input}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.replace("/login")}
      >
        <Text style={styles.buttonText}>
          Register
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.back()}
      >
        <Text style={styles.link}>
          Already have an account? Login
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

title:{
fontSize:30,
fontWeight:"bold",
color:"#2E7D32",
textAlign:"center",
marginBottom:30
},

input:{
backgroundColor:"#fff",
padding:15,
marginBottom:15,
borderRadius:12,
borderWidth:1,
borderColor:"#ddd"
},

button:{
backgroundColor:"#2E7D32",
padding:16,
borderRadius:12
},

buttonText:{
textAlign:"center",
color:"#fff",
fontWeight:"bold",
fontSize:18
},

link:{
marginTop:20,
textAlign:"center",
color:"#2E7D32"
},

});