import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Home() {
  return (
    <ScrollView style={styles.container}>
      {/* Header */}

      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>
  👋 Good Morning
</Text>

<Text style={styles.name}>
  Welcome to NutriX
</Text>

<Text style={styles.quote}>
  Eat Smart • Stay Healthy • Live Better
</Text>
        </View>

        <View style={styles.profileCircle}>
          <Text style={styles.profileText}>N</Text>
        </View>
      </View>

      {/* Hero Card */}

     <View style={styles.heroCard}>

  <Text style={styles.heroTitle}>
    🥗 Your AI Nutrition Assistant
  </Text>

  <Text style={styles.heroText}>
    Detect food instantly and receive personalized diet recommendations.
  </Text>

  <TouchableOpacity style={styles.heroButton}>
    <Text style={styles.heroButtonText}>
      Start Analysis →
    </Text>
  </TouchableOpacity>

</View>

      {/* Quick Actions */}

      <Text style={styles.sectionTitle}>
        Quick Actions
      </Text>

      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.actionCard}>
          <Ionicons
            name="camera-outline"
            size={32}
            color="#2E7D32"
          />

          <Text style={styles.actionText}>
            Detect Food
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard}>
          <Ionicons
            name="restaurant-outline"
            size={32}
            color="#2E7D32"
          />

          <Text style={styles.actionText}>
            Diet Plan
          </Text>
        </TouchableOpacity>
      </View>

      {/* Tip Card */}

      <Text style={styles.sectionTitle}>
        Today's Tip
      </Text>

      <View style={styles.tipCard}>
        <Ionicons
          name="leaf"
          size={28}
          color="#2E7D32"
        />

        <Text style={styles.tipText}>
          Include fruits and vegetables in every meal to improve nutrition and maintain a healthy lifestyle.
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

  header: {
    marginTop: 55,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  greeting: {
    fontSize: 16,
    color: "#7A8A7A",
  },

 name:{
  fontSize:32,
  fontWeight:"700",
  color:"#2F3E34",
  marginTop:4,
},

quote:{
  fontSize:14,
  color:"#8C9A8C",
  marginTop:6,
},
  profileCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor:  "#A8C3A0",
    justifyContent: "center",
    alignItems: "center",
  },

  profileText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 20,
  },

  heroCard:{
  backgroundColor:"#A8C3A0",
  padding:24,
  borderRadius:28,
  marginTop:20,
},

heroTitle:{
  fontSize:24,
  fontWeight:"700",
  color:"#2F3E34",
},

heroText:{
  fontSize:15,
  color:"#4F5F53",
  marginTop:10,
  lineHeight:22,
},

heroButton:{
  backgroundColor:"#fff",
  alignSelf:"flex-start",
  paddingHorizontal:22,
  paddingVertical:12,
  borderRadius:20,
  marginTop:18,
},

heroButtonText:{
  color:"#2F3E34",
  fontWeight:"700",
},

  heroSub: {
    color:  "#4E6A53",
    marginTop: 10,
    lineHeight: 22,
    fontSize: 15,
  },



  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2F3E34",
    marginTop: 28,
    marginBottom: 15,
  },

  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  actionCard: {
    backgroundColor: "#fff",
    width: "48%",
    padding: 22,
    borderRadius: 22,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 4,
  },

  actionText: {
    marginTop: 10,
    fontWeight: "600",
    color: "#1B4332",
  },

  tipCard: {
    backgroundColor:  "#EEF5EB",
    borderRadius: 22,
    padding: 20,
    flexDirection: "row",
    alignItems: "flex-start",
  },

  tipText: {
    flex: 1,
    marginLeft: 12,
    color: "#333",
    lineHeight: 22,
  },


});