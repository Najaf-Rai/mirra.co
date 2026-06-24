import { View, Text, StyleSheet } from "react-native";
import React, { JSX } from "react";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { Regular, Title } from "./Typography";
import { Flex, Row } from "./FlexViews";
import { colors, fonts } from "../utils";

interface BoxViewProps {
  text?: string;
  icon?: ((size: number, color: string) => JSX.Element) | null;
  withWhiteEffect?: boolean;
  badge?: number;
}

const BoxView = ({
  text,
  icon,
  withWhiteEffect = false,
  badge = 0,
}: BoxViewProps) => {
  const innerContent = (
    <Row>
      {!!icon && icon?.(18, colors.icon)}
      {!!text && (
        <Flex ml={!!icon ? 5 : 0}>
          <Regular fontFamily="L">{text}</Regular>
        </Flex>
      )}
    </Row>
  );

  return (
    <View>
      <View
        style={{
          borderWidth: 1,
          borderColor: colors.border,
          borderRadius: 10,
          overflow: "hidden",
          justifyContent: "center",
          alignItems: !text && icon ? "center" : undefined,
          paddingHorizontal: !withWhiteEffect ? 10 : 0,
          height: 44,
          width: !text && icon ? 44 : undefined,
        }}
      >
        <BlurView tint="dark" intensity={60} style={{ borderRadius: 10 }}>
          {withWhiteEffect ? (
            <LinearGradient
              style={{ paddingVertical: 15, paddingHorizontal: 10 }}
              colors={["#FFFFFF00", "#FFFFFF22", "#FFFFFF00"]}
              // locations={[0, 0.1, 1]}
              // start={{ x: 1, y: 0 }}

              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              {innerContent}
            </LinearGradient>
          ) : (
            innerContent
          )}
          {/* {withWhiteEffect && ( */}

          {/* )} */}
        </BlurView>
      </View>
      {!!badge && (
        <View style={s.badge}>
          <Text style={s.badgeText}>{badge}</Text>
        </View>
      )}
    </View>
  );
};

export default BoxView;

const s = StyleSheet.create({
  badge: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: colors.primary,
    borderRadius: 9,
    minWidth: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: colors.border,
  },
  badgeText: {
    color: "#1a1a1a",
    fontSize: 10,
    fontFamily: fonts.semiBold,
  },
});
