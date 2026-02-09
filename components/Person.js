import React from "react";
import { View, Text, Image, StyleSheet, Alert } from 'react-native';
import { TouchableOpacity } from "react-native-gesture-handler";



const Person = ({ personName, personImage, personDescription, personId, personOnClick = null }) => {
    const alertUser = (idOfPerson) => {
        //   Alert.alert(idOfPerson);
        if (personOnClick != null) personOnClick(idOfPerson);
    }
    return (
        <TouchableOpacity onPress={() => alertUser(personId)}>
            <View style={localStyles.tab}>

                <View style={{ width: 100, margin: 10 }}>
                    <Image source={personImage} style={{ width: 90, height: 90, borderColor: '#0066b3', borderRadius: 100, borderWidth: 3 }} />
                </View>

                <View style={{ flexGrow: 1, justifyContent: "center" }}>

                    <Text style={localStyles.theName}>{personName}</Text>
                    {
                        personDescription != null && <Text>{personDescription}</Text>
                    }
                </View>
            </View>
        </TouchableOpacity>
    )
}

var localStyles = StyleSheet.create(
    {
        h1: {
            textAlign: "center",
            fontSize: 24,
            fontWeight: "bold",
            marginTop: 20,
            marginBottom: 12,
            color: "#303030"
        },

        tab: {
            weight: '100%',
            flex: 1,
            flexDirection: "row",
            alignContent: "start",
            marginTop: 10,
            backgroundColor: "#ffffff"


        },

        theName: {
            fontSize: 20,

        }



    });

export default Person;