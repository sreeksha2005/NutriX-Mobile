import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { router } from "expo-router";


export default function Profile() {
  const [profile, setProfile] = useState({
  name: "",
  age: "",
  gender: "",
  height: "",
  weight: "",
});

useEffect(() => {
  loadProfile();
}, []);

const loadProfile = async () => {
  try {
    const data = await AsyncStorage.getItem(
      "userProfile"
    );

    if (data) {
      setProfile(JSON.parse(data));
    }
  } catch (error) {
    console.log(error);
  }
};
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
  {profile.name
    ? profile.name.charAt(0).toUpperCase()
    : "S"}
</Text>
        </View>

        <Text style={styles.name}>
  {profile.name || "User Profile"}
</Text>

       <Text style={styles.subtitle}>
  {profile.gender
    ? `${profile.gender} • ${profile.age} Years`
    : "Manage your nutrition journey"}
</Text>
</View>
      <View style={styles.statsRow}>
        <View style={[styles.statCard, { backgroundColor: "#DFF5E1" }]}>
          <Text style={styles.icon}>⚖️</Text>
          <Text style={styles.statTitle}>Weight Goal</Text>
          <Text style={styles.statValue}>
  {profile.weight || "--"} kg
</Text>
        </View>

        <View style={[styles.statCard, { backgroundColor: "#DDEBFF" }]}>
          <Text style={styles.icon}>💧</Text>
          <Text style={styles.statTitle}>Water Intake</Text>
          <Text style={styles.statValue}>2.5 L</Text>
        </View>
      </View>

      <View style={[styles.fullCard, { backgroundColor: "#FFF1D6" }]}>
        <Text style={styles.icon}>📊</Text>
        <Text style={styles.statTitle}>BMI Status</Text>
        <Text style={styles.statValue}>Normal</Text>
      </View>

      <View
  style={[
    styles.fullCard,
    {
      backgroundColor: "#FFFFFF",
      alignItems: "flex-start",
    },
  ]}
>
  <Text
    style={{
      fontSize: 18,
      fontWeight: "700",
      color: "#2F3E34",
      marginBottom: 12,
    }}
  >
    Personal Details
  </Text>

  <Text>Name: {profile.name || "--"}</Text>
  <Text>Age: {profile.age || "--"}</Text>
  <Text>Gender: {profile.gender || "--"}</Text>
  <Text>Height: {profile.height || "--"} cm</Text>
  <Text>Weight: {profile.weight || "--"} kg</Text>
</View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/edit-profile")}
      >
        <Text style={styles.buttonText}>Edit Profile</Text>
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

  header:{
    alignItems:"center",
    marginTop:55,
    marginBottom:25,
  },

  avatar:{
    width:90,
    height:90,
    borderRadius:45,
    backgroundColor:"#A8C3A0",
    justifyContent:"center",
    alignItems:"center",
  },

  avatarText:{
    fontSize:38,
    fontWeight:"bold",
    color:"#fff",
  },

  name:{
    fontSize:28,
    fontWeight:"700",
    color:"#2F3E34",
    marginTop:15,
  },

  subtitle:{
    color:"#7A8A7D",
    marginTop:5,
  },

  statsRow:{
    flexDirection:"row",
    justifyContent:"space-between",
    marginBottom:18,
  },

  statCard:{
    width:"48%",
    borderRadius:25,
    padding:20,
    alignItems:"center",
  },

  fullCard:{
    borderRadius:25,
    padding:20,
    alignItems:"center",
    marginBottom:18,
  },

  icon:{
    fontSize:32,
  },

  statTitle:{
    marginTop:10,
    fontSize:16,
    fontWeight:"600",
    color:"#2F3E34",
  },

  statValue:{
    marginTop:8,
    fontSize:22,
    fontWeight:"700",
    color:"#2F3E34",
  },

  button:{
    backgroundColor:"#4E6A53",
    paddingVertical:16,
    borderRadius:20,
    alignItems:"center",
    marginTop:10,
  },

  buttonText:{
    color:"#fff",
    fontSize:16,
    fontWeight:"700",
  },
});