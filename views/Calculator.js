import { useFocusEffect } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { TextInput } from "react-native-gesture-handler";

function Calculator({ route, navigation }) {


   //
   var countries = [{ "code": "USA", "name": "U.S.A" }, { "code": "PL", "name": "Poland" }];

   const [view, setView] = useState(null); //why an array ?
   //states 
   const [numOne, setNumOne] = useState(0);
   const [numTwo, setNumTwo] = useState(0);
   const [result, setResult] = useState(null);

   useFocusEffect(() => {
      var tmpView = [];
      countries.forEach(country => {
         tmpView.push(
         <Text>{country.code}</Text>)
      });
      if (view == null) setView(tmpView);
   });

   return (<View>
      {view}
   </View>);


   /*
return (
   <View>
      <TextInput value={numOne} onChangeText={setNumOne} style={{ borderWidth: 1 }} ></TextInput>
      <TextInput value={numTwo} onChangeText={setNumTwo} style={{ borderWidth: 1 }}></TextInput>

      <Button title="Add" onPress={() => {
         setResult(parseInt(numOne) + parseInt(numTwo));
      }}>


      </Button>
      <Button title="Subtract" onPress={() => {
         setResult(parseInt(numOne) - parseInt(numTwo));
      }}>


      </Button>
      <Button title="Multiply" onPress={() => {
         setResult(parseInt(numOne) * parseInt(numTwo));
      }}>


      </Button>
      <Button title="Divide" onPress={() => {
         setResult(parseInt(numOne) / parseInt(numTwo));
      }}>


      </Button>
      <Text>{result}</Text>

   </View>
)
*/

}



export default Calculator;

