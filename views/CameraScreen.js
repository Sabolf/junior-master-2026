import react, { useEffect, useState } from "react"
import { View, Text, Button } from 'react-native';
import { CameraView, useCameraPermissions } from "expo-camera";
import { getStyles } from "./Styles";
import { BarCodeScanner } from "expo-barcode-scanner";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useIsFocused } from "@react-navigation/native";


function CameraScreen({ route, navigation }) {

    var CameraStyles = getStyles();

    //used to show the user granted permission for their camera to be used
    const [cameraPermission, setCameraPermission] = useCameraPermissions();
    const [hasPermission, setHasPermission] = useState(null);

    //check if something has been scanned
    const [isCodeScanned, setCodeScanned] = useState(false);

    const [activate, setActivate] = useState(null);

    useFocusEffect(() => {
        setTimeout(() => {
                    
            if (hasPermission==null && cameraPermission != null && !cameraPermission.granted) {
                console.log("Xa");
                //setCameraPermission();
                setCameraPermission();
                setHasPermission(true);
            }
        }, 1000);
    }
    );

    if (!cameraPermission) {
        return (
            <View><Text>Oczekiwanie na zgodę</Text></View>
        )
    }


    if (!cameraPermission.granted) {

        /*const askForPermission = async () => {
            setTimeout(
                ()=> {
                    console.log('before asking')
                    setCameraPermission();
                    console.log('After asking')
                }, 3000
            )*/




        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <View>
                    <Text style={{ textAlign: 'center', fontSize: 20 }}>Oczekiwanie na zgodę</Text>
                </View>
            </View>
        )
    }

    const barCodeScanned = ({ type, data }) => {
        setCodeScanned(true);
        console.log(data);
        processBarCodeData(data);
        setTimeout(() => {
            setCodeScanned(false);
        }, 1000);
    }

    async function activateApp(user, doneCallbackFunction) {
        console.log("write", user);
        await AsyncStorage.setItem("user", user);
        if (doneCallbackFunction) doneCallbackFunction();
    }


    const processBarCodeData = (data) => {
        console.log("data", data);
        if (data == null) {
            alert("DATA IS NULL")
        } else {
            data = data.toLowerCase();
            var splitData = data.split(":");

            if (splitData.length < 2) {
                alert("Bad qr code");
                return
            }
            //string formated as command:value.  eg. activate:bar_lev, person:john_doe, http://address
            var command = splitData[0];
            var value = splitData[1];

            if (data.startsWith('http')) {
                var isAllowed = false;
                global.qrCodeAllowedURL.forEach(element => {
                    if (data.contains(element)) isAllowed = true; //we can process
                });
                if (!isAllowed) {
                    alert('Invalid link: ' + data);
                    return;
                }
                navigation.replace('WebBrowser', { DATA: data });

            } else if (command == "person") {
                navigation.replace('PersonDetails', { myVeryImpId: value })
            } else if (command == "activate") {
                activateApp(value, () => {
                    alert("Aplikacja aktywowana w grupie: " + value);
                    navigation.goBack();
                });
            }
        }
    }

    return (
        <View style={{ flex: 1, padding: 50 }}>
            <View>
                <Text style={{ textAlign: 'center' }}>Zeskanuj kod QR</Text>
            </View>
            <View style={CameraStyles.cameraBorder}>
                <BarCodeScanner style={{ flex: 1 }} onBarCodeScanned={isCodeScanned ? undefined : barCodeScanned}>
                </BarCodeScanner>
            </View>
        </View>
    )
}

export default CameraScreen;