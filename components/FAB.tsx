import { useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";

interface IProps {
    label:string;
    isRight:boolean;
    increaseBy?:() => void;
    resetCount?:() => void;
}

const FAB = ({label, isRight, increaseBy, resetCount}:IProps) => {

    return (
      <Pressable
        style={[styles.floatingButton, isRight ? styles.floatingButtonRight : styles.floatingButtonLeft]}
        onPress={increaseBy}
        onLongPress={resetCount}
      >
        <Text style={styles.floatingButtonTxt}>{label}</Text>
      </Pressable>
    )
}

const styles = StyleSheet.create({
    floatingButton: {
        position: 'absolute',
        bottom: 20,
        backgroundColor: '#65558f',
        padding: 20,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 4},
        elevation: 3
    },

    floatingButtonLeft: {
        left: 20,
    },

    floatingButtonRight: {
        right: 20,
    },

    floatingButtonTxt: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold'
    }
})

export default FAB;