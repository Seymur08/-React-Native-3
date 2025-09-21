import { ScrollView, StyleSheet, Text, View, Image, TouchableOpacity, FlatList } from 'react-native'
import React from 'react'

const HomePage = () => {

    const categories = [
        {
            id: 1,
            title: 'All',

        },
        {
            id: 2,
            title: 'Tech',
        },
        {
            id: 3,
            title: 'Sports',
        },
        {
            id: 4,
            title: 'Food',
        },
        {
            id: 5,
            title: 'Movies',
        },
        {
            id: 6,
            title: 'Fashion',
        },
        {
            id: 7,
            title: 'Books',
        },
    ]



    const products = [
        {
            id: 1,
            title: 'Macbook Pro',
            category: 'Tech',
            image:
                'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&ixid=M3wxMq=80',
            price: 1999
        },
        {
            id: 2,
            title: 'Iphone 14 Pro',
            category: 'Tech',
            image: 'https://m.media-amazon.com/images/I/61HHS0HrjpL._UF1000,1000_QL80_.jpg',
            price: 999
        },
        {
            id: 3,
            title: 'Football',
            category: 'Sports',
            image: 'https://contents.mediadecathlon.com/p2154018/k$62eddd5da1ca0c3add68b47c60eee952/football- size - 5 - first - kick -for-kids - ages - to - 12 - years - yellow.jpg',
            price: 49
        },
        {
            id: 4,
            title: 'Pizza',
            category: 'Food',
            image:
                'https://www.tasteofhome.com/wp-content/uploads/2018/01/Homemade-Pizza_EXPS_FT23_376_EC_120123_3.jpg',
            price: 19
        },
    ]

    return (

        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={true}>
            <ScrollView horizontal showsHorizontalScrollIndicator={true}>
                {categories.map((item) => (
                    <TouchableOpacity
                        key={item.id}
                        style={{ padding: 10, width: 80, backgroundColor: '#224fe3', margin: 8, borderRadius: 10, alignItems: 'center' }}
                    >
                        <Text style={{ color: 'white' }}>{item.title}</Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>


            {/* <ScrollView horizontal showsHorizontalScrollIndicator={true}>
                {products.map((item) => (
                    <View key={item.id} style={{ margin: 10, padding: 10, borderWidth: 1 }}>
                        <Image
                            source={{ uri: item.image }}
                            style={{ width: 100, height: 100, marginBottom: 5 }}
                        />
                        <Text style={{ fontSize: 18, fontWeight: "bold" }}>{item.title}</Text>
                        <Text>{item.category}</Text>
                        <Text>${item.price}</Text>
                    </View>
                ))}
            </ScrollView> */}

            <FlatList contentContainerStyle={{ padding: 10 }} horizontal data={products} renderItem={({ item }) => (
                <View key={item.id} style={{ margin: 10, padding: 10, borderWidth: 1 }}>
                    <Image
                        source={{ uri: item.image }}
                        style={{ width: 100, height: 100, marginBottom: 5 }}
                    />
                    <Text style={{ fontSize: 18, fontWeight: "bold" }}>{item.title}</Text>
                    <Text>{item.category}</Text>
                    <Text>${item.price}</Text>
                </View>
            )} />
        </ScrollView>

    )
}

export default HomePage

const styles = StyleSheet.create({})