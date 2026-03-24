import React, { useState } from "react"; 
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  ScrollView,
} from "react-native";
import { RadioButton } from "react-native-paper";
import Icon from "react-native-vector-icons/Feather";
import API from './api/API'
const { width } = Dimensions.get("window");
const scaleFont = (size) => (width / 375) * size; 

const SignUp = ({navigation}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("student");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
const handleSignUp = async () => {
  console.log("Sending registration:", { name, email, password, role });

  try {
    const response = await API.post("/users", {
      name,
      email,
      password,
      role
    });

    console.log("Server Response:", response.data);
    alert("Account created successfully");

     // Role based navigation
    if (role === "expert") {
      navigation.replace("ExpertDashboard", { name: name });
    } else {
      navigation.replace("StudentDashboard", { name: name });
    }

  } catch (error) {
    console.log("Axios Error:", error.message);
    console.log("Error Response Data:", error.response?.data);
    alert("Registration failed: " + (error.response?.data || error.message));
  }
};
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#5E7398" />
      <SafeAreaView style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
          style={styles.scrollView}
        >
          <View style={styles.innerWrapper}>
            {/* Top Section with Icon */}
            <View style={styles.topSection}>
              <View style={styles.logoBox}>
                <Icon name="code" size={28} color="#5E7398" />
              </View>
              <Text style={styles.title}>Join Our Community</Text>
              <Text style={styles.subtitle}>Create your account to get started</Text>
            </View>

            {/* Card */}
            <View style={styles.card}>
              {/* Full Name */}
              <Text style={styles.label}>Full Name</Text>
              <View style={styles.inputWrapper}>
                <Icon name="user" size={16} color="#999" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Enter your name"
                  value={name}
                  onChangeText={setName}
                />
              </View>

              {/* Email */}
              <Text style={styles.label}>Email</Text>
              <View style={styles.inputWrapper}>
                <Icon name="mail" size={16} color="#999" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Enter your email"
                  value={email}
                  onChangeText={setEmail}
                
                />
              </View>

              {/* Password */}
              <Text style={styles.label}>Password</Text>
              <View style={styles.inputWrapper}>
                <Icon name="lock" size={16} color="#999" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Create password"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <Icon
                    name={showPassword ? "eye-off" : "eye"}
                    size={16}
                    color="#999"
                    style={styles.eyeIcon}
                  />
                </TouchableOpacity>
              </View>

              {/* Confirm Password */}
              <Text style={styles.label}>Confirm Password</Text>
              <View style={styles.inputWrapper}>
                <Icon name="lock" size={16} color="#999" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Confirm password"
                  secureTextEntry={!showConfirmPassword}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                />
                <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                  <Icon
                    name={showConfirmPassword ? "eye-off" : "eye"}
                    size={16}
                    color="#999"
                    style={styles.eyeIcon}
                  />
                </TouchableOpacity>
              </View>

              {/* Role Selection */}
              <Text style={styles.label}>Select Role</Text>
              <RadioButton.Group onValueChange={setRole} value={role}>
  <View style={styles.radioRow}>
    <RadioButton value="student" />
    <Text style={styles.radioText}>Student</Text>
  </View>
  <View style={styles.radioRow}>
    <RadioButton value="expert" />
    <Text style={styles.radioText}>Expert</Text>
  </View>
  
</RadioButton.Group>

              <TouchableOpacity style={styles.button} onPress={handleSignUp}>
  <Text style={styles.buttonText}>
    Sign Up
  </Text>
</TouchableOpacity>

              <Text style={styles.loginText}>
                Already have an account? <Text style={styles.loginLink}>Login</Text>
              </Text>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

export default SignUp;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#5E7398" },
  scrollView: { flex: 1, backgroundColor: "#5E7398" },
  scrollContainer: { flexGrow: 1, backgroundColor: "#5E7398", paddingVertical: 20 },
  innerWrapper: { flex: 1, width: "100%", alignItems: "center", paddingHorizontal: width * 0.05 },
  topSection: { alignItems: "center", marginBottom: 20, width: "100%" },
  logoBox: {
    width: 56, height: 56, borderRadius: 16,
    backgroundColor: "#fff", alignItems: "center",
    justifyContent: "center", marginBottom: 14,
    shadowColor: "#000", shadowOpacity: 0.15, shadowRadius: 8, elevation: 4,
  },
  title: { fontSize: scaleFont(22), fontWeight: "bold", color: "#fff", textAlign: "center" },
  subtitle: { fontSize: scaleFont(14), color: "#e5e5e5", marginTop: 5, textAlign: "center" },
  card: { width: "100%", maxWidth: 500, backgroundColor: "#fff", borderRadius: 20, padding: width * 0.05 },
  label: { fontSize: scaleFont(14), marginTop: 10, marginBottom: 5, color: "#333" },
  inputWrapper: { flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#ddd", borderRadius: 10, backgroundColor: "#f5f5f5", paddingHorizontal: 10, marginBottom: 10 },
  inputIcon: { marginRight: 8 },
  eyeIcon: { marginLeft: 8, padding: 4 },
  input: { flex: 1, fontSize: scaleFont(14), paddingVertical: 10, color: "#333" },
  radioRow: { flexDirection: "row", alignItems: "center", marginTop: 5 },
  radioText: { fontSize: scaleFont(14) },
  button: { backgroundColor: "#5E7398", paddingVertical: 12, borderRadius: 10, marginTop: 15, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: scaleFont(16) },
  loginText: { marginTop: 15, textAlign: "center", fontSize: scaleFont(12) },
  loginLink: { color: "#5E7398", fontWeight: "bold" },
});