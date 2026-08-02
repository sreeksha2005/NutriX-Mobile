import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { router } from "expo-router";

export default function Detect() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Food Detection</Text>

      <Text style={styles.subtitle}>
        Upload a food image and let NutriX analyze its nutrition.
      </Text>

      {/* Upload Card */}

      <TouchableOpacity
  style={styles.uploadBox}
  onPress={() => router.push("/result")}
>
  <Text style={styles.uploadIcon}>📸</Text>

  <Text style={styles.uploadTitle}>
    Scan Your Meal
  </Text>

  <Text style={styles.uploadSub}>
    Take a photo and let AI analyze calories,
    protein, carbs and fat instantly.
  </Text>

  <View style={styles.scanButton}>
    <Text style={styles.scanButtonText}>
      Start Scan
    </Text>
  </View>
</TouchableOpacity>

      {/* Supported Foods */}

      <Text style={styles.sectionTitle}>
  What Can NutriX Detect?
</Text>

      <View style={styles.foodRow}>
        <View style={styles.foodCard}>
          <Text style={styles.foodEmoji}>🍎</Text>
          <Text style={styles.foodText}>Fruits</Text>
        </View>

        <View style={styles.foodCard}>
          <Text style={styles.foodEmoji}>🥗</Text>
          <Text style={styles.foodText}>Salads</Text>
        </View>
      </View>

      <View style={styles.foodRow}>
        <View style={styles.foodCard}>
          <Text style={styles.foodEmoji}>🍛</Text>
          <Text style={styles.foodText}>Indian Meals</Text>
        </View>

        <View style={styles.foodCard}>
          <Text style={styles.foodEmoji}>🍔</Text>
          <Text style={styles.foodText}>Fast Food</Text>
        </View>
      </View>

      <View style={styles.infoCard}>
  <Text style={styles.infoTitle}>
    🤖 AI Analysis
  </Text>

  <Text style={styles.infoText}>
    NutriX can estimate calories, protein,
    carbohydrates and fat from food images.
  </Text>
</View>

      {/* Analyze Button */}

      <TouchableOpacity
        style={styles.analyzeButton}
        onPress={() => router.push("/result")}
      >
        <Text style={styles.analyzeText}>
          Analyze Food
        </Text>
      </TouchableOpacity>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF8F4",
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#2F3E34",
    marginTop: 55,
  },

  subtitle: {
    color: "#7A8A7D",
    marginTop: 8,
    marginBottom: 25,
    lineHeight: 22,
  },

  uploadBox: {
    backgroundColor: "#EEF5EB",
    borderRadius: 28,
    paddingVertical: 40,
    alignItems: "center",
  },

  uploadIcon: {
  fontSize: 50,
},

  uploadTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2F3E34",
    marginTop: 15,
  },

  uploadSub: {
    marginTop: 8,
    color: "#7A8A7D",
  },

  scanButton:{
  marginTop:20,
  backgroundColor:"#5F7D61",
  paddingVertical:12,
  paddingHorizontal:24,
  borderRadius:20
},

scanButtonText:{
  color:"#fff",
  fontWeight:"700"
},

  sectionTitle: {
    marginTop: 30,
    marginBottom: 15,
    fontSize: 20,
    fontWeight: "700",
    color: "#2F3E34",
  },

  foodRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  foodCard: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingVertical: 20,
    alignItems: "center",
    elevation: 3,
  },

  foodEmoji: {
    fontSize: 32,
  },

  foodText: {
    marginTop: 8,
    fontWeight: "600",
    color: "#2F3E34",
  },

  infoCard:{
  backgroundColor:"#F7FAF6",
  padding:18,
  borderRadius:20,
  marginTop:20
},

infoTitle:{
  fontSize:18,
  fontWeight:"700",
  color:"#2F3E34",
  marginBottom:8
},

infoText:{
  color:"#66736A",
  lineHeight:22
},

  analyzeButton: {
    backgroundColor: "#A8C3A0",
    marginTop: 25,
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: "center",
  },

  analyzeText: {
    color: "#2F3E34",
    fontWeight: "700",
    fontSize: 16,
  },

});