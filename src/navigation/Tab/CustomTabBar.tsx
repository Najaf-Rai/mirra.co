import {
  Image,
  LayoutChangeEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { colors, fonts } from "../../utils";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";

const BAR_H = 60;
const PILL_H = 53;
const PILL_R = 22;
const PILL_W = 73;

const tabs = [
  {
    name: "Home",
    icon: require("../../assets/Images/dummyUser.png"),
    badge: 2,
  },
  {
    name: "Contacts",
    icon: require("../../assets/tabIcons/users.png"),
    badge: 2,
  },
  {
    name: "Messages",
    icon: require("../../assets/tabIcons/send.png"),
    badge: 12,
  },
  { name: "Chats", icon: require("../../assets/tabIcons/msg.png"), badge: 2 },
  { name: "Network", icon: require("../../assets/tabIcons/search.png") },
];

const CustomTabBar = ({ state, navigation }) => {
  return (
    <View style={s.bar}>
      <BlurView tint="dark" intensity={60} style={s.blurView}>
        {tabs.map((tab, i) => {
          const active = state.index === i;
          return (
            <Pressable
              key={tab.name}
              style={s.tab}
              onPress={() => navigation.navigate(tab.name)}
            >
              {active && (
                <View style={s.pill}>
                  <BlurView tint="dark" intensity={60} style={s.pillBlur}>
                    <LinearGradient
                      style={s.pillBlur}
                      colors={["#FFFFFF00", "#FFFFFF0F"]}
                      locations={[0.5, 1]}
                      start={{ x: 0, y: 0 }}
                    ></LinearGradient>
                  </BlurView>
                </View>
              )}
              <Image source={tab.icon} style={[s.icon]} />
              {tab.badge != null && (
                <View style={s.badge}>
                  <Text style={s.badgeText}>{tab.badge}</Text>
                </View>
              )}
            </Pressable>
          );
        })}
      </BlurView>
    </View>
  );
};

export default CustomTabBar;

const s = StyleSheet.create({
  blurView: {
    flexDirection: "row",
    alignItems: "center",
  },
  bar: {
    position: "absolute",
    bottom: 30,
    alignSelf: "center",
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    width: "90%",
    // height: BAR_H,
    overflow: "hidden",
    paddingHorizontal: 5,
  },
  tab: {
    flex: 1,
    height: BAR_H,
    alignItems: "center",
    justifyContent: "center",
  },
  pill: {
    position: "absolute",
    overflow: "hidden",
    // width: PILL_W,
    // height: PILL_H,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pillBlur: {
    width: PILL_W,
    height: PILL_H,
    borderRadius: 18,
  },
  icon: {
    height: 24,
    width: 24,
    borderRadius: 7,
  },
  badge: {
    position: "absolute",
    top: 10,
    right: 11,
    backgroundColor: colors.primary,
    borderRadius: 9,
    minWidth: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: colors.border,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 10,
  },
  badgeText: {
    color: "#1a1a1a",
    fontSize: 10,
    fontFamily: fonts.semiBold,
  },
});
