import React from "react";
import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity } from 'react-native';
import { Linking, Platform } from 'react-native';
import openMap from 'react-native-open-maps';
import { getStyles } from "./Styles";
import { useState } from 'react';

function Location({ route, navigation }) {
    
    
    const commonStyles = getStyles();

    const openMapApp = () => {
        openMap({ latitude: 53.0078214, longitude: 18.5975627, zoom: 17 });
    }

    return (

        <View style={StyleSheet.absoluteFill}>

            <ScrollView style={{ padding: 20 }}>
                <Text style={commonStyles.h1}>Lokalizacja</Text>

                <Text style={{ marginBottom: 20, marginTop: 20, textAlign: "justify", fontWeight: "bold" }}>
                    COPERNICUS TORUŃ HOTEL ****{"\n"}
                    Bulwar Filadelfijski 11{"\n"}
                    87-100 Toruń
                </Text>
                <TouchableOpacity onPress={()=>Linking.openURL('https://www.copernicustorunhotel.com/')}>
                    <Image source={require('../assets/place-copernicus.jpg')} style={{ width: '100%', height: 270, resizeMode: 'cover' }} />
                </TouchableOpacity>
                <Text style={[commonStyles.h1,{marginTop:40}]}>Wskazówki dojazdu</Text>
                <Text style={{ marginBottom: 20, marginTop: 20, textAlign: "justify", fontWeight: "" }}>
                    Kliknij mapkę, aby rozpocząć nawigację do hotelu.
                </Text>
                { <TouchableOpacity onPress={openMapApp}>
                    <Image source={require('../assets/map-copernicus.jpg')} style={{ width: '100%', height: 250, resizeMode: 'cover' }} />
                </TouchableOpacity> }
                

                <Text>{"\n"}{"\n"}</Text>

            </ScrollView>
        </View>
    );
}

export default Location;
