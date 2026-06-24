import { Image } from "react-native";
import { colors } from "./colors";

interface IconProps {
  size: number;
  color: string;
}

export const icons = {
  stars: (size = 20, color = colors.icon) => (
    <Image
      source={require("../assets/icons/stars.png")}
      style={{ width: size, aspectRatio: 1, tintColor: color }}
    />
  ),
  edit: (size = 20, color = colors.icon) => (
    <Image
      source={require("../assets/icons/edit.png")}
      style={{ width: size, aspectRatio: 1, tintColor: color }}
    />
  ),
  settings: (size = 20, color = colors.icon) => (
    <Image
      source={require("../assets/icons/settings.png")}
      style={{ width: size, aspectRatio: 1, tintColor: color }}
    />
  ),
  bell: (size = 20, color = colors.icon) => (
    <Image
      source={require("../assets/icons/bell.png")}
      style={{ width: size, aspectRatio: 1, tintColor: color }}
    />
  ),
  menu: (size = 20, color = colors.icon) => (
    <Image
      source={require("../assets/icons/menu.png")}
      style={{ width: size, aspectRatio: 1, tintColor: color }}
    />
  ),
  nextArrow: (size = 20, color = colors.icon) => (
    <Image
      source={require("../assets/icons/nextArrow.png")}
      style={{ width: size, aspectRatio: 1, tintColor: color }}
    />
  ),
  upArrow: (size = 20) => (
    <Image
      source={require("../assets/icons/up-arrow.png")}
      style={{ width: size, aspectRatio: 1 }}
    />
  ),
  badge: (size = 20) => (
    <Image
      source={require("../assets/icons/badge.png")}
      style={{ width: size, aspectRatio: 1 }}
    />
  ),
  insta: (size = 20) => (
    <Image
      source={require("../assets/icons/insta.png")}
      style={{ width: size, aspectRatio: 1 }}
    />
  ),
};
