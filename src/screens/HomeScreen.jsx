import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import Category from '../components/Category'

const HomeScreen = () => {
    return (
        <SafeAreaView style={{ flex: 1 }}>
            <Header></Header>
            <Category></Category>
        </SafeAreaView>
    )
}

export default HomeScreen

const styles = StyleSheet.create({})