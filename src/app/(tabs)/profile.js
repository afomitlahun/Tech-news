//import liraries
import React, { Component } from 'react';
import { View, Text, StyleSheet,Button } from 'react-native';
import useTheme  from '../../store/useTheme';
import sfContraint from '../../Utils/spacing'

// create a component
const   Profile = () => {
const { color, toggleTheme, spacing, fSize } = useTheme();
    return (
        <View style={styles.container}>
            <Text style={{ padding: spacing.m, fontSize: fSize.l, color: color.textPrimary }}>profile screen</Text>
            <Button title="change appearance" onPress={ toggleTheme}/>
        </View>
    );
};

// define your styles ss
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor:'#fff',
       
    },
});

//make this component available to the app
export default Profile;
