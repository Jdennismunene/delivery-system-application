import { useUser } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Dimensions, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { slides } from '../../assets/assets';


const { width } = Dimensions.get('window');

const WelcomeScreen = () => {

  const router = useRouter();

    const [currentSlide, setCurrentSlide] = useState(0); 
    const flatListRef = useRef();

    const handleScroll = (e) => {
        const slideIndex = Math.round(e.nativeEvent.contentOffset.x / width);
        setCurrentSlide(slideIndex);
    }
    
    const { isSignedIn } = useUser();
    useEffect(() => {
      if (isSignedIn === null) return;
    })

  return (
    <SafeAreaView style={styles.container}>
        <FlatList data={slides} ref={flatListRef} horizontal pagingEnabled showsHorizontalScrollIndicator={false} onScroll={handleScroll} keyExtractor={(item) => item.id} renderItem={({ item }) => (
            <View style={styles.slide}>
                <Image source={item.image} style={styles.image} resizeMode='contain' />
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.subtitle}>{item.subtitle}</Text>
            </View>
          )} 
        />
        <View style={styles.pagination}>
        {slides.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              currentSlide === index && styles.activeDot,
            ]}
          />
        ))}
      </View>

      {currentSlide === slides.length - 1 ? (
        <TouchableOpacity style={styles.btn} onPress={() => router.push("/SignIn")}>
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
        

      ): (
        <TouchableOpacity onPress={() => flatListRef.current.scrollToIndex({ index: currentSlide + 1})} style={styles.btn}>
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
      )}

      {currentSlide === slides.length - 1 ? (
        <TouchableOpacity style={styles.btnSignUp} onPress={() => router.push("/SignIn")}>
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>
        

      ): (
        <TouchableOpacity onPress={() => flatListRef.current.scrollToIndex({ index: currentSlide + 1})} style={styles.btnSignUp}>
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>
      )}

    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center'
    },
    image: {
        width: 250,
        height: 200,
        borderRadius: 40,
        marginBottom: 30,
        padding: 30,
        backgroundColor: 'gray'
    },
    title: {
        fontSize: 25,
        fontWeight: '800',
        textAlign: 'center'
    },
    subtitle: {
        fontSize: 16,
        textAlign: 'center',
        color: '#888',
        marginBottom: 20,
        marginTop: 15
    },
    pagination: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: 30,
      position: 'relative',
      bottom: '24%'
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#ccc',
        marginHorizontal: 5,
        position: 'relative',
        top: 30
    },
    slide: { 
        width, 
        alignItems: 'center', 
        justifyContent: 'center', 
        padding: 20 
    },
    activeDot: { 
        backgroundColor: 'green' 
    },
    btn: {
      backgroundColor: '#047857',
      paddingVertical: 15,
      paddingHorizontal: 24,
      borderRadius: 30,
      width: '80%',
      alignSelf: 'center',
      position: 'relative',
      bottom: '20%',
      marginTop: 30
    },
    buttonText: {
      fontSize: 18,
      color: '#fff',
      textAlign: 'center',
      fontWeight: 'bold'
    },
    btnSignUp: {
      backgroundColor: 'gray',
      paddingVertical: 15,
      paddingHorizontal: 24,
      borderRadius: 20,
      width: '80%',
      alignSelf: 'center',
      position: 'relative',
      bottom: '20%',
      marginVertical: 20
    }


})

export default WelcomeScreen;