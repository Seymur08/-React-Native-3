import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'

const Login = () => {

    const [formdata, setData] = useState({})

    const handleInput = (text, type) => {
        setData(prev => ({
            ...prev,
            [type]: text
        })
        )
    }


    return (
        <View style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center'
        }}>
            <Text style={{ fontSize: 24, fontWeight: '600' }}>Login</Text>
            <TextInput onChangeText={(text) => {
                handleInput(text, 'email')
            }} style={{
                borderWidth: 1, borderColor: 'blue',
                width: 300, height: 40, borderRadius: 10,
                paddingLeft: 15, marginTop: 10
            }} placeholder='Enter Email' />
            <View style={{
                borderWidth: 1, borderColor: 'blue',
                width: 300, height: 40,
                borderRadius: 10,
                // paddingLeft: 15, 
                marginTop: 10,
                position: 'relative'
            }}>
                <TextInput
                    onChangeText={(text) => {
                        handleInput(text, 'password')
                    }} secureTextEntry={true} style={{
                        borderWidth: 1, borderColor: 'blue',
                        width: 300, height: 40,
                        borderRadius: 10,
                        // paddingLeft: 15, marginTop: 10
                    }} placeholder='Enter Password' />
                <Text style={{ position: 'absolute', right: 10, marginTop: 10 }}>X</Text>
            </View>
            <TouchableOpacity onPress={() => {
                console.log(formdata)
            }} style={{
                width: 100, height: 40, backgroundColor: "blue", borderRadius: 8, marginTop: 20,
                paddingHorizontal: 25, paddingVertical: 10

            }}>
                <Text style={{
                    color: 'white', fontSize: 15, textAlign: 'center',
                }}>
                    Submit
                </Text>
            </TouchableOpacity>
        </View>
    )
}

export default Login

const styles = StyleSheet.create({})