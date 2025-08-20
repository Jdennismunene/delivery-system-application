import Email from '@/assets/images/email.png';
import Phone from '@/assets/images/phone.png';
import { Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';


const ForgotScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Forgot Password</Text>
        <Text style={styles.subtitle}>Select which contact detail should we use to reset your Password.</Text>

        <TouchableOpacity style={styles.EmailCont}>
            <View style={styles.emailInp}>
                <Image source={Email} style={styles.emailImage} resizeMode='contain' />
                <View>
                    <Text style={styles.email}>Email</Text>
                    <Text style={styles.text1}>Sent to your email.</Text>
                </View>
            </View>
            
        </TouchableOpacity>

        <TouchableOpacity style={styles.phoneCont}>
            <View style={styles.phoneInp}>
                <Image source={Phone} style={styles.phoneImg} />
                <View>
                    <Text style={styles.phone}>Phone</Text>
                    <Text style={styles.text1}>Sent to your phone number.</Text>
                </View>
            </View> 
        </TouchableOpacity>

        <TouchableOpacity style={styles.continueBtn}>
            <Text style={styles.continue}>Continue</Text>
        </TouchableOpacity>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: 15
    },
    title: {
        marginLeft: 20,
        marginBottom: 8,
        fontSize: 25,
        fontFamily: 'serif',
        fontWeight: 'bold'
    },
    subtitle: {
        marginHorizontal: 20,
        fontSize: 17
    },
    EmailCont: {
        backgroundColor: '#D1D7D7',
        flexDirection: 'row',
        alignSelf: 'center',
        borderColor: '#cfcfcf',
        borderWidth: 1,
        borderRadius: 10,
        padding: 1,
        marginHorizontal: 10,
        marginVertical: 20,
        width: '90%',
        height: 90
    },
    emailInp: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center'
    },
    emailImage: {
        width: 90,
    },
    email: {
        fontSize: 18,
        fontWeight: 'bold',
        paddingBottom: 4
    },
    text1: {
        fontSize: 16
    },
    phoneCont: {
      backgroundColor: '#D1D7D7',
        flexDirection: 'row',
        alignSelf: 'center',
        borderColor: '#cfcfcf',
        borderWidth: 1,
        borderRadius: 10,
        padding: 1,
        marginHorizontal: 10,
        marginVertical: 20,
        width: '90%',
        height: 90  
    },
    phoneInp: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center'
    },
    phoneImg: {
        width: 90,
        height: 70
    },
    phone: {
        fontSize: 17,
        fontWeight: 'bold',
        paddingBottom: 4
    },
    continueBtn: {
        backgroundColor: '#047857',
        alignSelf: 'center',
        marginVertical: 20,
        paddingHorizontal: '37%',
        paddingVertical: 16,
        borderRadius: 10
    },
    continue: {
        fontSize: 20,
        color: '#fff'
    }
})

export default ForgotScreen