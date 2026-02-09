import React from "react";
import react, { useEffect} from "react"
import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity } from 'react-native';
import { Linking, Platform } from 'react-native';
import { getStyles } from "./Styles";
import { useState } from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";



function Activate({ route, navigation }) {
    const commonStyles = getStyles();
    const [activeGroup, setActiveGroup] = useState(null);

    useFocusEffect(()=>{
        console.log("CALL");
        const fetchUser = async() => {
            const user = await AsyncStorage.getItem("user");
            setActiveGroup(user);
           // alert (activeGroup);

            
        }

        fetchUser();
       
    },);

    useFocusEffect(()=>{

    })

    const viewActivated = () => {
        return(
        <View>
            <View style = {[activateStyle.textContainer, {padding: 15}]}>
                <Text style = {activateStyle.text}>
                    Aplikacja już aktywowana. {"\n\n"}Twoja grupa to: {activeGroup.toUpperCase()}. 
                    Jeśli chcesz zmienić grupę deaktywuj aplikację aktywuj ponownie. 
                </Text>
            </View>
            <View>
                
                <TouchableOpacity onPress = {()=>{
                            AsyncStorage.removeItem("user");
                            setActiveGroup(null);
                        }}>
                    <View style = {[activateStyle.textContainer, {borderRadius: 10, width: 100, borderColor: "red"}]}>
                        <Text style = {activateStyle.text}>Deaktywuj</Text>
                    </View>
                            
                </TouchableOpacity>
                
                        
                </View>
            
        </View>
        )
        
    }
    const viewActivate = () => {

        return(
            <View style={StyleSheet.absoluteFill}>

                <ScrollView style={{ padding: 20 }}>
                    <Text style={commonStyles.h1}>Aktywacja</Text>
                    <Text>
                        Aktywacja aplikacji umożliwia zadawanie pytań oraz aktywny udział w wykładach.
                        {"\n\n"}Aby aktywować zrobić, zeskanuj kod QR znajdujący się na swoim identyfikatorze.
                        {"\n\n"}Naciśnij ikonkę kodu QR aby uruchomić skaner kodów.
                        {"\n\n"}
                    </Text>

                    <TouchableOpacity onPress={() => { navigation.navigate('CameraScreen') }}>
                        <View style={{ alignItems: "center", borderColor: "gray", borderWidth: 1, padding: 10 }}>
                            <Icon name="qr-code-outline" size={40} />
                        </View>
                    </TouchableOpacity>
                </ScrollView>
            </View>
        )
    }

    const activateStyle = StyleSheet.create({
        text: {
            fontWeight: "bold",
            textAlign: "center"
        },

        textContainer: {
            justifyContent: "center",
            alignItems: "center",
            margin: 15,
            alignSelf: "center",
            backgroundColor: "white",
            borderWidth: 2,
            borderColor: "white",
            padding: 5
            
        }
    })

    if (activeGroup != null){
        return viewActivated();
    }
    else {
        return viewActivate();
    }

    

   
 
}
export default Activate;

