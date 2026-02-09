import react, { useEffect, useState } from "react"
import { Button, Text, View, Image, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';

import { getStyles } from "./Styles";
import Person from "../components/Person";
import ListOfPeople from "../data/committee.json";
import getPersonImage from "../data/images";

import { TextInput } from "react-native-gesture-handler";
import { useFocusEffect } from "@react-navigation/native";

//MAIN FUNCTION
function Committees({ route, navigation }) {
  var styles = getStyles();

   //MAIN GROUPS OF PEOPLE
  const [theChairmen, setTheChairmen] = useState([]);
  const [theOrganizers, setTheOrganizers] = useState([]);
  const [theSciences, setTheSciences] = useState([]);
  

  //MEANT TO RECIEVE A GROUP OF PEOPLE AND RETURN VISUAL TABS OF THE USRS
  const getSpecificCom = (items, label, filter = null) => {
    let view = [];
    if (filter != null) {
      items = items.filter(x =>
        x.name.toLowerCase().includes(filter.toLowerCase()))
    }

    items.forEach(human => {    
      var imagePath = getPersonImage(human.id);
      view.push(<Person key={human.id} personId={human.id} personName={human.name} personImage={imagePath}
        personOnClick={
          (x) => {
            navigation.navigate('PersonDetails',
              { myVeryImpId: x })
          }
        }></Person>);
    })
    if (view.length>0) {
      view.unshift(<Text style={styles.h1}>{label}</Text>);
    }
    return view;
  }

  const setFilter = (data) => {
    setTheChairmen(getSpecificCom(ListOfPeople.chairman, "Zarząd",data));
    setTheOrganizers(getSpecificCom(ListOfPeople.organizers, "Komitet ogranizacyjny",data));
    setTheSciences(getSpecificCom(ListOfPeople.sciences, "Komitet naukowy",data));    
  }

  //THE SPECIFIC GROUPS OF PEOPLE BEING TURNED INTO VISUAL TABS
  useEffect(() => {    
    setFilter(null);
  }, []);
  
  return (
    <View id="MainView" style={StyleSheet.absoluteFill}>
      <TextInput onChangeText={setFilter}  style={styles.committeesFilter} placeholder="Filtr"></TextInput>
      <ScrollView style={{}}>        
        {theChairmen}
        {theOrganizers}
        {theSciences}        
      </ScrollView>
    </View>
  );
}

export default Committees;