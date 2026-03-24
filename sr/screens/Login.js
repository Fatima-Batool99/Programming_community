import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import Icon from "react-native-vector-icons/Feather";
import API from './api/API'

const { width } = Dimensions.get("window");
const scaleFont = (size) => (width / 375) * size;

const Login = () => {
  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
const handleLogin = async () => {
  try {
    const response = await API.post("/users/login", {
      email: username,
      password: password,
    });

    console.log("Login Success:", response.data);

    alert("Login Successful");

  } catch (error) {
    console.log(error.response?.data || error.message);
    alert("Invalid email or password");
  }
};
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.innerContainer}>

        <View style={styles.logoBox}>
  <Text style={styles.logoText}>{"</>"}</Text>
</View>

        {/* Top Section */}
        <View style={styles.topSection}>
          <Text
            style={styles.title}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            Programming Community
          </Text>
          <Text style={styles.subtitle}>Learn, Compete, Excel</Text>
        </View>

        {/* Card */}
        <View style={styles.card}>
          <Text style={styles.welcome}>Welcome Back</Text>

          {/* Email / Username */}
          <Text style={styles.label}>Email / Username</Text>
          <View style={styles.inputWrapper}>
            <Icon name="mail" size={16} color="#999" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#aaa"
              value={username}
              onChangeText={setusername}
             
            />
          </View>

          {/* Password */}
          <Text style={styles.label}>Password</Text>
          <View style={styles.inputWrapper}>
            <Icon name="lock" size={16} color="#999" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="#aaa"
              value={password}
              onChangeText={setpassword}
              secureTextEntry={!showPassword}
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

          <Text style={styles.forgot}>Forgot Password?</Text>

          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>

          <Text style={styles.signup}>
            Don't have an account?{" "}
            <Text style={styles.signupLink}>Sign Up</Text>
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#5E7398",
  },

  innerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: width * 0.05,
    paddingVertical: 20,
  },

  // Logo box — matches SignUp
 logoBox: {
  width: 56,
  height: 56,
  borderRadius: 16,
  backgroundColor: "#fff",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: 14,
  shadowColor: "#000",
  shadowOpacity: 0.15,
  shadowRadius: 8,
  elevation: 4,
},
logoText: {
  fontSize: scaleFont(18),
  fontWeight: "bold",
  color: "#5E7398",
  letterSpacing: 1,
},
  topSection: {
    alignItems: "center",
    marginBottom: 24,
    width: "100%",
  },

  title: {
    fontSize: scaleFont(22),
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    maxWidth: width * 0.9,
  },

  subtitle: {
    fontSize: scaleFont(13),
    color: "#dce3f0",
    marginTop: 4,
    textAlign: "center",
  },

  card: {
    width: "100%",
    maxWidth: 500,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: width * 0.05,
  },

  welcome: {
    fontSize: scaleFont(20),
    fontWeight: "bold",
    marginBottom: 10,
    color: "#222",
  },

  label: {
    fontSize: scaleFont(13),
    marginTop: 12,
    marginBottom: 5,
    color: "#444",
    fontWeight: "500",
  },

  // Input wrapper with icon — matches SignUp
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 10,
    backgroundColor: "#f7f8fa",
    paddingHorizontal: 10,
  },
  inputIcon: {
    marginRight: 8,
  },
  eyeIcon: {
    marginLeft: 8,
    padding: 4,
  },
  input: {
    flex: 1,
    paddingVertical: 11,
    fontSize: scaleFont(14),
    color: "#333",
  },

  forgot: {
    marginTop: 8,
    color: "#5E7398",
    fontSize: scaleFont(12),
    fontWeight: "500",
  },

  button: {
    backgroundColor: "#5E7398",
    paddingVertical: 13,
    borderRadius: 10,
    marginTop: 18,
    alignItems: "center",
    shadowColor: "#5E7398",
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 4,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: scaleFont(15),
    letterSpacing: 0.5,
  },

  signup: {
    marginTop: 15,
    textAlign: "center",
    fontSize: scaleFont(12),
    color: "#666",
  },

  signupLink: {
    color: "#5E7398",
    fontWeight: "bold",
  },
});