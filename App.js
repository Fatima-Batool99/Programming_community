import React from "react";
import { SafeAreaView, View, Text, StyleSheet } from "react-native";
import Login from './sr/screens/Login'
import SignUp from './sr/screens/SignUp'
import CreateMcqs from './sr/screens/CreateMcqs'
import QuestionBank from './sr/screens/QusetionBank'
import SubjectList from './sr/screens/SubjectList'
import NavigatePages from './sr/screens/NavigatePages'
const App = () => {
  return (
    
          //<SubjectList/>
        // <Login/> 
      // <SignUp/>
       //<CreateMcqs/>
       //<QuestionBank/>
        <NavigatePages/>

        
      
    
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  text: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
  },
});

export default App;