import { View, StatusBar, ViewStyle } from 'react-native';
import React, { ReactNode } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../utils';

interface props {
    children: ReactNode;
    noSafeArea?: boolean | false;
    noStatusBarHeight?: boolean | false;
    statusColor?: string;
    backgroundColor?: string;
    barStyle?: 'light-content' | 'dark-content';
    isInBottomTab?: boolean;
    style?: ViewStyle;
    paddingHorizontal?: number;
    enableBottomInset?: boolean;
}

const RootView = ({
    children = undefined,
    noSafeArea = false,
    noStatusBarHeight = false,
    statusColor = colors.bgColor,
    backgroundColor = colors.bgColor,
    barStyle = 'light-content',
    isInBottomTab = false,
    style = undefined,
    paddingHorizontal = 10,
    enableBottomInset = false,
}: props) => {
    const { top, left, right, bottom } = useSafeAreaInsets();

    return (
        <View
            style={{
                backgroundColor: statusColor,
                flex: 1,
                paddingTop:
                    !noStatusBarHeight && noSafeArea
                        ? StatusBar.currentHeight
                        : undefined,
                ...style,
            }}
        >
            <StatusBar
                translucent={true}
                backgroundColor={statusColor}
                barStyle={barStyle}
                animated={true}
            />
            {noSafeArea ? (
                children
            ) : (
                <View
                    style={{
                        flex: 1,
                        paddingTop: top,
                        paddingLeft: left,
                        paddingRight: right,
                        // paddingBottom: bottomTabHeight,
                        backgroundColor: statusColor,
                    }}
                >
                    <View
                        style={{
                            flex: 1,
                            paddingHorizontal: paddingHorizontal,
                            backgroundColor: backgroundColor,
                        }}
                    >
                        {children}
                    </View>
                    {enableBottomInset && (
                        <View
                            style={{ height: bottom || 10, backgroundColor: backgroundColor }}
                        />
                    )}
                </View>
            )}
        </View>
    );
};

export default RootView;
