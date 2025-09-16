import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import logo from '../assets/images/logo.jpg'

const Logo = () => {
    return (
        <View style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center"
        }}>
            <Image width={300} height={300} source={logo} />
        </View>
    )
}

export default Logo

const styles = StyleSheet.create({})