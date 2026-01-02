import Ionicons from "@expo/vector-icons/Ionicons";
import { Image } from "expo-image";
import React, { useEffect, useState } from "react";
import { Alert, FlatList, StyleSheet, Text, View } from "react-native";

import { createNativeStackNavigator } from "@react-navigation/native-stack";

type newsItem = {
  id: string;
  sourceName: string;
  title: string;
  description: string;
  urlToImage: string;
};

type RootStackParamList = {
  Home: undefined;
  Detail: { dataItem: newsItem };
};

const blurhash =
  "|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[";

const Stack = createNativeStackNavigator<RootStackParamList>();

function HomeScreen({ navigation }: any) {
  const [newsList, setNews] = useState<newsItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const getNewsList = async () => {
    try {
      setIsLoading(true);

      const result = await fetch(
        "https://newsapi.org/v2/everything?q=bahlil&from=2025-12-02&sortBy=publishedAt&apiKey=86ed9b36a6864b659e08d2aa2b276358"
      );

      const json = await result.json();

      const resultNewFormat = json.map((news: any) => ({
        id: Date.now().toString(),
        sourceName: news.source.name,
        title: news.title,
        description: news.description,
        urlToImage: news.urlToImage,
      }));

      setNews(resultNewFormat);
    } catch (error) {
      Alert.alert("Error", "Tidak dapat mengambil news");
    } finally {
      setIsLoading(false);
    }
  };

  const listCard = (news: newsItem) => (
    <View>
      <View>
        <Image
          placeholder={{ blurhash }}
          source={news.urlToImage}
          contentFit="cover"
          transition={1000}
        />

        <View>
          <Text>{news.title}</Text>

          <Text>{news.description}</Text>
        </View>

        <Ionicons name="arrow-forward-circle" size={32} color="grey" />
      </View>
    </View>
  );

  useEffect(() => {
    getNewsList();
  }, []);

  return (
    <View style={styles.viewport}>
      <Text style={styles.judulText}>menit.com</Text>

      <View style={styles.mainContainer}>
        <FlatList
          data={newsList}
          renderItem={}
          keyExtractor={(item) => item.id}
        ></FlatList>
      </View>
    </View>
  );
}

export default function App() {}

const styles = StyleSheet.create({
  viewport: {
    flex: 1,
    justifyContent: "center",
    alignContent: "center",
    backgroundColor: "#FDFFFE",
    padding: 32,
  },
  judulText: {
    textAlign: "center",
    fontSize: 24,
    fontWeight: "bold",
  },
  mainContainer: {
    flexDirection: "column",
    backgroundColor: "white",
  },
});
