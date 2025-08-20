import EyeClosed from '@/assets/images/eyeClosed.png';
import EyeOpen from '@/assets/images/eyeOpen.png';
import { useSignUp } from '@clerk/clerk-expo';
import { useRouter } from "expo-router";
import * as SecureStore from 'expo-secure-store';
import { useState } from "react";
import { Image, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import Toast from 'react-native-toast-message';


const SignUpScreen = () => {

    const { signUp, setActive} = useSignUp();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);

    const handleSignUp = async () => {
        try {
            if(signUp.createdSessionId) {
                await setActive({session: signUp.createdSessionId});
                router.push('/Home');
                return;
            }
            if(!email || !password) {
                Toast.show({
                    type: 'error',
                    text1: 'Missing Fields',
                    text2: 'Email and password required',
                    position: 'top',
                    visibilityTime: 3000
                });
                return;
            }
            await signUp.create({emailAddress: email, password});
            await signUp.prepareEmailAddressVerification({strategy: 'email_code'});
            await SecureStore.setItemAsync('user_email', email);
            Toast.show({
                type: 'success',
                text1: 'Verification Code sent',
                text2: 'Check your email',
                position: 'top',
                visibilityTime: 3000
            });
            await router.push('/Verification');
        } catch (err) {
            Toast.show({
                type: 'error',
                text1: 'Sign Up failed',
                text2: err.errors?.[0]?.message || 'Something went wrong',
                position: 'top',
                visibilityTime: 3000
            })
        }
    }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{flex: 1}}>
    <ScrollView contentContainerStyle={{paddingHorizontal: 20, backgroundColor: 'white'}} keyboardShouldPersistTaps="handled">
    <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Sign Up</Text>
        <Text style={styles.subtitle}>Create account and choose favourite menu.</Text>

        <Text style={styles.formText}>Name</Text>
        <View style={styles.formContainer}>
            <TextInput placeholder="Your Name" style={styles.formInput} value={name} onChangeText={setName} />
        </View>
        <Text style={styles.formText}>Email</Text>
        <View style={styles.formContainer}>
            <TextInput placeholder="Your Email" style={styles.formInput} value={email} onChangeText={setEmail} />
        </View>
        <Text style={styles.formText}>Password</Text>
        <View style={styles.formContainer}>
            <TextInput placeholder="Your Password" style={styles.formInput} secureTextEntry={!showPassword} value={password} onChangeText={setPassword}  />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Image source={showPassword ? EyeOpen : EyeClosed } style={styles.Eyeicon} />
            </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.RegisterBtn} onPress={handleSignUp}>
            <Text >Register</Text>
        </TouchableOpacity>
        
        <View style={styles.AccountCont}>
            <Text style={styles.AccountText}>Have an Account?</Text>
            <TouchableOpacity onPress={() => router.push("/SignIn")}>
                <Text style={styles.AccountText}>Sign In</Text>
            </TouchableOpacity>
        </View>

        <View style={styles.textCont}>
            <Text>By Clicking Register, you agree to the Terms and Conditions.</Text>
            <TouchableOpacity>
                <Text style={styles.text2}>Terms and Data Policy</Text>
            </TouchableOpacity>
        </View>
    </SafeAreaView>
    </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingHorizontal: 15
    },
    title: {
        fontSize: 25,
        fontWeight: 'bold',
        fontFamily: 'serif',
        paddingVertical: 15,
    },
    subtitle: {
        fontSize: 17,
        fontFamily: 'serif',
        marginBottom: 10
    },
    formContainer: {
        marginVertical: 10,
        flexDirection: 'row',
        alignItems: 'center'
    },
    Eyeicon: {
        width: 35,
        height: 35,
        position: 'relative',
        right: 40
    },
    formText: {
        fontSize: 18,
        fontFamily: 'serif',
        marginBottom: 8,
        paddingLeft: 4,
        paddingTop: 10
    },
    formInput: {
        backgroundColor: '#fff',
        width: '95%',
        borderRadius: 20,
        borderWidth: 2,
        padding: 20,
        fontSize: 16,
        fontWeight: 'bold',
    },
    RegisterBtn: {
        backgroundColor: '#047857',
        alignSelf: 'center',
        marginVertical: 15,
        paddingHorizontal: '42%',
        paddingVertical: 13,
        borderRadius: 10
    },
    AccountCont: {
        flexDirection: 'row',
        alignSelf: 'center',
        gap: 4,
    },
    AccountText: {
        fontSize: 17,
        fontFamily: 'serif',
        fontWeight: 'bold',
        marginBottom: 10
    },
    textCont: {
        marginTop: '30%',
        alignSelf: 'center',
    },
    text2: {
        alignSelf: 'center',
        fontSize: 16,
        fontWeight: 'bold'
    }
})

export default SignUpScreen;