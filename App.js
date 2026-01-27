import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  FlatList,
  Alert,
} from "react-native";
import { useState } from "react";

export default function App() {
  const [item, setItem] = useState("");
  const [itemList, setItemList] = useState([]);

  const handleAddItem = () => {
    if (item.trim() === "") {
      Alert.alert("Please enter an item");
      return;
    }

    setItemList([...itemList, item.trim()]);
    setItem("");
  };

  //Not necessary for assignment, but for practice purposes. Just individual item removal.
  const handleRemoveItem = (index) => {
    setItemList((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearList = () => {
    setItemList([]);
  };

  return (
    <View style={[styles.container]}>
      <TextInput style={styles.textBox} value={item} onChangeText={setItem} />
      <View style={styles.buttonContainer}>
        <Button title="Add" onPress={handleAddItem} />

        <Button
          color="red"
          //Bugged if color doesn't work, Android issue https://github.com/react-native-elements/react-native-elements/issues/3985
          title="Clear"
          onPress={handleClearList}
          disabled={itemList.length === 0}
        />
      </View>

      <Text style={styles.text}>Shopping List</Text>
      <FlatList
        style={styles.list}
        data={itemList}
        keyExtractor={(item, index) => index.toString()}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={() => (
          <Text style={styles.itemStyle}>Add items to see them here!</Text>
        )}
        renderItem={({ item, index }) => (
          <View style={styles.listRow}>
            <Text style={styles.itemStyle} ellipsizeMode="tail">
              {item}
            </Text>
            <Button
              color="red"
              title="X"
              onPress={() => handleRemoveItem(index)}
            />
          </View>
        )}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    justifyContent: "center",
    flex: 1,
    padding: 50,
    paddingTop: 60,
    backgroundColor: "#290126",
  },
  text: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    color: "lightblue",
    justifyContent: "center",
    marginTop: "20%",
  },
  textBox: {
    borderColor: "gray",
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    marginBottom: 10,
  },
  itemStyle: {
    fontSize: 20,
    flex: 1,
    flexWrap: "wrap",
    marginRight: 10,
    color: "black",
    justifyContent: "center",
    textAlign: "center",
  },
  list: {
    marginTop: 20,
    borderColor: "gray",
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    backgroundColor: "#e0e0e0",
  },
  separator: {
    height: 1,
    backgroundColor: "gray",
    marginVertical: 10,
  },
  listRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 5,
  },
  button: {
    backgroundColor: "red",
  },
});
