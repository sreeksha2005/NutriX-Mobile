import { useState, useEffect } from "react";
import { router } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Image,
} from "react-native";

export default function EditProfile() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [profileImage, setProfileImage] = useState("");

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
        setProfileImage(
          profile.profileImage || ""
        );

        console.log(
          "Loaded Image:",
          profile.profileImage
        );
      }
    } catch (error) {
      console.log(error);
    }
  };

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
      const imageUri =
        result.assets[0].uri;

      console.log(
        "Selected Image:",
        imageUri
      );

      setProfileImage(imageUri);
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
        profileImage,
      };

      console.log(
        "Saving Image:",
        profileImage
      );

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

      <TouchableOpacity
        onPress={pickImage}
        style={styles.imageContainer}
      >
        <Image
          source={
            profileImage
              ? { uri: profileImage }
              : require("../assets/images/default-avatar.png")
          }
          style={styles.profileImage}
        />

        <Text style={styles.changePhoto}>
          Change Profile Photo
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() =>
          setProfileImage("")
        }
      >
        <Text style={styles.removePhoto}>
          Remove Photo
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() =>
          setProfileImage("")
        }
      >
        <Text style={styles.avatarOption}>
          Use Cartoon Avatar
        </Text>
      </TouchableOpacity>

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

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF8F4",
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#2F3E34",
    marginTop: 55,
    marginBottom: 25,
  },

  imageContainer: {
    alignItems: "center",
    marginBottom: 20,
  },

  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },

  changePhoto: {
    marginTop: 10,
    color: "#4E6A53",
    fontWeight: "700",
  },

  removePhoto: {
    textAlign: "center",
    color: "red",
    fontWeight: "600",
    marginBottom: 10,
  },

  avatarOption: {
    textAlign: "center",
    color: "#4E6A53",
    fontWeight: "700",
    marginBottom: 20,
  },

  input: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#4E6A53",
    padding: 16,
    borderRadius: 18,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 16,
  },
});