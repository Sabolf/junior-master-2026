import React from "react";
import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity } from 'react-native';
import { Linking, Platform } from 'react-native';
import openMap from 'react-native-open-maps';
import { getStyles } from "./Styles";
import { useState } from 'react';
import Icon from 'react-native-vector-icons/Ionicons';


const PTArtro = () => {

    const commonStyles = getStyles();

    return(
        <ScrollView style = {PTArtoStyles.mainContainer}>
            <View style = {PTArtoStyles.littleContainer}>
                <Text style = {commonStyles.h1}>
                 PTArtro 
                </Text>

                <Text>
                    
                    Polskie Towarzystwo Artroskopowe zostało założone w 2015 roku i jest największą w Polsce 
                    organizacją skupiającą osoby zainteresowane leczeniem artroskopowym pacjentów. PTArtro 
                    skupia wielu ortopedów, których celem jest rozwijanie, edukowanie i nauczenia w zakresie 
                    leczenia narządu ruchu przy użyciu technik artroskopowych i endoskopowych techniki mini-inwazyjnych. 
                    {'\n\n'}
                    W ramach inicjatyw i aktywności Polskiego Towarzystwa Artroskopowego odbywają się regularne:
                    {'\n\n'}
                    1)	Zjazd Polskiego Towarzystwa Artroskopowego odbywający się co 2 lata. Najbliższy VI Zjazd 
                    PTArtro odbędzie się w dniach 15-17 października 2025r. w Krakowie 
                </Text>

                <View style = {PTArtoStyles.littleContainer}>
                    <TouchableOpacity onPress={()=>Linking.openURL('https://zjazd.ptartro.pl/pl/home/')}>
                        <Image source={require('../assets/zjazd_ptartro.png')} style={{ width: '100%', height: 150, resizeMode: 'contain' }} />
                    </TouchableOpacity>
                </View>

                <Text>
                    2)	SAPTA: Szkoła Artroskopii Polskiego Towarzystwa Artroskopowego organizująca kursy na preparatach
                    nieutrwalonych 
                </Text>

                <TouchableOpacity onPress={()=>Linking.openURL('https://www.ptartro.pl/kursy/')}>
                    <Image source={require('../assets/Logo_PTA.png')} style={{ width: '100%', height: 150, resizeMode: 'contain' }} />
                </TouchableOpacity>

                <Text>
                    3)	Konferencja Junior-Master Speciality Days (II edycja – właśnie trwa!).
                    {'\n\n'}
                    4)	Oraz wiele innych inicjatyw związanych z nauką, rozwojem i zbieraniem doświadczenia klinicznego.  
                    {'\n\n'}
                    Odwiedź nas na:
                </Text>

                <View style = {PTArtoStyles.socialMedia}>
                    <TouchableOpacity onPress={()=>{Linking.openURL("https://www.facebook.com/PolskieTowarzystwoArtroskopowe")}}>
                        <Image 
                        source={require('../assets/socialMedia_Icons/facebook.png')}
                        style={{width: 40,height: 40}}
                        />
                    </TouchableOpacity>

                    <TouchableOpacity  onPress={()=>{Linking.openURL("https://www.instagram.com/ptartro/")}}>
                        <Image 
                        source={require('../assets/socialMedia_Icons/instagram.png')}
                        style={{width: 40,height: 40}}
                        />
                    </TouchableOpacity>

                    <TouchableOpacity  onPress={()=>{Linking.openURL("https://pl.linkedin.com/company/ptartro")}}>
                        <Image 
                        source={require('../assets/socialMedia_Icons/linkedin.png')}
                        style={{width: 40,height: 40}}
                        />
                    </TouchableOpacity>
                </View> 

                <Text>
                    Zapraszamy do dołączenia do PTArtro
                </Text>
            </View>
            
        </ScrollView>
    )
}

const PTArtoStyles = StyleSheet.create({
    mainContainer: {
        margin: 20,
        
        
    },

    littleContainer: {
        padding: 10,
    },

    socialMedia: {
        flexDirection: "row",
        justifyContent: "space-around",
        padding: 20
    }
})
export default PTArtro;