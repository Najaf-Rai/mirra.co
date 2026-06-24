import { StyleSheet, Text, TextProps, TextStyle } from 'react-native';
import React from 'react';
import { colors } from '../utils';
import { fonts } from '../utils/fonts';

// Type definition for font family keys
type FontFamilyKey =
  | 'm'
  | 'l'
  | 'r'
  | 'b'
  | 's'
  | 'M'
  | 'L'
  | 'R'
  | 'B'
  | 'S'
  | 'mi'
  | 'li'
  | 'ri'
  | 'bi'
  | 'si'
  | 'Mi'
  | 'Li'
  | 'Ri'
  | 'Bi'
  | 'Si';

// Font type mapping
const type: Record<FontFamilyKey, string> = {
  m: fonts.medium,
  l: fonts.light,
  r: fonts.regular,
  b: fonts.bold,
  s: fonts.semiBold,
  M: fonts.medium,
  L: fonts.light,
  R: fonts.regular,
  B: fonts.bold,
  S: fonts.semiBold,
  // mi: fonts.mediumItalic,
  // li: fonts.lightItalic,
  // ri: fonts.italic,
  // bi: fonts.boldItalic,
  // si: fonts.semiboldItalic,
  // Mi: fonts.mediumItalic,
  // Li: fonts.lightItalic,
  // Ri: fonts.italic,
  // Bi: fonts.boldItalic,
  // Si: fonts.semiboldItalic,
};

// Base props interface
interface BaseTextProps extends TextProps {
  fontSize?: number;
  fontFamily?: FontFamilyKey;
  color?: string;
  style?: TextStyle | TextStyle[];
  underlined?: boolean;
  children?: React.ReactNode;
}

// Heading component props
interface HeadingProps extends BaseTextProps {
  fontSize?: number;
  fontFamily?: FontFamilyKey;
  color?: string;
  align?: 'left' | 'center' | 'right' | 'auto' | 'justify';
}

const Heading: React.FC<HeadingProps> = ({
  fontSize = 18,
  fontFamily = 'B',
  color = colors.primary,
  style,
  children,
  underlined = false,
  align = 'left',
  ...props
}) => {
  return (
    <Text
      allowFontScaling={false}
      style={[
        {
          letterSpacing: 0.4,
          fontSize,
          fontFamily: type[fontFamily],
          color,
          textAlign: align,
          includeFontPadding: false,
        },
        underlined ? __styles.undelinedNormal : null,
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
};

// Title component props
interface TitleProps extends BaseTextProps {
  fontSize?: number;
  fontFamily?: FontFamilyKey;
  color?: string;
  align?: 'left' | 'center' | 'right' | 'auto' | 'justify';
}

const Title: React.FC<TitleProps> = ({
  fontSize = 16,
  fontFamily = 'B',
  color = colors.text,
  style,
  children,
  underlined = false,
  align = 'left',
  ...props
}) => {
  return (
    <Text
      allowFontScaling={false}
      style={[
        {
          letterSpacing: 0.4,
          fontSize,
          fontFamily: type[fontFamily],
          color,
          textAlign: align,
          includeFontPadding: false,
        } as TextStyle,
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
};

// Regular component props
interface RegularProps extends BaseTextProps {
  fontSize?: number;
  fontFamily?: FontFamilyKey;
  color?: string;
  align?: 'left' | 'center' | 'right' | 'auto' | 'justify';
}

const Regular: React.FC<RegularProps> = ({
  fontSize = 14,
  fontFamily = 'S',
  color = colors.text,
  style,
  align = 'left',
  underlined = false,
  children,
  ...props
}) => {
  return (
    <Text
      allowFontScaling={false}
      style={[
        {
          letterSpacing: 0.4,
          fontSize,
          fontFamily: type[fontFamily],
          color,
          textAlign: align,
          includeFontPadding: false,
        },
        underlined ? __styles.underline : null,
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
};

// Description component props
interface DescriptionProps extends BaseTextProps {
  fontSize?: number;
  fontFamily?: FontFamilyKey;
  color?: string;
  align?: 'left' | 'center' | 'right' | 'auto' | 'justify';
  mb?: number;
}

const Description: React.FC<DescriptionProps> = ({
  fontSize = 12,
  fontFamily = 'R',
  color = colors.text,
  style,
  align = 'left',
  underlined = false,
  children,
  mb,
  ...props
}) => {
  return (
    <Text
      allowFontScaling={false}
      style={[
        {
          letterSpacing: 0.4,
          fontSize,
          fontFamily: type[fontFamily],
          color,
          textAlign: align,
          marginBottom: mb,
          includeFontPadding: false,
        },
        underlined ? __styles.underline : null,
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
};

// Label component props
interface LabelProps extends Omit<TextProps, 'style'> {
  style?: TextStyle | TextStyle[];
  underlined?: boolean;
  children?: React.ReactNode;
  align?: 'left' | 'center' | 'right' | 'auto' | 'justify';
  required?: boolean
}

const Label: React.FC<LabelProps> = ({
  style,
  underlined,
  children,
  align = 'left',
  required = false,
  ...props
}) => {
  return (
    <Text
      allowFontScaling={false}
      style={[
        {
          letterSpacing: 0.4,
          fontSize: 11,
          fontFamily: fonts.bold,
          textAlign: align,
          includeFontPadding: false,
          color: colors.text
        },
        { marginVertical: 5 },
        underlined ? __styles.underline : null,
        style,
      ]}
      {...props}
    >
      {children}
      {required && (
        <Description color={colors.danger1} fontFamily="B">
          {' *'}
        </Description>
      )}
    </Text>
  );
};


// Description component props
interface MiniDescriptionProps extends BaseTextProps {
  fontSize?: number;
  fontFamily?: FontFamilyKey;
  color?: string;
  align?: 'left' | 'center' | 'right' | 'auto' | 'justify';
  mb?: number;
}

const MiniDescription: React.FC<MiniDescriptionProps> = ({
  fontSize = 9,
  fontFamily = 'R',
  color = colors.txtLight,
  style,
  align = 'left',
  underlined = false,
  children,
  mb,
  ...props
}) => {
  return (
    <Text
      allowFontScaling={false}
      style={[
        {
          letterSpacing: 0.4,
          fontSize,
          fontFamily: type[fontFamily],
          color,
          textAlign: align,
          marginBottom: mb,
          includeFontPadding: false,
        },
        underlined ? __styles.underline : null,
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
};


export { Heading, Title, Regular, Description, Label, MiniDescription };

const __styles = StyleSheet.create({
  underline: {
    textDecorationLine: 'underline',
    fontStyle: 'italic',
  },
  undelinedNormal: {
    textDecorationLine: 'underline',
  },
});
