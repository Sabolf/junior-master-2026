import * as FileSystem from 'expo-file-system';

class FileManager {
    async readFile(fileName, result) {
        try {
            const cacheDirectory = `${FileSystem.cacheDirectory}${fileName}`;
            const fileInfo = await FileSystem.getInfoAsync(cacheDirectory);

            if (fileInfo.exists) {
                const fileContent = await FileSystem.readAsStringAsync(cacheDirectory);
                result(fileContent);
            } else {
                //console.warn('File does not exist.', fileName);
                result(null);
            }
        } catch (error) {
            console.error('Error reading file:', fileName, error);
            result(null);
        }
    }

    async addToFile(fileName, content, result) {
        this.readFile(fileName, data=>{            
            if (data==null) data = "";
            data += "\n" + content;
            this.writeFile(fileName, data, w=>{
                if (w) result(data); else result(null);
            })
        })
    }

    async writeFile(fileName, content, result) {
        const cacheDirectory = `${FileSystem.cacheDirectory}${fileName}`;
        try {
            await FileSystem.writeAsStringAsync(cacheDirectory, content);            
            console.log('File written successfully.', content);
            if (result!=null) result(true);
        } catch (error) {
            console.error('Error writing file '+fileName+":", error);
            if (result) result(false);
        }
    }

    async readFileArray(fileName, result) {
        this.readFile(fileName, r=>{
            if (r==null || r=="") r = "[]";
            var data = JSON.parse(r);
            result(data);
        });
    }
    async addToFileArray(fileName, itemItem, result) {
        this.readFile(fileName, dataStr=>{            
            if (dataStr==null || dataStr=="") dataStr = "[]";
            var data = JSON.parse(dataStr);
            console.log("data", data);
            data.push(itemItem);
            this.writeFile(fileName, JSON.stringify(data), w=>{
                if (w) {
                    if (result) result(data); else result([]);
                }
            })
        });
    }
}
export default new FileManager();