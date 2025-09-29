import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Bai2() {
  const [newData, setNewData] = useState("");
  const [data, setData] = useState<string[]>([]);

  const addNewItem = () => {
    if (newData.trim() !== "") {
      setData([...data, newData]);
      setNewData("");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View>
        <TextInput
          placeholder="Nhập tên mục mới"
          value={newData}
          onChangeText={setNewData}
          style={styles.input}
        />
        <TouchableOpacity style={styles.addButton} onPress={addNewItem}>
          <Text style={styles.addButtonText}>Thêm mới</Text>
        </TouchableOpacity>
      </View>

      {data.length === 0 ? (
        <View style={{ alignItems: "center", marginTop: 40 }}>
          <Text style={styles.title}>Không có dữ liệu</Text>
          <Text style={styles.message}>
            Hiện tại không có mục nào để hiển thị
          </Text>
        </View>
      ) : (
        <View>
          {data.map((item, index) => (
            <View
              key={index}
              style={{
                padding: 12,
                backgroundColor: "white",
                borderRadius: 8,
                marginBottom: 10,
              }}
            >
              <Text style={{ fontSize: 16 }}>{item}</Text>
            </View>
          ))}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f2f4f7",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  message: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    backgroundColor: "white",
  },
  addButton: {
    backgroundColor: "#2563eb",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  addButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
});
