import { View, StyleSheet, ViewStyle, FlexAlignType } from 'react-native';
import React, { ReactNode } from 'react';

interface RowProps {
  children: ReactNode;
  style?: ViewStyle;
  paddingHorizontal?: number;
  padding?: number;
  alignItems?: 'flex-start' | 'center' | 'flex-end' | 'stretch' | 'baseline';
  justifyContent?:
  | 'flex-start'
  | 'center'
  | 'flex-end'
  | 'space-between'
  | 'space-around'
  | 'space-evenly';
  alignSelf?: FlexAlignType;
  flexWrap?: 'wrap' | 'nowrap' | 'wrap-reverse' | undefined;
  marginBottom?: number;
  marginTop?: number;
  isReverse?: boolean;
  direction?: 'row' | 'column';
  bgColor?: string;
}

interface FlexProps {
  children?: ReactNode;
  style?: ViewStyle;
  flex?: number | undefined;
  alignItems?: 'flex-start' | 'center' | 'flex-end' | 'stretch' | 'baseline';
  justifyContent?:
  | 'flex-start'
  | 'center'
  | 'flex-end'
  | 'space-between'
  | 'space-around'
  | 'space-evenly';
  ph?: number;
  mt?: number | 'auto';
  ml?: number;
  mr?: number;
  direction?: 'ltr' | 'rtl' | 'inherit';
  bgColor?: string;
  p?: number;
}

export const Row: React.FC<RowProps> = ({
  children,
  style,
  alignItems,
  justifyContent,
  paddingHorizontal,
  padding,
  alignSelf,
  flexWrap,
  marginBottom,
  marginTop,
  isReverse = false,
  direction = 'row',
  bgColor,
}) => {
  return (
    <View
      style={[
        direction == 'row'
          ? isReverse
            ? __styles.rowReverse
            : __styles.row
          : direction == 'column'
            ? isReverse
              ? __styles.columnReverse
              : __styles.column
            : undefined,
        {
          alignItems,
          justifyContent,
          padding,
          paddingHorizontal,
          alignSelf,
          flexWrap,
          marginBottom,
          marginTop,
          backgroundColor: bgColor,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
};

export const Flex: React.FC<FlexProps> = ({
  children,
  style,
  alignItems,
  justifyContent,
  flex,
  ph,
  mt,
  ml,
  mr,
  direction = 'ltr',
  bgColor = 'transparent',
  p,
  ...props
}) => {
  return (
    <View
      {...props}
      style={[
        __styles.flex1,
        { flex },
        {
          alignItems,
          justifyContent,
          marginTop: mt,
          paddingHorizontal: ph,
          marginLeft: ml,
          marginRight: mr,
          direction: direction,
          backgroundColor: bgColor,
          padding: p,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
};

const __styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
  },
  rowReverse: {
    flexDirection: 'row-reverse',
  },
  column: {
    flexDirection: 'column',
  },
  columnReverse: {
    flexDirection: 'column-reverse',
  },
  flex1: {},
});
