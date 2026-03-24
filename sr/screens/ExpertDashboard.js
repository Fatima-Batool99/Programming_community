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


const { width } = Dimensions.get("window");
const scaleFont = (size) => (width / 375) * size;

const ExpertDashboard = () => {
   return(


    <SafeAreaView>


      <Text>expert screen</Text>
    </SafeAreaView>
   )
}
export default ExpertDashboard