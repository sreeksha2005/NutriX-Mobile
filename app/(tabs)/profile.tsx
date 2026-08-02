import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { router } from "expo-router";
export default function Profile() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>S</Text>
        </View>

        <Text style={styles.name}>xyz</Text>

        <Text style={styles.subtitle}>
          Healthy Living Journey
        </Text>
      </View>

      <View style={styles.statsRow}>
        <View style={[styles.statCard, { backgroundColor: "#DFF5E1" }]}>
          <Text style={styles.icon}>⚖️</Text>
          <Text style={styles.statTitle}>Weight Goal</Text>
          <Text style={styles.statValue}>55 kg</Text>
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

      <View style={[styles.fullCard, { backgroundColor: "#F0E6FF" }]}>
        <Text style={styles.icon}>🎯</Text>
        <Text style={styles.statTitle}>Daily Goal</Text>
        <Text style={styles.statValue}>1800 kcal</Text>
      </View>

      <View style={styles.detailsCard}>
  <Text style={styles.detailsTitle}>
    Personal Details
  </Text>

  <Text style={styles.detailItem}>
    👤 Name: User
  </Text>

  <Text style={styles.detailItem}>
    🎂 Age: 22
  </Text>

  <Text style={styles.detailItem}>
    ⚧ Gender: Female
  </Text>

  <Text style={styles.detailItem}>
    📏 Height: 165 cm
  </Text>

  <Text style={styles.detailItem}>
    ⚖ Weight: 55 kg
  </Text>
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
  container: {
    flex: 1,
    backgroundColor: "#FAF8F4",
    padding: 20,
  },

  header: {
    alignItems: "center",
    marginTop: 55,
    marginBottom: 25,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#A8C3A0",
    justifyContent: "center",
    alignItems: "center",
  },

  avatarText: {
    fontSize: 38,
    fontWeight: "bold",
    color: "#fff",
  },

  name: {
    fontSize: 28,
    fontWeight: "700",
    color: "#2F3E34",
    marginTop: 15,
  },

  subtitle: {
    color: "#7A8A7D",
    marginTop: 5,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 18,
  },

  statCard: {
    width: "48%",
    borderRadius: 25,
    padding: 20,
    alignItems: "center",
  },

  fullCard: {
    borderRadius: 25,
    padding: 20,
    alignItems: "center",
    marginBottom: 18,
  },

  icon: {
    fontSize: 32,
  },

  statTitle: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: "600",
    color: "#2F3E34",
  },

  statValue: {
    marginTop: 8,
    fontSize: 22,
    fontWeight: "700",
    color: "#2F3E34",
  },
  detailsCard:{
  backgroundColor:"#FFFFFF",
  borderRadius:25,
  padding:20,
  marginBottom:18,
},

detailsTitle:{
  fontSize:18,
  fontWeight:"700",
  color:"#2F3E34",
  marginBottom:12,
},

detailItem:{
  fontSize:15,
  color:"#4F5F53",
  marginBottom:8,
},

  button: {
    backgroundColor: "#4E6A53",
    paddingVertical: 16,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});