import { Movie } from "@/infrastructure/interfaces/movie.interface";
import React from "react";
import { Text, useWindowDimensions, View } from "react-native";

import { Carousel } from "react-native-reanimated-carousel";

interface Props {
  movies: Movie[];
}

const MainSlideshow = ({ movies }: Props) => {
  const width = useWindowDimensions().width;
  return (
    <View className="h-[250px] w-full">
      <Carousel
        data={movies}
        style={{
          width: width,
          height: 350,
          justifyContent: "center",
          alignItems: "center",
        }}
        renderItem={({ item }) => <Text>{item.title}</Text>}
        defaultIndex={1}
      ></Carousel>
    </View>
  );
};

export default MainSlideshow;
