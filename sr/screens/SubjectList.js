import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import API from './api/API'// your axios instance

const SubjectList = () => {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const response = await API.get("/Subjects"); // ✅ use your axios instance
        setSubjects(response.data);
        setLoading(false);
      } catch (err) {
        console.log(err);
        setError("Failed to load subjects");
        setLoading(false);
      }
    };

    fetchSubjects();
  }, []); // empty array → run only once

  if (loading) return <Text>Loading...</Text>;
  if (error) return <Text>{error}</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Subjects List</Text>
      <FlatList
        data={subjects}
        keyExtractor={(item) => item.subject_id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.code}>{item.code}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default SubjectList;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  heading: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  item: { paddingVertical: 10, borderBottomWidth: 1, borderColor: "#eee" },
  title: { fontSize: 16 },
  code: { fontSize: 14, color: "#888" },
});