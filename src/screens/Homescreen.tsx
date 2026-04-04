import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Homescreen = () => {
  return (
    <View style={styles.container}>
      <Text>Homescreen</Text>
    </View>
  )
}

export default Homescreen

const styles = StyleSheet.create({
    container:{
        flex:1
    }
})