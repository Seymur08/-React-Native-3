import { Text, View, FlatList, Image, } from 'react-native'

const List = ({ data, title }) => {
    return (
        <>
            <Text className='ml-[20px] text-[22px] text-[#1034e8]'>{title}</Text>
            <FlatList contentContainerStyle={{ padding: 10 }} horizontal data={data} showsHorizontalScrollIndicator={true} renderItem={({ item }) => (
                <View key={item.id} className='p-4 m-2 border-2 rounded-[10px] border-blue-400 bg-gray-200' >
                    <Image
                        source={{ uri: item.image }}
                        className='w-[100px] h-[100px] mb-4'
                    />
                    <Text style={{ fontSize: 18, fontWeight: "bold" }}>{item.title}</Text>
                    <Text>{item.category}</Text>
                    <Text>${item.price}</Text>
                </View>
            )} />
        </>
    )
}

export default List