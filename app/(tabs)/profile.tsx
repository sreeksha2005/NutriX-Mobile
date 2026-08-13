import { useState, useCallback } from "react"; 
import { Image } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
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
  profileImage: "",
});

useFocusEffect(
  useCallback(() => {
    loadProfile();
  }, [])
);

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
  {profile.profileImage ? (
    <Image
      source={{ uri: profile.profileImage }}
      style={styles.avatarImage}
    />
  ) : (
    <Image
      source={require("../../assets/images/default-avatar.png")}
      style={styles.avatarImage}
    />
  )}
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

     <View style={styles.detailsContainer}>

  <Text style={styles.detailsHeading}>
    Personal Information
  </Text>

  <View style={styles.detailCard}>
    <Text style={styles.detailLabel}>👤 Name</Text>
    <Text style={styles.detailValue}>
      {profile.name || "--"}
    </Text>
  </View>

  <View style={styles.detailCard}>
    <Text style={styles.detailLabel}>🎂 Age</Text>
    <Text style={styles.detailValue}>
      {profile.age || "--"} Years
    </Text>
  </View>

  <View style={styles.detailCard}>
    <Text style={styles.detailLabel}>🚻 Gender</Text>
    <Text style={styles.detailValue}>
      {profile.gender || "--"}
    </Text>
  </View>

  <View style={styles.detailCard}>
    <Text style={styles.detailLabel}>📏 Height</Text>
    <Text style={styles.detailValue}>
      {profile.height || "--"} cm
    </Text>
  </View>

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

  avatarImage:{
  width:90,
  height:90,
  borderRadius:45,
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

  detailsContainer:{
  marginBottom:20,
},

detailsHeading:{
  fontSize:22,
  fontWeight:"700",
  color:"#2F3E34",
  marginBottom:15,
},

detailCard:{
  backgroundColor:"#FFFFFF",
  padding:18,
  borderRadius:20,
  marginBottom:12,

  shadowColor:"#000",
  shadowOpacity:0.05,
  shadowRadius:10,
  elevation:3,
},

detailLabel:{
  color:"#7A8A7D",
  fontSize:14,
},

detailValue:{
  marginTop:6,
  fontSize:18,
  fontWeight:"700",
  color:"#2F3E34",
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