import { StyleSheet} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import Person from '../components/Person';

function getStyles() {
    return StyleSheet.create(
        {            
            accentColor: {
                color:"#025499"
            },
            h1: {
                textAlign: "center",
                fontSize: 24,
                fontWeight: "bold",
                marginTop: 20,
                marginBottom: 12,
                color:"#303030"
            },

            h2: {
                textAlign: "center",
                fontSize: 22,
                marginTop: 10,
                marginBottom: 20,
                color:"#303030"
            },

            
            row: {
                width: '100%',
                flex: 1,
                flexDirection: 'row',
                flexWrap: 'wrap',
                alignItems: 'center',
                backgroundColor:"white",
            },

            avatar: {
                width: 150,
                height: 150,
                borderWidth: 3,
                
                borderRadius: 100
                
                
            },

            cameraBorder: {
                flex:1,
                marginLeft: 10,
                marginRight: 10,
                marginBottom: 150,
                marginTop: 150
              },

            
            committeesFilter: {
                borderWidth: 1,
                borderColor: 'grey',
                padding: 5,
                margin: 10,
                textAlign: 'center',
                fontSize: 20
            },

            sponserButton: {
                width: 20,
                height: 30
            }
            // col50: {                
            //     width:'50%',                
            // },
            // pill: {
            //     borderWidth: 1,
            //     borderColor: "#e82166", /*'rgba(0,0,0,0.2)'*/ 
            //     alignItems: 'center',
            //     justifyContent: 'center',
            //     minWidth: 55,
            //     maxWidth:300,
            //     paddingLeft:12,        
            //     paddingRight:12,
            //     height: 36,
            //     overflow: 'hidden',
            //     backgroundColor: '#fff',
            //     borderRadius: 25,
            // },
            // thumb: {
            //     width: 80,
            //     height: 80,
            //     borderRadius: 150,
            //     borderColor: "#e82166",
            //     borderWidth: 2,
            //     margin: 10,
            //     /*"#404070"*/
            // },
            // accentColor: {
            //     color: "#e82166"
            // },
            // panel: {
            //     marginTop:10,
            //     marginBottom:16,
            //     padding:16,
            //     backgroundColor: "#ffffff",
            //     borderRadius:12,
            //     textAlign: "justify" 
            // }, //margin: 10, backgroundColor:"white",padding:16, borderRadius:12, textAlign: "justify" 
            // input: {
            //     borderColor:"#f0f0f0",
            //     borderWidth: 2,
            //     padding:2,
            //     borderRadius:5
            // }

            

            
        
           
        }
    );
};

export {getStyles}