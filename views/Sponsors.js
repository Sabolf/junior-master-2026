import { useFocusEffect } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { View, Text, Button, StyleSheet, TouchableOpacity, Image, Linking } from "react-native";
import { ScrollView, TextInput } from "react-native-gesture-handler";

function Sponsors({ route, navigation }) { 
    return (
    <View>
        <ScrollView>
            <Text style = {sponsorStyle.text}>Sponsor Brązowy</Text>

            <View style = {sponsorStyle.adContainer}>
                <TouchableOpacity onPress = {()=> {
                    Linking.openURL("https://www.pierre-fabre.com/");
                }} style = {sponsorStyle.sponsorButton}>
                    <Image resizeMode = "contain" style = {sponsorStyle.sponsorImage}source = {require('../Images/logo_pfm_quadri.png')}></Image>
                </TouchableOpacity>
            </View>

            <Text style = {sponsorStyle.text}>Wystawcy</Text>

            <View style = {[sponsorStyle.adContainer, {flexDirection: "row", flexWrap: "wrap"}]}>
                <TouchableOpacity onPress = {()=> {
                    Linking.openURL("https://arthrex.pl/");
                }} style = {sponsorStyle.sponsorButton}>
                    <Image resizeMode = "contain" style = {sponsorStyle.sponsorImage} source = {require('../Images/logo_arthrex.png')}></Image>
                </TouchableOpacity>
                <TouchableOpacity onPress = {()=> {
                    Linking.openURL("https://biotech.pl/");
                }} style = {sponsorStyle.sponsorButton}>
                    { <Image resizeMode = "contain" style = {sponsorStyle.sponsorImage} source = {require('../Images/logo_biotech.jpg')}></Image> }
                </TouchableOpacity>
                <TouchableOpacity onPress = {()=> {
                    Linking.openURL("https://biovico.pl/");
                }} style = {sponsorStyle.sponsorButton}>
                    { <Image resizeMode = "contain" style = {sponsorStyle.sponsorImage} source = {require('../Images/logo_biovico.jpg')}></Image> }
                </TouchableOpacity>
                <TouchableOpacity onPress = {()=> {
                    Linking.openURL("https://www.conmed.com/");
                }} style = {sponsorStyle.sponsorButton}>
                    <Image resizeMode = "contain" style = {sponsorStyle.sponsorImage} source = {require('../Images/logo_conmed.png')}></Image>
                </TouchableOpacity>
                <TouchableOpacity onPress = {()=> {
                    Linking.openURL("https://www.fidiapharma.com/");
                }} style = {sponsorStyle.sponsorButton}>
                    <Image resizeMode = "contain" style = {sponsorStyle.sponsorImage} source = {require('../Images/logo_fidia.png')}></Image>
                </TouchableOpacity>
                <TouchableOpacity onPress = {()=> {
                    Linking.openURL("https://www.reigjofre.com/");
                }} style = {sponsorStyle.sponsorButton}>
                    <Image resizeMode = "contain" style = {sponsorStyle.sponsorImage} source = {require('../Images/logo_reig_jofre.png')}></Image>
                </TouchableOpacity>
                <TouchableOpacity onPress = {()=> {
                    Linking.openURL("https://www.smith-nephew.com/");
                }} style = {sponsorStyle.sponsorButton}>
                    <Image resizeMode = "contain" style = {sponsorStyle.sponsorImage} source = {require('../Images/logo_smith-nephew.png')}></Image>
                </TouchableOpacity>
                <TouchableOpacity onPress = {()=> {
                    Linking.openURL("https://sonolife.pl/");
                }} style = {sponsorStyle.sponsorButton}>
                    <Image resizeMode = "contain" style = {sponsorStyle.sponsorImage} source = {require('../Images/logo_sono.png')}></Image>
            </TouchableOpacity>
            </View>

            <Text style = {sponsorStyle.text}>Patronat</Text>

            <View style = {sponsorStyle.adContainer}>
                <TouchableOpacity onPress = {()=> {
                    Linking.openURL("https://www.esska.org/?utm_source=patronage&utm_campaign=JM24C");
                }} style = {sponsorStyle.sponsorButton}>
                    <Image resizeMode = "contain" style = {sponsorStyle.sponsorImage} source = {require('../Images/esska_approved.png')}></Image>
                </TouchableOpacity>
            </View>

            <Text style = {sponsorStyle.text}>Patronat medialny</Text>

            <View style = {[sponsorStyle.adContainer, {flexDirection: "row", flexWrap: "wrap", marginBottom: 30}]}>
                <TouchableOpacity onPress = {()=> {
                    Linking.openURL("https://www.edukacjamedyczna.pl/");
                }} style = {sponsorStyle.sponsorButton}>
                    <Image resizeMode = "contain" style = {sponsorStyle.sponsorImage} source = {require('../Images/logo_em.png')}></Image>
                </TouchableOpacity>
                <TouchableOpacity onPress = {()=> {
                    Linking.openURL("https://dlaszpitali.pl/");
                }} style = {sponsorStyle.sponsorButton}>
                    <Image resizeMode = "contain" style = {sponsorStyle.sponsorImage} source = {require('../Images/logo_dla_szpitali.jpg')}></Image>
                </TouchableOpacity>
                <TouchableOpacity onPress = {()=> {
                    Linking.openURL("https://dlaszpitali.pl/ogolnopolski-przeglad-medyczny-o-czasopismie/"); //WRONG LINK!!!
                }} style = {sponsorStyle.sponsorButton}>
                    {<Image resizeMode = "contain" style = {sponsorStyle.sponsorImage} source = {require('../Images/logo_opm.jpg')}></Image>}
                </TouchableOpacity>
                <TouchableOpacity onPress = {()=> {
                    Linking.openURL("https://smif.com.pl/");
                }} style = {sponsorStyle.sponsorButton}>
                    <Image resizeMode = "contain" style = {sponsorStyle.sponsorImage} source = {require('../Images/smif_logo_nowe.png')}></Image>
                </TouchableOpacity>
            </View>

        </ScrollView>
    </View>
)
}

const sponsorStyle = StyleSheet.create(
    {
        sponsorButton: {
            justifyContent: "center",
            alignItems: "center",
            margin: 10,
            backgroundColor: "white",
            width: "40%",
            flexWrap: "wrap",
            borderWidth: 5,
            borderColor: "white",
            borderRadius: 10
            
        },

        sponsorImage: {
            width: "100%",
            height: 100,
            padding: 5,
                      
            
        },

        adContainer: {justifyContent: "center", alignItems: "center"},

        text: {textAlign: "center", fontWeight: "bold", fontSize: 25, margin: 10, marginTop: 20}
    }
)
export default Sponsors;

