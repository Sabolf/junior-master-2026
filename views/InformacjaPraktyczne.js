import React from "react";
import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity } from 'react-native';
import { Linking, Platform } from 'react-native';
import { getStyles } from "./Styles";
import { useState } from 'react';


const InformacjaPraktyczne = () => {
    const commonStyles = getStyles();
    let items = [
        {
            "q": "QR",
            "a": "Aby wyświetlić w aplikacji program dedykowany dla Twojej grupy – zeskanuj kod QR, który masz na identyfikatorze."
        },
        {
            "q": "Obiad",
            "a": "W przerwie konferencji (piątek, 14:00) zapraszamy na ciepły posiłek w restauracji hotelowej."
        },
        {
            "q": "Kolacja",
            "a": "Osoby które zadeklarowały udział w spotkaniu towarzyskim (w momencie rejestracji na konferencję) zapraszamy o godzinie 19.00 na spotkanie towarzyskie (duży namiot przy hotelu) w formie grill baru wraz z muzyką graną przez DJ-a. (Dress code: smart casual)."
        },
        
        {
            "q": "Stare Miasto w Toruniu",
            "a": "Bez zmian – to co w aplikacji 2022"
        },
        {
            "q" : "Parking",
            "a": `- na terenie Hotelu dostepny jest ptatny parking (200 miejsc na parkingu podziemnym, 60 miejsc na parkingu naziemnym).
- w bezposrednim sasiedztwie hotelu znajduje sie Strefa Ptatnego Parkowania - A (SPP-A) (ptatny w dniach pon-pt w godz. 8.00-18.00).
- w niedalekiej odlegtosci w kierunku Starego Miasta (po przekroczeniu alei 500-lecia Torunia) zaczyna sie Sródmiejska Strefa Ptatnego Parkowania (SSPP) (ptatny w dniach pon-sob w godz. 8.00-18.00).
- parkingi dodatkowe: w bliskim sasiedztwie hotelu, znajduje sie strzezony Parking "Pod Mostem" (Bulwar Filadelfijski 11/15).`
        },
        {
            "q" : "Komunikacja miejska",
            "a" : `Do Hotelu Copernicus mozna dojechac komunikacja miejska (MZK) wysiadajac na przystanku PLAC RAPACKIEGO. Jest to duzy wezet przesiadkowy w centrum miasta. Zatrzymuja sie tutaj autobusy jadace z roznych czesci miasta. Z tego miejsca do Hotelu Copernicus jest 300m pieszo.`
        },
        {
        "q" : `Stare Miasto w Toruniu`,
        "a":`Historyczne, gotyckie centrum miasta, wpisane na liste UNESCO dostepne z hotelu w kilka minut spacerem.
Zachecamy do odwiedzin.`
    }
    ];

    let v = [];
    items.forEach(i=>{
        v.push(<><Text style={commonStyles.h2}>{i.q}</Text>
            <Text style={{paddingBottom:12}}>{i.a}</Text></>
        );
    })

    return (
        <View style={StyleSheet.absoluteFill}>

            <ScrollView style={{ padding: 20 }}>
                <Text style={commonStyles.h1}>Informacje praktyczne</Text>
                {v}
                <Text>{"\n\n\n"}</Text>
            </ScrollView >
        </View >
    )
}

export default InformacjaPraktyczne;