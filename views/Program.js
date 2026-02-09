import React, { useEffect, useState, useRef } from "react";
import { useFocusEffect } from '@react-navigation/native';
import { Button, Text, View, Image, ScrollView, TouchableOpacity } from 'react-native';
import { StyleSheet, SafeAreaView } from 'react-native';
import { WebView } from 'react-native-webview';
import CachedRequest from "../models/CachedRequest";
import AsyncStorage from "@react-native-async-storage/async-storage";

function ProgramScreen({ route, navigation }) {

  const [htmlContent, setHtmlContent] = useState("");
  const webViewRef = useRef(null);
  const [key, setKey] = useState(0); 
  
  const reloadWebView = () => {
    // Increment the key to force the WebView to re-render
    setKey(prevKey => prevKey + 1);
  };

  useFocusEffect(
    ()=>{
  
      var url = 'https://www.juniormaster.pl/api/?action=program';
      CachedRequest.getHtml(url, data => {
        data = data + `<script>function p(id) { window.ReactNativeWebView.postMessage('person:' + id);}</script>`;
        console.log(data.substring(0,100));
        const pattern = /@([a-zA-Z]+_[a-zA-Z]+)\s/g;
        data = data.replace(pattern, (match, p1) => {
          return `openPerson('${p1}')`;
        });

        setHtmlContent(data);// + );
        //this.reloadWebView();
        setTimeout(() => {
          handleGroup();
        }, 200);
      }, false);
      
    });

  useEffect(()=>{
    //console.log("effect");
    //handleGroup();
  }, [htmlContent])

  const handleMessage = (event) => {
    // The event object contains the data sent from the WebView
    const messageData = event.nativeEvent.data;
    if (messageData != null && messageData.startsWith("person:")) {
      var pid = messageData.split(":")[1];
      navigation.navigate('PersonDetails', { myVeryImpId: pid });

      //navigation.navigate("Partner", { param });
    }
    console.log("Received message from WebView:", messageData);
  };

  const handleGroup = async () => {
    if (webViewRef.current) {
      let groupLetter = await AsyncStorage.getItem("user");
      console.log(groupLetter);
      if (groupLetter != null) {
        webViewRef.current.injectJavaScript(`showProgramForGroup("${groupLetter}")`)
      }
      ;
    }
  }


  //readDataOrCachedBases ource={{ uri: 'https://www.juniormaster.pl/api/?action=program' }}
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <WebView
      key={key} 
        ref={webViewRef}
        javaScriptEnabled={true}
        source={{ html: htmlContent }}
        style={{ flex: 1 }}
        cacheEnabled={false}
        androidHardwareAccelerationDisabled={true}
        onMessage={handleMessage}
      />
    </SafeAreaView>
  );
}


export default ProgramScreen;