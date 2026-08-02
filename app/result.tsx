import { router } from "expo-router";
import { TouchableOpacity } from "react-native";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { PieChart } from "react-native-chart-kit";
import { Dimensions } from "react-native";


export default function Result() {

  const screenWidth = Dimensions.get("window").width;

  const pieData = [
    {
      name: "Carbs",
      population: 25,
      color: "#A8C3A0",
      legendFontColor: "#2F3E34",
      legendFontSize: 14,
    },
    {
      name: "Protein",
      population: 5,
      color: "#6D8B74",
      legendFontColor: "#2F3E34",
      legendFontSize: 14,
    },
    {
      name: "Fat",
      population: 3,
      color: "#D7E6D2",
      legendFontColor: "#2F3E34",
      legendFontSize: 14,
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Analysis Result</Text>

      <TouchableOpacity
  style={styles.backButton}
  onPress={() => router.back()}
>
  <Text style={styles.backText}>← Back</Text>
</TouchableOpacity>

      {/* Food Card */}

      <View style={styles.foodCard}>
        <Text style={styles.foodEmoji}>🍎</Text>

        <Text style={styles.foodName}>
          Apple
        </Text>

        <Text style={styles.foodDesc}>
          Successfully detected by NutriX AI
        </Text>
      </View>

      {/* Nutrition Cards */}

      <Text style={styles.sectionTitle}>
        Nutrition Information
      </Text>

      <View style={styles.row}>
        <View style={styles.infoCard}>
          <Ionicons
            name="flame"
            size={28}
            color="#FF7043"
          />
          <Text style={styles.value}>95</Text>
          <Text style={styles.label}>Calories</Text>
        </View>

        <View style={styles.infoCard}>
          <Ionicons
            name="fitness"
            size={28}
            color="#4CAF50"
          />
          <Text style={styles.value}>0.5g</Text>
          <Text style={styles.label}>Protein</Text>
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.infoCard}>
          <Ionicons
            name="pizza"
            size={28}
            color="#FFA726"
          />
          <Text style={styles.value}>25g</Text>
          <Text style={styles.label}>Carbs</Text>
        </View>

        <View style={styles.infoCard}>
          <Ionicons
            name="water"
            size={28}
            color="#42A5F5"
          />
          <Text style={styles.value}>0.3g</Text>
          <Text style={styles.label}>Fat</Text>
        </View>
      </View>

      {/* Pie Chart Placeholder */}

      <Text style={styles.sectionTitle}>
        Nutrition Distribution
      </Text>

      <View style={styles.chartCard}>
  <PieChart
    data={pieData}
    width={screenWidth - 80}
    height={220}
    chartConfig={{
      color: () => "#2F3E34",
    }}
    accessor={"population"}
    backgroundColor={"transparent"}
    paddingLeft={"15"}
    absolute
  />
</View>

<View style={styles.healthScore}>

  <Text style={styles.scoreTitle}>
    Health Score
  </Text>

  <Text style={styles.scoreValue}>
    92%
  </Text>

  <Text style={styles.scoreText}>
    Excellent choice for a healthy snack.
  </Text>

</View>

      {/* Diet Suggestion */}

      <Text style={styles.sectionTitle}>
        AI Suggestion
      </Text>

      <View style={styles.tipCard}>
        <Text style={styles.tipText}>
          Apples are rich in fiber and vitamins. They make a healthy snack and help maintain digestion and heart health.
        </Text>
      </View>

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
    marginBottom: 20,
  },

  backButton: {
  marginBottom: 15,
},

backText: {
  fontSize: 16,
  color: "#4E6A53",
  fontWeight: "600",
},

  foodCard: {
    backgroundColor: "#A8C3A0",
    borderRadius: 30,
    alignItems: "center",
    padding: 25,
  },

  foodEmoji: {
    fontSize: 60,
  },

  foodName: {
    fontSize: 26,
    fontWeight: "700",
    color: "#2F3E34",
    marginTop: 10,
  },

  foodDesc: {
    color: "#4E6A53",
    marginTop: 5,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2F3E34",
    marginTop: 28,
    marginBottom: 15,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  infoCard: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    elevation: 3,
  },

  value: {
    fontSize: 22,
    fontWeight: "700",
    color: "#2F3E34",
    marginTop: 8,
  },

  label: {
    color: "#7A8A7D",
    marginTop: 4,
  },

healthScore:{
  backgroundColor:"#E8F3E5",
  padding:20,
  borderRadius:24,
  marginTop:25,
  alignItems:"center",
},

scoreTitle:{
  fontSize:18,
  fontWeight:"600",
},

scoreValue:{
  fontSize:42,
  fontWeight:"bold",
  color:"#2E7D32",
  marginVertical:10,
},

scoreText:{
  color:"#666",
},

  chartCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 25,
    alignItems: "center",
    padding: 25,
  },


  tipCard: {
    backgroundColor: "#EEF5EB",
    borderRadius: 20,
    padding: 20,
  },

  tipText: {
    color: "#2F3E34",
    lineHeight: 24,
  },
});