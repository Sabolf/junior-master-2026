import React, { useState, useEffect } from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import ListOfPeople from "../data/people.json";
import getPersonImage from "../data/images";
import Styles, { getStyles } from "../views/Styles";
import { useFocusEffect, useIsFocused, isFocused } from "@react-navigation/native";
import CachedRequest from "../models/CachedRequest";
import { ScrollView } from "react-native-gesture-handler";

function PersonDetails({ route, navigation }) {

    var styles = getStyles();


    const foundPeople = ListOfPeople.filter(item => item.id === route.params.myVeryImpId);
    const spPe = foundPeople[0];

    const [description, setDescription] = useState(null);


    navigation.setOptions({ title: spPe.name })


    //https://juniormaster.pl/api/?action=user-programhttps://juniormaster.pl/api/?action=user-program
    useEffect(() => {
        CachedRequest.readDataOrCachedBase("https://juniormaster.pl/api/?action=user-program", "GET", null, (x) => {
            //console.log("\n\n\n\n\n\n THIS IS THE OBJECT: \n\n\n\n ", x);
            //filter recivied date to get only current person -look at result and people property!

            // const instances = x.filter(item => item.people == spPe.id);
            //     arrayOfInfo.push(instances)
            //console.log("1", spPe.id);
            var description = [];

            var result = x.filter(item => item.people.includes(spPe.id));
            console.log(result);

            result.forEach(element => {
                console.log(element);
                description.push(
                    <>
                        <View style = {{margin: 20}}>
                            <View style={{flexDirection: "row", justifyContent: "space-around", backgroundColor: "#0066b3", padding: 10, borderRadius: 15}}>
                                <View style={{}}>
                                    <Text style ={{fontWeight: "bold", color: "white"}}>Day: {element.day} </Text>
                                </View>
                                <View style={{}}>
                                    <Text style={{fontWeight: "bold", color: "white"}}>Time: {element.time}</Text>
                                </View>
                            </View>
                            <View style={{marginTop: 5, backgroundColor: 'white', alignItems: "center", borderRadius: 15 }}>
                                <Text style={{textAlign: "left", padding: 15}}>{element.text.replaceAll("[n]","\n")}</Text>
                            </View>
                        </View>
                    </>);
            })

            setDescription(description);
        }, true)
    }, [useIsFocused()]);

    return (
        <View style={[StyleSheet.absoluteFill,{}]}>
            <ScrollView>
                <View style={{justifyContent: 'center', alignItems: 'center', backgroundColor: 'white', padding: 1, margin: 20, borderRadius: 15, borderColor: 'black' }}>

                    <View style={{padding: 5, backgroundColor: '#0066b3', borderRadius: 100, margin: 10}}>
                        <Image resizeMode="cover" source={getPersonImage(spPe.id)} style={styles.avatar}></Image>
                    </View>
                    <View style={{width: 400, margin: 1 }}>
                        <Text style = {{textAlign: 'center', fontSize: 30, color: 'black'}}>{spPe.name}</Text>
                    </View>
                    <View>
                        <Text style = {{textAlign: "center", fontWeight: "bold", fontSize: 15}}>{spPe.prefixPl}</Text>
                    </View>
                    <View>
                        <Text style = {{padding: 20, paddingTop: 5, textAlign: "center"}}>{spPe.bioPl.replaceAll("\\n","\n").replaceAll("[n]","\n")}</Text>
                    </View>

                </View>
                {description}
            </ScrollView>
        </View >
    )
}

export default PersonDetails;