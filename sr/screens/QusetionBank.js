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
const QusetionBank = ()=>{ 
    const [value, setValue] = useState(null);

  const data = [
    { label: "Java", value: "java" },
    { label: "JavaScript", value: "javascript" },
    { label: "Python", value: "python" },
    { label: "C++", value: "cpp" },
  ];
    const togglefun =()=>{}
  return(
    <View><Text>ques</Text>
    
    
    
    <TouchableOpacity onPress={togglefun}>Add New Question</TouchableOpacity>
    <View>
     <Text>New Question</Text>
     <TextInput
                   style={styles.input}
                   placeholder="Enter your Question"
                   placeholderTextColor="#aaa"
                   value={question}
                   onChangeText={setquestion}
                  
                 />
    <Dropdown
        style={styles.dropdown}
        data={data}
        labelField="label"
        valueField="value"
        placeholder="Select item"
        value={value}
        onChange={item => {
          setValue(item.value);
        }}
      />
   

    </View>
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    </View>
  )
}
export default QusetionBank