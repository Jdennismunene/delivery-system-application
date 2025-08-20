import Biriyani from '@/assets/images/biriyani.png';
import Notification from '@/assets/images/notification.png';
import Right from '@/assets/images/right-icon.png';
import Search from '@/assets/images/search.png';
import { useRef } from 'react';
import { FlatList, Image, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Foods } from '../../../assets/assets';

const HomeScreen = () => {

  const flatListRef = useRef();

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView keyboardShouldPersistTaps="handled">
    <SafeAreaView style={styles.container}>
      <View style={styles.input1}>
        <Text style={styles.title}>Home</Text>
        <TouchableOpacity>
        <Image source={Notification} style={styles.image} resizeMode='contain' />
        </TouchableOpacity>
      </View>
      <View style={styles.searchBtn}>
        <Image source={Search} style={styles.searchImg} />
        <TextInput placeholder='search' style={styles.search} />
      </View>
      <TouchableOpacity style={styles.location}>
        <Text style={styles.text1}>Delivery To Home</Text>
        <Text style={styles.text2}>Utama Street no.14, Pamba</Text>
        <Image source={Right} style={styles.right} />
        <View style={styles.textCont}>
          <Text style={styles.text3}>2.4Km</Text>
        </View>
      </TouchableOpacity>
      <View style={styles.card}>
        <Text style={styles.text4}>Chicken Teriyaki</Text>
        <Text style={styles.text5}>Discount 29%</Text>
        <TouchableOpacity style={styles.textBtn}>
          <Text style={styles.text6}>Order Now</Text>
        </TouchableOpacity>
        <Image source={Biriyani} resizeMode='contain' style={styles.image2} />
      </View>
      <View style={styles.container2}>
        <Text style={styles.text7}>Top of The Week</Text>
        <FlatList data={Foods} ref={flatListRef} horizontal pagingEnabled showsHorizontalScrollIndicator={false} keyExtractor={(item) => item.id} renderItem={({item}) => (
          <TouchableOpacity style={styles.FoodCard}>
            <Image source={item.image} style={styles.FoodImg} />
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardPrice}>{item.price}</Text>
          </TouchableOpacity>
        )} />
      </View>
    </SafeAreaView>
    </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: '20%',
    justifyContent: 'flex-start',
    backgroundColor: '#fff'
  },
  input1: {
    display: 'flex',
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 5
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    fontFamily: 'serif'
  },
  image: {
    width: 25,
    height: 25,
    color: 'red',
    position: 'relative',
    left: '400%'
  },
  searchBtn: {
    display: 'flex',
    flexDirection: 'row',
    alignSelf: 'center',
    borderWidth: 1.2,
    width: '85%',
    marginVertical: 10,
    borderRadius: 10
  },
  searchImg: {
    width: 40,
    height: 40
  },
  search : {
    fontSize: 20
  },
  location: {
    borderWidth: 1.2,
    marginVertical: 10,
    backgroundColor: '#047857',
    width: '85%',
    borderRadius: 10,
    shadowColor: '#fff',
    shadowOffset: {
      width: 0,
      height: 5
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    alignSelf: 'center'
  },
  right: {
    width: 40,
    height: 40,
    position: 'absolute',
    right: 2,
    color: '#fff'
  },
  text1: {
    paddingLeft: 15,
    paddingTop: 10,
    fontSize: 17,
    color: '#fff',
    fontFamily: 'serif'
  },
  text2: {
    paddingLeft: 15,
    paddingTop: 3,
    color: '#fff',
    fontSize: 15
  },
  textCont: {
    marginLeft: 15,
    marginTop: 4,
    backgroundColor: '#fff',
    width: 60,
    padding: 10,
    marginBottom: 10,
    borderRadius: 10
  },
  text3: {
    fontSize: 15,
    fontFamily: 'serif'
  },
  card: {
    width: '85%',
    height: 150,
    backgroundColor: 'gray',
    marginVertical: 10,
    borderRadius: 10,
    alignSelf: 'center'
  },
  image2: {
    width: 170,
    position: 'relative',
    bottom: '155%',
    left: '47%'
  },
  text4: {
    fontSize: 20,
    fontFamily: 'serif',
    fontWeight: 'bold',
    color: '#000',
    paddingTop: 10,
    position: 'relative',
    top: 20,
    paddingLeft: 10
  },
  text5: {
    position: 'relative',
    top: 20,
    paddingLeft: 10,
    fontSize: 16,
    fontFamily: 'serif'
  },
  textBtn: {
    position: 'relative',
    top: 30,
    marginLeft: 10,
    backgroundColor: '#047857',
    width: 110,
    padding: 12,
    borderRadius: 10
  },
  text6: {
    fontSize: 17,
    fontFamily: 'serif',
    color: '#fff'
  },
  text7: {
    fontSize: 19,
    fontFamily: 'serif',
    marginHorizontal: 28,
    marginVertical: 10,
    fontWeight: 'bold'
  },

  FoodCard: {
    backgroundColor: '#fff',
    width: 150,
    height: 170,
    borderRadius: 10,
    marginRight: 12,
    marginLeft: 16,
    marginBottom: 10,
    padding: 10,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5
  },
  FoodImg: {
    width: '100%',
    height: 100,
    borderRadius: 8
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: 'serif',
    marginVertical: 3,
    alignSelf: 'center'
  },
  cardPrice: {
    fontSize: 17,
    alignSelf: 'center',
    fontWeight: '400',
    color: '#fff',
  },
  container2: {
    
  }
})

export default HomeScreen