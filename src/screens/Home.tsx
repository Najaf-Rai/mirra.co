import {
  View,
  Text,
  ScrollView,
  ImageBackground,
  StyleSheet,
} from "react-native";
import React from "react";
import RootView from "../Components/RootView";
import BoxView from "../Components/BoxView";
import { Flex, Row } from "../Components/FlexViews";
import { icons } from "../utils/icons";
import { Description, Regular, Title } from "../Components/Typography";
import { colors } from "../utils";
import MyBlurView from "../Components/MyBlurView";
import { LinearGradient } from "expo-linear-gradient";

const Home = () => {
  return (
    <RootView>
      <Flex flex={1}>
        <Row>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ overflow: "visible" }}
          >
            <BoxView icon={icons.stars} withWhiteEffect text="Train AI Chat" />
            <Flex ml={10} />
            <BoxView icon={icons.edit} text="Edit" />
            <Flex ml={10} />
            <BoxView icon={icons.settings} />
            <Flex ml={10} />
            <BoxView badge={2} icon={icons.bell} />
            <Flex ml={10} />
            <BoxView icon={icons.menu} />
          </ScrollView>
        </Row>

        <Flex mt={20} />
        <View style={styles.imgContainer}>
          <ImageBackground
            source={require("../assets/Images/img1.jpg")}
            style={styles.img}
            resizeMode="cover"
          >
            <LinearGradient
              style={{ paddingHorizontal: 5 }}
              colors={["#000000bf", "#00000003"]}
            >
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={{ overflow: "visible" }}
              >
                <Row>
                  {list.map((item, index) => (
                    <MyBlurView>
                      <Row alignItems="center" style={styles.card}>
                        <Title
                          color={colors.textMain}
                          fontSize={18}
                          fontFamily="M"
                        >
                          {item?.count}
                        </Title>
                        <Flex ml={10}>
                          <Regular fontSize={12} color={colors.textMain}>
                            {item?.title}
                          </Regular>
                          <Row marginTop={-2} alignItems="center">
                            <Description fontSize={10} fontFamily="M">
                              Last 7 days
                            </Description>
                            {icons.upArrow(20)}
                            <Description
                              fontSize={10}
                              fontFamily="M"
                              color={colors.primary}
                            >
                              {item?.percentage}%
                            </Description>
                          </Row>
                        </Flex>
                      </Row>
                    </MyBlurView>
                  ))}
                </Row>
              </ScrollView>
            </LinearGradient>
            <Flex flex={1} />
            <LinearGradient
              colors={["#00000003", "#000000aa"]}
              style={{
                height: 100,
                justifyContent: "flex-end",
                paddingBottom: 10,
              }}
            ></LinearGradient>
          </ImageBackground>
        </View>
      </Flex>
    </RootView>
  );
};

export default Home;

const styles = StyleSheet.create({
  imgContainer: {
    height: 600,
    width: "100%",
    borderRadius: 24,
    overflow: "hidden",
  },
  img: { flex: 1, borderRadius: 24 },
  card: { paddingVertical: 5, paddingHorizontal: 10 },
});
const list = [
  {
    count: 64,
    title: "PROFILE VIEWS",
    subTitle: "Last 7 days",
    percentage: 20,
  },
  {
    count: 35,
    title: "DP CHATS",
    subTitle: "Last 7 days",
    percentage: 14,
  },
  {
    count: 18,
    title: "CONNECTIONS",
    subTitle: "Last 7 days",
    percentage: 14,
  },
];
