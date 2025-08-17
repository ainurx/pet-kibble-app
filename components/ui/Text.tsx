import React from 'react';

import { Text as PText } from 'react-native-paper';

export enum textVariant {
    Large = 'Large',
    Medium = 'Medium',
    Small = 'Small'
}

interface textInterface {
    children?: React.ReactNode,
    content?: string | number;
    variant?: textVariant;
    color?: string, 
    bold?: boolean,
    align?: "left" | "auto" | "right" | "center" | "justify" | undefined
    style?: object,
    lineHeight?: number
}

const Text: React.FC<textInterface> = ({ 
    children, 
    content, 
    variant = textVariant.Medium, 
    color = '000', 
    bold = false, 
    style, 
    align ='left',
    lineHeight = 24
}) => {
  return (
    <PText 
        variant={variant === textVariant.Medium ?'bodyMedium': variant === textVariant.Small ? 'bodySmall' : 'bodyLarge'}
        style={{
            color: `#${color}`,
            fontWeight: bold ? 'bold' : 'normal',
            textAlign: align,
            lineHeight: lineHeight,
            ...style
        }}    
    >
        { children || content }
    </PText>
  )
}

export default Text