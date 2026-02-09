import react from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import  {WebView}  from 'react-native-webview';
import {View, Text} from 'react-native';
import AsyncStorage from "@react-native-async-storage/async-storage";



const WebBrowser = ({route, navigation}) => {

    console.log("OBJECT RECIEVED: ", route.params.DATA);

    var theURL = route.params.DATA;
    //Make sure the data is not Null
    if (theURL == null || theURL == ""){
        
        console.log(route.params.DATA);
        return (
            <View>
                <Text>ERROR</Text>
            </View>
        )
    }

    else{
    
       
            return (
                <SafeAreaView style = {{flex: 1, borderWidth: 4, height: 500, width: 400}}>
                    <WebView 
                    style = {{flex: 1}}
                    source = {{uri: theURL}}
                    
                    />
    
                   
                </SafeAreaView>
          
        )
        
        

    

    //else if ( Check _ is the forth character, (bdy_dfd, d)
  
    }

   
    
    
}

export default WebBrowser;