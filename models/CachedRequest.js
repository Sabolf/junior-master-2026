import * as FileSystem from 'expo-file-system';
import AsyncStorage from '@react-native-async-storage/async-storage';

class CachedRequest {

    defaultLifeTime = 1000 * 60 * 10; //10 minut
    /*urlMessages = "https://voteptartro.wisehub.pl/api/index.php?action=get-messages";
    urlDay0 = "https://voteptartro.wisehub.pl/api/index.php?action=get-day-0";
    urlDay1 = "https://voteptartro.wisehub.pl/api/index.php?action=get-day-1";
    urlDay2 = "https://voteptartro.wisehub.pl/api/index.php?action=get-day-2";
*/
    async readDataOrCachedBase(endpoint, method, params, ondata, disableCache = false, cacheLifeTimeMs = this.defaultLifeTime) {
        console.log("Calling ENDPOINT: " + endpoint);
        
        const dirToSave = FileSystem.cacheDirectory;
        var endpointStorageName = endpoint.replace(/[^a-z0-9]/gi, '').toLowerCase();
        //cacheLifeTimeMs = 0;
        console.log("cacheLifeTimeMs",cacheLifeTimeMs);

        
        var lastTimeKey = "time_" + endpointStorageName;
        var lastSave = await AsyncStorage.getItem(lastTimeKey);

        if (disableCache) lastSave = null;
        if (lastSave == null || lastSave == "") lastSave = 0; else lastSave = Number(lastSave);
        if ((Date.now() - lastSave < cacheLifeTimeMs)) {
            if (ondata) await this.readCached(endpoint, ondata);
            return;
        }
        let headers = { method: method };
        if (method === 'POST') {
            headers.body = JSON.stringify(params);
            headers.headers = {};
            headers.headers['Content-Type'] = "application/json";
        }
        fetch(endpoint, headers)
            .then((response) => response.json())
            .then(async (responseJson) => {
                console.log("Downloaded from web", responseJson);
                await FileSystem.writeAsStringAsync(`${dirToSave}/${endpointStorageName}`, JSON.stringify(responseJson));
                await AsyncStorage.setItem(lastTimeKey, Date.now().toString());
                if (ondata) ondata(responseJson);
            })
            .catch(async (error) => {
                console.error(error);
                try {
                    //var tmp = await AsyncStorage.getItem(endpointStorageName);    
                    //ondata(JSON.parse(tmp));
                    await this.readCached(endpoint, ondata);
                } catch (error) {
                    if (ondata) ondata(null);
                }
            });
    }

    async getHtml(url,  ondata, disableCache = false, cacheLifeTimeMs = this.defaultLifeTime) {
        console.log("Calling ENDPOINT: " + url);
        
        const dirToSave = FileSystem.cacheDirectory;
        
        var endpointStorageName = url.replace(/[^a-z0-9]/gi, '').toLowerCase();
        cacheLifeTimeMs = 0;
        
        var lastTimeKey = "time_" + endpointStorageName;
        var lastSave = await AsyncStorage.getItem(lastTimeKey);
        

        if (disableCache) lastSave = null;
        if (lastSave == null || lastSave == "") lastSave = 0; else lastSave = Number(lastSave);
        
        if ((Date.now() - lastSave < cacheLifeTimeMs)) {                      
            if (ondata)  await this.readCached(endpoint, ondata, false);
            return;
        }
        console.log("fetching");
        fetch(url)
            .then((response) => response.text())
            .then(async (responseText) => {
                //console.log("Downloaded from web", responseText);
                await FileSystem.writeAsStringAsync(`${dirToSave}/${endpointStorageName}`, responseText);
                await AsyncStorage.setItem(lastTimeKey, Date.now().toString());
                if (ondata) ondata(responseText);
            })
            .catch(async (error) => {
                console.error(error);
                try {
                    //var tmp = await AsyncStorage.getItem(endpointStorageName);    
                    //ondata(JSON.parse(tmp));
                    await this.readCached(endpoint, ondata, false);
                } catch (error) {
                    if (ondata) ondata("Brak danych, proszę spróbować później");
                }
            });
    }

    async readCached(endpoint, ondata, useJson = true) {        
        
        var endpointStorageName = endpoint.replace(/[^a-z0-9]/gi, '').toLowerCase();
        console.log("Reading from cache", endpointStorageName)
        try {
            const dirToSave = FileSystem.cacheDirectory;
            var tmp = await FileSystem.readAsStringAsync(`${dirToSave}/${endpointStorageName}`);        
            //var tmp = await AsyncStorage.getItem(endpointStorageName);    
            if (useJson) ondata(JSON.parse(tmp)); else ondata(tmp);
            
        }
        catch (ex) {
            ondata(null);
        }
    }
}

export default new CachedRequest();