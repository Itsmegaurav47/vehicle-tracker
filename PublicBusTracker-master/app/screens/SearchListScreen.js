import React, {useState, useContext,useEffect } from "react";
import {View,Text,FlatList,StyleSheet,SafeAreaView} from 'react-native'
import {SearchBar,ListItem} from 'react-native-elements'
import {TouchableOpacity} from 'react-native'
import {Context as BusStopsContext} from '../context/BusStopsContext'

const SearchListScreen = ({route,navigation})=>{
    const {onSubmit}=route.params;
    const {state:{busStops:BusStops},getBusStops}=useContext(BusStopsContext);
	if(BusStops==[]) getBusStops();
    const [state,setState]=useState({value:"",
        data:BusStops,
        error:null,
    });
    const searchFilterFunction = text => {   
       if(BusStops!=[]) {const newData = BusStops.filter(item => {      
          const itemData = `${item.name.toUpperCase()}`;             
           const textData = text.toUpperCase();
            
           return itemData.indexOf(textData) > -1;    
        });
        setState({ ...state,value:text,data: newData });  
      }};

      const renderSeparator = () => {
        return (
          <View
            style={{
              height: 1,
              width: '86%',
              backgroundColor: '#CED0CE',
              marginLeft: '14%',
            }}
          />
        );
      };
  

    return (
      <SafeAreaView style={{ flex: 1 ,marginTop:30}} forceInset={{top:'always'}}>
      <View>
      <SearchBar
            placeholder="Type Here..."
            lightTheme
            round
            onChangeText={text => {
              searchFilterFunction(text);
            }}
            value={state.value}
            autoCorrect={false}
            
          />
        <FlatList
          data={state.data}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={()=>{
                onSubmit(item.name);
                navigation.navigate('Search');
            }}>
                <ListItem>
                <ListItem.Chevron name="location-on" color="black" />
                <ListItem.Content>
                  <ListItem.Title>{`${item.name}`}</ListItem.Title>
                </ListItem.Content>
                <ListItem.Chevron color="black"/>
              </ListItem>
            </TouchableOpacity>
          )}
          keyExtractor={item => item._id}
          ItemSeparatorComponent={renderSeparator}
        />
        </View>
      </SafeAreaView>
            
    );
}

const styles = StyleSheet.create({});

export default SearchListScreen;