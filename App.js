import React, { useState, useEffect, useRef } from "react";
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import { useFocusEffect } from '@react-navigation/native';
import TheStyles, { getStyles } from './views/Styles';
import Icon from 'react-native-vector-icons/Ionicons';
import HomeScreen from './views/Home';
import Location from './views/Location';
import ProgramScreen from './views/Program';
import Committees from './views/Committees';
import MyQuestions from './views/MyQuestions';
import Sponsors from './views/Sponsors';
import Activate from './views/Activate';
import About from './views/About';
import PersonDetails from './views/PersonDetails';
//import Calculator from './views/Calculator';
import CameraScreen from './views/CameraScreen';
import NotificationsScreen from './views/NotifcationScreen';
import WebBrowser from './views/WebBrowser';
import PTArtro from './views/PTArtro';
import PTAFizjo from './views/PTAFizjo';
import InformacjaPraktyczne from './views/InformacjaPraktyczne';
import { TouchableOpacity } from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';


//create a new instance of a stack
const Stack = createStackNavigator();
//create a new instance of a drawer
const Drawer = createDrawerNavigator();

const Styles = getStyles();

//it's out one global object!
global.config = {
  qrCodeAllowedURL: ["smith", "ptarto", "juniormaster"], //we allow open website only for some spcial sponsors...
  isActivated: false
}

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

// ------------------------------------------------------------------------------------
export default function App() {

  //** START: EXPO Push notification  */
  const notificationListener = useRef();
  const responseListener = useRef();
  useEffect(() => {
    requestForegroundPermissionsAsync();
    registerForPushNotificationsAsync();

    
    notificationListener.current = Notifications.addNotificationReceivedListener((notification) => {
      console.log("Notification Received: ", notification);
    });

    // This listener is fired whenever a user taps on or interacts with a notification
    responseListener.current = Notifications.addNotificationResponseReceivedListener((response) => {
      console.log("Notification Clicked: ", response);
    });


    return () => {
      Notifications.removeNotificationSubscription(notificationListener.current);
      Notifications.removeNotificationSubscription(responseListener.current);
    };
  }, []);

  async function requestForegroundPermissionsAsync() {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      setErrorMsg("Permission to access location was denied");
    }
  }

  async function registerForPushNotificationsAsync() {
    //console.log("registerForPushNotifications");
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    //console.log(finalStatus);
    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== "granted") {
      alert("Failed to get push token for push notification!");
      return;
    }
    const token = (await Notifications.getExpoPushTokenAsync()).data;
    if (Platform.OS === "android") {
      Notifications.setNotificationChannelAsync("default", {
        name: "default",
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: "#FF231F7C",
      });
    }

    registerNotificationToken(token)
      .then((response) => response.json())
      .then((res) => console.log(res));
    // Here you might want to send the token to your backend to keep it,
    // so that you can use it later for sending push notifications.
  }
  /* END of expo push notifcation */


  async function checkIsActivate() {
    if (global.config.isActivated) {
      return
    }
    var user = await AsyncStorage.getItem("user");
    //console.log("checking", user);
    if (user != null) {
      global.config.isActivated = 1;
    }
  };


  //begin func getDrawer
  const GetDrawer = ({ navigation }) => {
    useFocusEffect(() => {      
      checkIsActivate();
    });

    //AsyncStorage.removeItem("user");
    //Custom Default Icon Size
    const iconSize = 20;
    const defaultColor = getStyles().accentColor.color;

    return (

      <Drawer.Navigator
        initialRouteName="Home"
        screenOptions={
          {
            drawerInactiveTintColor: defaultColor,
          }
        }
      >

        <Drawer.Screen
          name="Home"
          component={HomeScreen}
          options={{
            drawerIcon: () => <Icon name="home-outline" size={iconSize} color={defaultColor}/>, title: "Zaproszenie"
            //title : global.config.isActivated ? "yes" : "false",
            //drawerItemStyle: {display: global.config.isActivated ? 'none' : 'flex'}
          }}
        />

        <Drawer.Screen
          name="Program"
          component={ProgramScreen}
          options={{ drawerIcon: () => <Icon name="calendar-outline" size={iconSize} color={defaultColor} />, title: "Program" }}
        />

        <Drawer.Screen
          name="Committees"
          component={Committees}
          options={{ drawerIcon: () => <Icon name="people-outline" size={iconSize} color={defaultColor} />, title: "Komitety" }}
        />

        <Drawer.Screen
          name="Location" component={Location}
          options={{ drawerIcon: () => <Icon name="location-outline" size={iconSize} color={defaultColor}/>, title: "Lokalizacja" }}
        />

        <Drawer.Screen
          name="Sponsors"
          component={Sponsors}
          options={{ drawerIcon: () => <Icon name="heart-outline" size={iconSize} color={defaultColor} />, title: "Sponsorzy" }}
        />

        {/* <Drawer.Screen
          name="MyQuestions"
          component={MyQuestions}
          options={{ drawerIcon: () => <Icon name="help-circle-outline" size={iconSize} color={defaultColor} />, title: "MyQuestions" }}
        /> */}

        {/* <Drawer.Screen
          name="Notifications"
          component={NotificationsScreen}
          options={{ drawerIcon: () => <Icon name="notifications-outline" size={iconSize} color={defaultColor}/>, title: "Powiadomienia" }}
        /> */}
        
        <Drawer.Screen
          name="PTArtro"
          component={PTArtro}
          options={{
            drawerIcon: () => <Icon name="business-outline" size={iconSize} color={defaultColor}/>,
            title: "PTAtro",
            drawerItemStyle: { display: global.config.isActivated ? 'flex' : 'flex' }
          }}
        />

        <Drawer.Screen
          name="PTAFizjo"
          component={PTAFizjo}
          options={{
            drawerIcon: () => <Icon name="medical-outline" size={iconSize} color={defaultColor}/>,
            title: "PTAFizjo",
            drawerItemStyle: { display: global.config.isActivated ? 'flex' : 'flex' }
          }}
        />

        <Drawer.Screen
          name="InformacjaPraktyczne"
          component={InformacjaPraktyczne}
          options={{
            drawerIcon: () => <Icon name="information-circle-outline" size={iconSize} color={defaultColor}/>,
            title: "Informacja Praktyczne",
            drawerItemStyle: { display: global.config.isActivated ? 'flex' : 'flex' }
          }}
        />

        <Drawer.Screen
          name="Activate"
          component={Activate}
          options={{
            drawerIcon: () => <Icon name="bulb-outline" size={iconSize} color={defaultColor}/>,
            title: "Aktywuj",
            drawerItemStyle: { display: global.config.isActivated ? 'flex' : 'flex' }
          }}
        />

        {/* <Drawer.Screen 
        name="Calculator" 
        component={Calculator} 
        options={{drawerIcon: () => <Icon name = "water" size = {iconSize}/>}}

        /> */}
      </Drawer.Navigator>

    );
  }
  // -------------------------------------------------------------------------- end func getDrawer

  return (
    <NavigationContainer options={{}}>
      <Stack.Navigator initialRouteName="Junior Master" >

        <Stack.Screen
          name="Junior Master"
          component={GetDrawer}

          options={
            ({ navigation }) => (
              {
                headerRight: () => (
                  <TouchableOpacity style={styles.buttonHeader} onPress={() => { navigation.navigate('CameraScreen') }}>
                    <Icon name="qr-code-outline" size={30}></Icon>
                  </TouchableOpacity>
                )
              })
          }

        />

        <Stack.Screen name="PersonDetails" component={PersonDetails} />
        <Stack.Screen name="CameraScreen" component={CameraScreen} />
        <Stack.Screen name="WebBrowser" component={WebBrowser} />
      </Stack.Navigator>
    </NavigationContainer>
  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bigFont: {
    fontSize: 25,
    backgroundColor: 'red',
  },

  buttonHeader: {
    marginRight: 10,
    padding: 5,
    color: 'white',
    width: 50,
    height: 40,
    alignItems: 'center'
  },


});
