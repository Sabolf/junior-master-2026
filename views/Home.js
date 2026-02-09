import React from "react";
import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity } from 'react-native';
import { Linking, Platform } from 'react-native';

import { getStyles } from "./Styles";
import { useState } from 'react';

function Home({ route, navigation }) {
    
    
    return (
        
        <View style={StyleSheet.absoluteFill}>
            <Image source={require('../assets/banner.png')} style={{ width: '100%', height: 130, resizeMode: 'cover' }} />
            <ScrollView style={{ padding: 20 }}>
                    <Text style={commonStyles.h1}>JuniorMaster 2024</Text>

                    <View style={commonStyles.panel}>
                        <Text style={{ marginBottom: 20, marginTop:20, textAlign: "justify", fontWeight: "bold" }}>
                            BARK, BIODRO, KOLANO,
                            USG UKŁ. MIĘŚNIOWO-SZKIELETOWEGO
                            - OD PODSTAW DO PERFEKCJI
                            25 - 26 PAŹDZIERNIKA 2024
                        </Text>
                        <Text style={{ marginBottom: 0, textAlign: "justify" }}>
                            Szanowni Państwo,
                            w imieniu Komitetu Organizacyjnego Junior-Master oraz Zarządu Polskiego Towarzystwa Artroskopowego 
                            i Sekcji Fizjoterapii PTArtro chcielibyśmy Was gorąco zachęcić do wzięcia udziału w II Konferencji 
                            Junior-Master Speciality Days.
                            {"\n\n"}
                            Polskie Towarzystwo Artroskopowe zostało założone w 2015 roku i jest największą w Polsce 
                            organizacją skupiającą osoby zainteresowane technikami leczenia artroskopowego.
                            Junior-Master PTArtro/Fizjo jest pierwszym tego typu wydarzeniem organizowanym w Polsce 
                            skierowanym do rezydentów, młodych specjalistów ortopedii, którzy rozpoczynają lub chcą 
                            rozpocząć swoją przygodę z artroskopią oraz fizjoterapeutów zainteresowanych urazami sportowymi.
                            {"\n\n"}
                            Całość została zaplanowana w formie warsztatów, pozwalających na uporządkowanie wiedzy 
                            oraz bezpośrednie omówienie jej wykorzystania w praktyce, w oparciu o konkretne przypadki 
                            kliniczne prezentowane wspólnie przez ortopedę-fizjoterapeutę.
                            {"\n\n"}
                            W planie konferencji będzie można znaleźć 4 bloki tematyczne: kolano, bark, biodro, 
                            USG układu mięśniowo-szkieletowego. Formuła Junior-Master pozwala na swobodną wymianę 
                            doświadczeń, dyskusję oraz partnerską interakcję pomiędzy doświadczonymi „Masterami”, 
                            a aspirującymi do tego miana w przyszłości „Juniorami”. Jest to niepowtarzalna okazja 
                            do uczenia się podstaw od najlepszych w swojej dziedzinie.
                            {"\n\n"}
                            Pierwsza edycja konferencji cieszyła się dużym zainteresowaniem i nie możemy się 
                            doczekać kolejnego spotkania już w październiku.
                            {"\n\n"}
                            Serdecznie zapraszamy!
                        </Text>

                    </View>



                    <View style={{ width: '100%', alignItems: 'center', marginTop:40, marginBottom:40 }}>
                        <TouchableOpacity style={commonStyles.pill} onPress={() => {
                            Linking.openURL('https://www.juniormaster.pl/');
                        }}>
                            <Text>Przejdź na stronę juniormaster.pl</Text>
                        </TouchableOpacity>
                    </View>

                    <Text style={{ textAlign: "center" }}>(c) 2024 JuniorMaster</Text>

                    <Text>{"\n"}{"\n"}</Text>
                
            </ScrollView>
        </View>
    );
}

export default Home;
const commonStyles = getStyles();