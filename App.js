import React from 'react';
import {
    SectionList,
    Image,
    ToastAndroid,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    Button
} from 'react-native';

//https://reactnative.dev/docs/sectionlist
const datasource = [
    {
        title: "🔥 Fire",
        color: "#ffcccc",
        data: [
            { key: "Charmander", pic: "https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_4-2x.png" },
            { key: "Charizard EX", pic: "https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_6-2x.png" }
        ]
    },
    {
        title: "💧 Water",
        color: "#cce5ff",
        data: [
            { key: "Squirtle", pic: "https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_7-2x.png" },
            { key: "Blastoise EX", pic: "https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_9-2x.png" }
        ]
    }
];

//step 3 - Create StyleSheet
const styles = StyleSheet.create({
    textStyle: {
        fontSize: 25,
        margin: 10,
        textAlign: 'center',
        flex: 1
    },
    opacityStyle: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",

        borderWidth: 2,
        marginVertical: 5,
        padding: 10,
    },
    cardImage: {
        width: 180,
        height: 300,
        resizeMode: "contain"
    },
    sectionHeader: {
        padding: 10,
        borderRadius: 6,
        alignItems: "center"
    },
    sectionText: {
        fontSize: 20,
        fontWeight: "bold",
        textAlign: "center",
        width: "100%",
    }
});

const handler = () => {
    ToastAndroid.show('A pikachu appeared nearby !', ToastAndroid.SHORT);
}

// step 4 - Create Render
const renderItem = ({item}) => {
    return (
        <TouchableOpacity style={styles.opacityStyle} onPress={handler}>
            <Text style={styles.textStyle}>{item.key}</Text>
            <Image source={{ uri: item.pic }} style={styles.cardImage} />
        </TouchableOpacity>
    );
};

//Step 5 - Add FlatList component in main View
const App = () => {
    return (
        <View>

            {/* Requirement A: Add Pokémon Button */}
            <Button title="Add Pokémon" onPress={() => {}} />

            <Text style={{ fontSize: 18, margin: 10 }}>
                Pokémon Card List (Exercise 3)
            </Text>

            {/* Change FlatList → SectionList */}
            <SectionList
                sections={datasource}
                renderItem={renderItem}
                keyExtractor={(item, index) => item.key + index}

                // Section Header Rendering
                renderSectionHeader={({ section }) => (
                    <View style={[styles.sectionHeader, { backgroundColor: section.color }]}>
                        <Text style={styles.sectionText}>{section.title}</Text>
                    </View>
                )}
            />
        </View>
    );
};

export default App;
