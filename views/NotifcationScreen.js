import React, { useState } from "react";
import { View, Button, StyleSheet, TextInput, Text } from 'react-native';


function NotificationsScreen({ navigation }) {

  return(
    <View>
      <Text>Notification</Text>
    </View>
  )
}
//   const [firstInput, setFirstInput] = useState(0);
//   const [secondInput, setSecondInput] = useState(0);
//   const [responseMessage, setResponseMessage] = useState('');

//   const sendJsonData = async () => {
//     console.log("Button is")
//     const jsonData = {
//       firstInput: firstInput,
//       secondInput: secondInput
//     };

//     try {
//       const response = await fetch('http://192.168.43.115:5000/theTesting', {
//         method: 'POST', // Specify that this is a POST request
//         headers: {
//           'Content-Type': 'application/json', // Specify that the request body is JSON
//         },
//         body: JSON.stringify(jsonData), // Convert the JavaScript object to a JSON string
//       });

//       const responseJson = await response.json(); // Parse the JSON response
//       setResponseMessage(`Response: ${JSON.stringify(responseJson)}`);
//       console.log({response})
//     } catch (error) {
//       setResponseMessage(`Error: ${error.message}`);
//       console.log(error);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Button onPress={() => navigation.goBack()} title="Go back home" />
//       <TextInput
//         value={firstInput}
//         onChangeText={setFirstInput}
//         placeholder="First Input"
//         keyboardType="numeric"
//         style={styles.input}
//       />
//       <TextInput
//         value={secondInput}
//         onChangeText={setSecondInput}
//         placeholder="Second Input"
//         keyboardType="numeric"
//         style={styles.input}
//       />
//       <Button title="Send Json" onPress={sendJsonData} />
//       {responseMessage ? <Text>{responseMessage}</Text> : null}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   input: {
//     height: 40,
//     borderColor: 'gray',
//     borderWidth: 1,
//     marginBottom: 10,
//     paddingHorizontal: 10,
//     width: '80%',
//   },
// });

export default NotificationsScreen;
