import React from 'react';

import { Text } from 'react-native-paper';

export enum textVariant {
    Medium = 'Medium',
    Small = 'Small'
}

interface textInterface {
    content: string | number;
    variant?: textVariant;
    color?: string, 
    bold?: boolean,
    style?: object,
    align?: "left" | "auto" | "right" | "center" | "justify" | undefined
}

const Title: React.FC<textInterface> = ({ 
    content, 
    variant = textVariant.Medium, 
    color = '000', 
    bold = false, 
    style={},
    align='left'
}) => {
  return (
    <Text 
        variant={variant === textVariant.Medium ?'headlineMedium': 'headlineSmall'}
        style={{
            color: `#${color}`,
            textAlign: align,
            fontWeight: bold ? 'bold' : 'normal',
            ...style
        }}    
    >
        { content }
    </Text>
  )
}

export default Title