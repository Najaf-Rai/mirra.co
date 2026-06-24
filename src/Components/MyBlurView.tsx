import { View, Text } from "react-native";
import React from "react";
import { BlurView } from "expo-blur";
import { Flex } from "./FlexViews";

interface MyBlurViewProps {
  children: React.ReactNode;
  style?: object;
}

const MyBlurView = ({ children, style }: MyBlurViewProps) => {
  return (
    <Flex
      style={[
        {
          borderRadius: 16,
          marginLeft: 5,
          marginTop: 10,
          alignSelf: "flex-start",
          overflow: "hidden",
        },
        style,
      ]}
    >
      <BlurView tint="dark" intensity={30}>
        {children}
      </BlurView>
    </Flex>
  );
};

export default MyBlurView;
