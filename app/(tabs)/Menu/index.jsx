import Notification from '@/assets/images/notification.png';
import Search from '@/assets/images/search.png';
import { useState } from 'react';
import { Dimensions, FlatList, Image, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Featured } from '../../../assets/assets';

const screenWidth = Dimensions.get('window').width;
const cardWidth = screenWidth / 2 -24;

const MenuScreen = () => {

  const [selected, setSelected] = useState('All');

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios'? 'padding' : 'height'}>
      <ScrollView keyboardShouldPersistTaps='handled'>
    <SafeAreaView style={styles.container}>
      <View style={styles.part1}>
      <Text style={styles.title}>Menu</Text>
      <TouchableOpacity>
        <Image source={Notification} style={styles.notification} />
      </TouchableOpacity>
      </View>
        <Text style={styles.text1}>Our Food</Text>
        <Text style={styles.text2}>Special For You.</Text>
        <View style={styles.searchBtn}>
          <Image source={Search} style={styles.searchImg} />
          <TextInput placeholder='Search' />
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {['All', 'Featured', 'Top of week', 'Soup', 'Sea Food'].map((item, index) => (
            <TouchableOpacity key={index} onPress={() => setSelected(item)} style={{marginHorizontal: 10, marginTop: 10}}>
              <Text style={{fontWeight: selected === item ? 'bold' : 'normal', color: selected === item ? '#000' : '#fff', fontSize: 16, marginLeft: 18}}>{item}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.FeaturedCont}>
          <FlatList 
          data={Featured} numColumns={2} keyExtractor={(item) => item.id} renderItem={({item}) => (
            <TouchableOpacity style={[styles.FeaturedCard, {width: cardWidth}]}>
              <Image source={item.image} style={styles.FeaturedImg} />
              <Text>{item.title}</Text>
              <Text>{item.price}</Text>
            </TouchableOpacity>
          )}
          />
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
    justifyContent: 'flex-start'
  },
  part1: {
    flexDirection: 'row',
    alignSelf: 'center',
    gap: 5
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    alignSelf: 'center'
  },
  notification: {
     width: 20,
     height: 20,
     position: 'relative',
     left: 90
  },
  text1: {
    fontSize: 18,
    marginTop: 20,
    marginLeft: 18
  },
  text2: {
    fontSize: 25,
    marginLeft: 18
  },
  searchBtn: {
    display: 'flex',
    alignSelf: 'center',
    flexDirection: 'row',
    borderWidth: 1.5,
    width: '90%',
    marginTop: 10,
    borderRadius: 10
  },
  searchImg: {
    width: 40,
    height: 40
  },
  FeaturedCont: {
    padding: 12,
    flex: 1
  },
  FeaturedCard: {
    margin: 6,
    borderRadius: 10,
    backgroundColor: '#f9f9f9',
    padding: 8
  },
  FeaturedImg: {
    width: '100%',
    height: 120,
    borderRadius: 10
  }
})

export default MenuScreen;