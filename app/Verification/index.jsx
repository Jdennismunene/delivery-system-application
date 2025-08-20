import { useSignUp } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import { useState } from "react";
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from "react-native";


const VerifyScreen = () => {

  const router = useRouter();

  const { signUp, setActive} = useSignUp();

  const [code, setCode] = useState(["", "", "", "", "", ""]);

  const handleKey = (digit) => {
    const newCode = [...code];
    const index = newCode.findIndex(c => c === '');
    if (index !== -1) {
      newCode[index] = digit;
      setCode(newCode);
    }
  }

  const handleBackSpace = () => {
    const newCode = [...code];
    const index = newCode.findLastIndex(c => c !== '');
    if (index !== -1) {
      newCode[index] = '';
      setCode(newCode);
    }
  };

  const handleVerifyKey = async () => {
    try{
      const codeString = code.join("");
      const completeSignUp = await signUp.attemptEmailAddressVerification({code: codeString});
      await setActive({session: completeSignUp.createdSessionId});
      console.log('Verfication result: ', completeSignUp);
      router.push("/Congratulation")
    } catch (err) {
      alert("Verification failed." + err.error[0].message);
    }
  }

  const handleResendCode = async() => {
    try{
      await signUp.prepareEmailAddressVerification({strategy: "email_code", codeLength: 6})
      alert("Verification code resent to your email.");

    } catch (err) {
      alert("Error resending code: " + err.errors[0].message)
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Verification Email</Text>
      <Text style={styles.subtitle}>Please enter the code that was sent to your email.</Text>
      <Text style={styles.email}>jdennis@gmail.com</Text>

      <View style={styles.inputCont}>
        {code.map((digit, index) => (
          <View key={index} style={styles.inputBox}>
            <Text style={styles.digit}>{digit}</Text>
          </View>
        ))}
      </View>
      <View style={styles.resend}>
        <Text style={styles.text1}>If you didn't receive a code?</Text>
        <TouchableOpacity onPress={handleResendCode}>
          <Text style={styles.text2}>Resend</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.continue} onPress={handleVerifyKey}>
        <Text>Continue</Text>
      </TouchableOpacity>

      <View style={styles.keypad}>
        {[1,2,3,4,5,6,7,8,9,0].map((num, i) => (
          <TouchableOpacity key={i} style={styles.key} onPress={() => handleKey(num.toString())}>
            <Text style={styles.keyText}>{num}</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity onPress={handleBackSpace} style={styles.cancel}>
          <Text style={styles.cancelText}>x</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    marginTop: 10
  },
  title: {
    fontSize: 24,
    color: '#000',
    fontWeight: 'bold',
    fontFamily: 'serif',
    paddingBottom: 10,
    alignSelf: 'center'
  },
  subtitle: {
    fontSize: 17,
    paddingHorizontal: 10
  },
  email: {
    alignSelf: 'center',
    paddingTop: 8,
    fontSize: 16,
    fontWeight: 'bold'
  },
  inputCont: {
    flexDirection: 'row',
    marginVertical: 20,
    justifyContent: 'space-between',
  },
  inputBox: {
    borderWidth: 1.4,
    borderColor: 'gray',
    width: 30,
    height: 30,
    marginHorizontal: 15,
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center'
  },
  digit: {
    fontSize: 20
  },
  resend: {
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
    gap: 5,
  },
  text1: {
    fontSize: 17,
    fontFamily: 'serif'
  },
  text2: {
    fontSize: 17,
    color: 'teal',
    fontWeight: 'bold'
  },
  continue: {
    backgroundColor: '#047857',
    alignSelf: 'center',
    marginTop: 18,
    paddingHorizontal: '30%',
    paddingVertical: 12,
    borderRadius: 10,
    color: '#fff'
  },
  keypad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
  },
  key: {
    height: 60,
    width: 60,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 21,
    borderWidth: 2,
    borderRadius: 10
  },
  keyText: {
    fontSize: 20,
    fontWeight: 'bold'
  },
  cancel: {
    backgroundColor: 'red',
    borderWidth: 2,
    position: 'relative',
    left: 40,
    padding: 18,
    borderRadius: '10%'
  },
  cancelText: {
    fontSize: 20,
    color: '#fff'
  }
})

export default VerifyScreen;