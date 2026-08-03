import { useState, useEffect } from "react";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";

export default function EditProfile() {

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  useEffect(() => {
  loadProfile();
}, []);

const loadProfile = async () => {
  try {
    const data = await AsyncStorage.getItem(
      "userProfile"
    );

    if (data) {
      const profile = JSON.parse(data);

      setName(profile.name || "");
      setAge(profile.age || "");
      setGender(profile.gender || "");
      setHeight(profile.height || "");
      setWeight(profile.weight || "");
    }
  } catch (error) {
    console.log(error);
  }
};

  const saveProfile = async () => {
  try {
    const profileData = {
      name,
      age,
      gender,
      height,
      weight,
    };

    await AsyncStorage.setItem(
      "userProfile",
      JSON.stringify(profileData)
    );

    Alert.alert(
  "Success",
  "Profile Saved Successfully!"
);
router.back();
  } catch (error) {
    console.log(error);
  }
};

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        Edit Profile
      </Text>

      <TextInput
  placeholder="Name"
  value={name}
  onChangeText={setName}
  style={styles.input}
/>

<TextInput
  placeholder="Age"
  value={age}
  onChangeText={setAge}
  style={styles.input}
/>

<TextInput
  placeholder="Gender"
  value={gender}
  onChangeText={setGender}
  style={styles.input}
/>

<TextInput
  placeholder="Height (cm)"
  value={height}
  onChangeText={setHeight}
  style={styles.input}
/>

<TextInput
  placeholder="Weight (kg)"
  value={weight}
  onChangeText={setWeight}
  style={styles.input}
/>

      <TouchableOpacity
        style={styles.button}
        onPress={saveProfile}
      >
        <Text style={styles.buttonText}>
          Save Profile
        </Text>
      </TouchableOpacity>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:"#FAF8F4",
    padding:20,
  },

  title:{
    fontSize:30,
    fontWeight:"700",
    color:"#2F3E34",
    marginTop:55,
    marginBottom:25,
  },

  input:{
    backgroundColor:"#fff",
    padding:15,
    borderRadius:15,
    marginBottom:15,
  },

  button:{
    backgroundColor:"#4E6A53",
    padding:16,
    borderRadius:18,
    alignItems:"center",
    marginTop:10,
  },

  buttonText:{
    color:"#fff",
    fontWeight:"700",
    fontSize:16,
  },
});