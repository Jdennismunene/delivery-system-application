import CongratTick from '@/assets/images/congrats.png';
import { useRouter } from "expo-router";
import { Image, SafeAreaView, StyleSheet, Text, TouchableOpacity } from "react-native";



const CongratScreen = () => {

    const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
        <Image source={CongratTick} style={styles.image} resizeMode='contain' />
        <Text style={styles.title}>Congratulation</Text>
        <Text style={styles.subtitle}>Your account is complete please enjoy the best {'\n'} menu from us..</Text>

        <TouchableOpacity style={styles.start} onPress={() => router.push("/(Tabs)/Home")}>
            <Text style={styles.startText}>Get Started</Text>
        </TouchableOpacity>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    title: {
        fontSize: 25,
        fontWeight: 'bold'
    },
    subtitle: {
        fontSize: 17,
        marginHorizontal: 10,
        paddingTop: 10
    },
    start: {
        backgroundColor: '#047857',
        marginVertical: 30,
        paddingHorizontal: '33%',
        paddingVertical: 14,
        borderRadius: 10
    },
    startText: {
        fontSize: 18,
        color: '#fff',
        fontWeight: 'bold'
    },
    image: {
        width: 90,
        height: 90,
        marginBottom: 10
    }
})

export default CongratScreen