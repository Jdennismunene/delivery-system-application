import Delivery from '@/assets/images/delivery.png';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Image, StyleSheet, Text, View } from "react-native";


const SplashScreen = () =>  {
  const router = useRouter();

  useEffect(()=> {
    const timer = setTimeout(() => {
      router.replace('/Welcome');
    }, 5000);

    return () => clearTimeout(timer);
  }, []);


  return (
    <View style={styles.Container}>
      <Image source={Delivery} style={styles.image} resizeMode='contain' />
      <Text style={styles.title}>Kupa</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'teal'
  },
  image: {
    width: 150,
    height: 150
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#fff',
    position: 'relative',
    bottom: 30
  }
})

export default SplashScreen;
