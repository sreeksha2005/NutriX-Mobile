import { ScrollView, View, Text, StyleSheet } from "react-native";

export default function Diet() {
  return (
    <ScrollView style={styles.container}>
      
      <Text style={styles.heading}>Today's Nutrition</Text>
      <Text style={styles.subHeading}>
        Personalized healthy meal plan
      </Text>

<View style={styles.waterCard}>

  <Text style={styles.waterEmoji}>
    💧
  </Text>

  <Text style={styles.waterTitle}>
    Water Intake
  </Text>

  <Text style={styles.waterValue}>
    2.5 / 3 L
  </Text>

</View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Daily Goal</Text>
        <Text style={styles.calories}>1800 kcal</Text>
        <Text style={styles.progress}>85% Completed</Text>
      </View>

      <View style={[styles.mealCard, { backgroundColor: "#DFF5E1" }]}>
       <Text style={styles.emoji}>🍳</Text>
        <View>
          <Text style={styles.mealTitle}>Breakfast</Text>
          <Text style={styles.mealFood}>Oats Bowl & Banana</Text>
          <Text style={styles.kcal}>320 kcal</Text>
        </View>
      </View>

      <View style={[styles.mealCard, { backgroundColor: "#FFE6D8" }]}>
       <Text style={styles.emoji}>🍛</Text>
        <View>
          <Text style={styles.mealTitle}>Lunch</Text>
          <Text style={styles.mealFood}>Rice, Dal & Curry</Text>
          <Text style={styles.kcal}>540 kcal</Text>
        </View>
      </View>

      <View style={[styles.mealCard, { backgroundColor: "#EEE6FF" }]}>
        <Text style={styles.emoji}>🥗</Text>
        <View>
          <Text style={styles.mealTitle}>Snack</Text>
          <Text style={styles.mealFood}>Fruit Salad & Nuts</Text>
          <Text style={styles.kcal}>180 kcal</Text>
        </View>
      </View>

      <View style={[styles.mealCard, { backgroundColor: "#DDEEDB" }]}>
        <Text style={styles.emoji}>🌙</Text>
        <View>
          <Text style={styles.mealTitle}>Dinner</Text>
          <Text style={styles.mealFood}>Soup & Vegetables</Text>
          <Text style={styles.kcal}>420 kcal</Text>
        </View>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF8F4",
    padding: 20,
  },

  waterCard:{
  backgroundColor:"#DDEBFF",
  padding:20,
  borderRadius:24,
  alignItems:"center",
  marginBottom:20,
},

waterEmoji:{
  fontSize:35,
},

waterTitle:{
  fontSize:18,
  fontWeight:"600",
},

waterValue:{
  fontSize:28,
  fontWeight:"bold",
  color:"rgb(21, 101, 192)",
},

  heading: {
    fontSize: 32,
    fontWeight: "700",
    color: "#2F3E34",
    marginTop: 55,
  },

  subHeading: {
    color: "#7A8A7D",
    marginTop: 8,
    marginBottom: 20,
  },

  summaryCard: {
    backgroundColor: "#4E6A53",
    borderRadius: 30,
    padding: 25,
    marginBottom: 25,
  },

  summaryTitle: {
    color: "#DDEEDB",
    fontSize: 16,
  },

  emoji: {
  fontSize: 28,
  marginRight: 15,
},

  calories: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "bold",
    marginTop: 8,
  },

  progress: {
    color: "#DDEEDB",
    marginTop: 6,
  },

  mealCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderRadius: 25,
    marginBottom: 18,
  },

  circle: {
    width: 18,
    height: 18,
    borderRadius: 50,
    backgroundColor: "#4E6A53",
    marginRight: 18,
  },

  mealTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2F3E34",
  },

  mealFood: {
    marginTop: 4,
    color: "#5D6D61",
  },

  kcal: {
  marginTop: 8,
  fontWeight: "600",
  color: "#2F3E34",
},
});