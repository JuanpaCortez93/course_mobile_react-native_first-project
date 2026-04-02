import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import FAB from './components/FAB';
import useCount from './hooks/useCount';

export default function App() {

  const {count, increaseBy, resetCount} = useCount();

  return (
    <View style={styles.container}>
      <Text style={styles.textHuge}>{count}</Text>
      <Text style={[styles.textSmall, count > 0 ? {display: 'none'} : {display: 'flex'}]}>No se puede disminuir valores menores a cero</Text>
      
      <FAB label='+1' isRight={true} increaseBy={() => increaseBy(1)} resetCount={resetCount}/>
      <FAB label='-1' isRight={false} increaseBy={() => increaseBy(-1)}/>

      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white'
  },

  textHuge: {
    fontSize: 120,
    fontWeight: 300,

  },

  textSmall: {
    fontSize: 20,
    fontWeight: 'bold'
  }

});
