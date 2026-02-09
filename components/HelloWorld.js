import React from 'react';
import { View, Text } from 'react-native';

const HelloWorld = ({newName}) => {
    return (
        <View>
            <Text>{newName}</Text>

        </View>
    )
}

export default HelloWorld;