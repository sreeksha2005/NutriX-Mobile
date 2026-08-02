import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";

export default function Detect() {
  const [image, setImage] = useState<string | null>(null);

  const pickImage = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        "Permission Required",
        "Please allow gallery access."
      );
      return;
    }

    const result =
      await ImagePicker.launchImageLibraryAsync({
        mediaTypes:
          ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 1,
      });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        Food Detection
      </Text>

      <Text style={styles.subtitle}>
        Upload a food image and let NutriX
        analyze its nutrition.
      </Text>

      <TouchableOpacity
        style={styles.uploadBox}
        onPress={pickImage}
      >
        {image ? (
          <Image
            source={{ uri: image }}
            style={styles.previewImage}
          />
        ) : (
          <>
            <Text style={styles.uploadIcon}>
              📸
            </Text>

            <Text style={styles.uploadTitle}>
              Upload Food Image
            </Text>

            <Text style={styles.uploadSub}>
              Select an image from gallery
            </Text>
          </>
        )}
      </TouchableOpacity>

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
          <Text style={styles.foodText}>
            Indian Meals
          </Text>
        </View>

        <View style={styles.foodCard}>
          <Text style={styles.foodEmoji}>🍔</Text>
          <Text style={styles.foodText}>
            Fast Food
          </Text>
        </View>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>
          🤖 AI Analysis
        </Text>

        <Text style={styles.infoText}>
          NutriX estimates calories,
          carbohydrates, protein and fat.
        </Text>
      </View>

      <TouchableOpacity
        style={[
          styles.analyzeButton,
          !image && { opacity: 0.5 },
        ]}
        disabled={!image}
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
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 250,
  },

  previewImage: {
    width: "100%",
    height: 220,
    borderRadius: 20,
  },

  uploadIcon: {
    fontSize: 60,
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

  infoCard: {
    backgroundColor: "#F7FAF6",
    padding: 18,
    borderRadius: 20,
    marginTop: 20,
  },

  infoTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2F3E34",
    marginBottom: 8,
  },

  infoText: {
    color: "#66736A",
    lineHeight: 22,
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