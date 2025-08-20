import Apple from '@/assets/images/apple.png';
import EyeClosed from '@/assets/images/eyeClosed.png';
import EyeOpen from '@/assets/images/eyeOpen.png';
import Google from '@/assets/images/google.png';
import { useAuth, useSignIn } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { useEffect, useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Toast from 'react-native-toast-message';



const SignInScreen = () => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const {signIn, setActive} = useSignIn();
    const {isSignedIn, signOut} = useAuth();

    const handleLogin = async () => {
        try {
            if (isSignedIn) {
        // Sign out the current user first
        await signOut();
      }

            const result = await signIn.create({
                identifier: email, password,
            });
            await setActive({ session: result.createdSessionId});
            Toast.show({
                type: 'success',
                text1: 'Signed up successfully'
            })
            router.push("/(tabs)/Home");
        } catch (err) {
            Toast.show({
                type: 'error',
                text1: 'Sign in failed',
                text2: err.errors ? err.errors[0].message : "Check credentials"
            })
        }
    }

    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
    SecureStore.getItemAsync('user_email').then((value) => {
      if (value) setEmail(value);
    });
  }, []);



  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
    <ScrollView contentContainerStyle={{padding: 20, backgroundColor: '#fff'}} keyboardShouldPersistTaps='handled'>
    <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Welcome Back 👋</Text>
        <Text style={styles.subtitle}>Sign In to your account.</Text>

        <Text style={styles.formText}>Email</Text>
        <View style={styles.formContainer}>
            <TextInput placeholder="Your email" style={styles.formInput} value={email} onChangeText={setEmail} />
        </View>

        <Text style={styles.formText}>Password</Text>
        <View style={styles.formContainer}>
            <TextInput placeholder="Your Password" style={styles.formInput} secureTextEntry={!showPassword} value={password} onChangeText={setPassword} />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Image source={showPassword ? EyeOpen : EyeClosed} style={styles.Eyeicon} />
            </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={() => router.push("/ForgotPwd")}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
            <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>

        <View style={styles.signUpBtn}>
            <Text style={styles.signUpText}>Don't have an account?</Text>
            <TouchableOpacity onPress={() => router.push("/SignUp")}>
            <Text style={styles.signUpText}>Sign Up</Text>
           </TouchableOpacity>
        </View>

        <View style={styles.OrCont}>
            <View style={styles.line} />
            <Text style={styles.text}>Or with </Text>
            <View style={styles.line} />
        </View>

        <TouchableOpacity style={styles.IconBtn}>
            <Image source={Google} style={styles.IconImg} />
            <Text style={styles.IconText}>Sign In with Google</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.IconBtn}>
            <Image source={Apple} style={styles.IconImg} />
            <Text style={styles.IconText}>Sign In with Apple</Text>
        </TouchableOpacity>
        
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
        paddingVertical: 15,
        fontWeight: 'bold',
        
    },
    subtitle: {
        fontSize: 18,
        fontFamily: 'serif',
        marginBottom: 10
    },
    formContainer: {
        marginVertical: 10,
        flexDirection: 'row',
        alignItems: 'center',
    },
    formText: {
        fontFamily: 'serif',
        fontSize: 17,
        paddingLeft: 3,
        paddingBottom: 4,
        paddingTop: 8
    },
    formInput: {
        backgroundColor: '#D3D3D3',
        width: '95%',
        padding: 18,
        borderRadius: 10,
        marginTop: 5,
        fontSize: 16,
        color: '#000',
        fontWeight: 'bold'
    },
    Eyeicon: {
        width: 30,
        height: 30,
        position: 'relative',
        right: 40
    },
    forgotText: {
        marginVertical: 20,
        color: 'teal',
        fontSize: 17,
        fontFamily: 'serif'
    },
    loginBtn: {
        backgroundColor: '#047857',
        alignSelf: 'center',
        paddingHorizontal: '42%',
        paddingVertical: 12,
        borderRadius: 10,
        marginVertical: 10
    },
    loginText: {
        fontSize: 18,
        fontWeight: 'bold'
    },
    signUpBtn: {
        display: 'flex',
        flexDirection: 'row',
        alignSelf: 'center',
        marginTop: 10,
        gap: 2
    },
    signUpText: {
        fontSize: 17,
        fontWeight: '500'
    },
    OrCont: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 15
    },
    line: {
        flex: 1,
        height: 1,
        backgroundColor: '#ccc'
    },
    text: {
        marginHorizontal: 10,
        fontWeight: 'bold',
        fontSize: 15,
        color: '#666'
    },
    IconBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        backgroundColor: '#D3D3D3',
        borderWidth: 1,
        paddingVertical: 20,
        alignSelf: 'center',
        borderRadius: 60,
        paddingHorizontal: '20%',
        marginBottom: 10
    },
    IconImg: {
        width: 20,
        height: 25
    },
    IconText: {
        fontSize: 17,
        fontFamily: 'serif',
        fontWeight: 'bold',
        color: '#fff'
    }

})

export default SignInScreen;