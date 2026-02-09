import React from "react";
import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity } from 'react-native';
import { Linking, Platform } from 'react-native';
import openMap from 'react-native-open-maps';
import { getStyles } from "./Styles";
import { useState } from 'react';



const PTAFizjo = () => {
    const commonStyles = getStyles();
    return(
        <ScrollView style = {PTAFizjoStyles.mainContainer}>
            <View style = {PTAFizjoStyles.littleContainer}>
                <Text style = {commonStyles.h1}>
                     PTAFizjo
                </Text>

                <Text>

                    Sekcja Fizjoterapii Polskiego Towarzystwa Artroskopowego została powołana w 2021r. Jej 
                    celem jest propagowanie najwyższych standardów w dziedzinie fizjoterapii pacjentów po 
                    zabiegach artroskopowych, ale również rozwój i edukacja w zakresie rehabilitacji ortopedycznej. 
                    W ramach inicjatyw i aktywności Sekcji Fizjoterapii Polskiego Towarzystwa Artroskopowego obywają 
                    się regularnie:
                    {'\n\n'}
                    1)	Sesja Fizjoterapeutyczna w trakcie Zjazdu PTArtro. Najbliższy VI Zjazd PTArtro odbędzie się 
                    w dniach 15-17 października 2025r. w Krakowie
                </Text>    
                <View style = {PTAFizjoStyles.littleContainer}>
                    <TouchableOpacity onPress={()=>Linking.openURL('https://zjazd.ptartro.pl/pl/home/')}>
                        <Image source={require('../assets/zjazd_ptartro.png')} style={{ width: '100%', height: 150, resizeMode: 'contain' }} />
                    </TouchableOpacity>
                </View>
                <Text>
                    2)	Spotkania online z cyklu Sci.meeting w trakcie których omawiane są różne zagadnienia 
                    ortopedyczno-fizjoterapeutyczne. Spotkania dostępne są dla aktywnych członków PTArto.
                    {'\n\n'}
                    3)	Cykl postów naukowych Sci.news w których poruszamy istotne zagadnienia fizjoterapeutyczne, 
                    diagnostyczne, ortopedyczne, kliniczne związane z narządem ruchu. Posty znajdziecie na social 
                    mediach Sekcji Fizjoterapii 
                    {'\n\n'}
                    4)	Konferencja Junior-Master Speciality Days (II edycja – właśnie trwa!).
                    Odwiedź nas na:
                </Text>
                <View style = {PTAFizjoStyles.socialMedia}>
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
                    Zapraszamy do dołączenia do Sekcji Fizjoterapii PTArtro
                </Text>
            </View>
        </ScrollView>
    )
}

const PTAFizjoStyles = StyleSheet.create({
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

export default PTAFizjo;