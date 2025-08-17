import React from 'react'

import { Button as PButton } from 'react-native-paper'

interface buttonInterface {
    text: string,
    color?: string
    textColor?: string
    width?: number | "auto" | `${number}%` | null | undefined,
    variant?: 'text' | 'outlined' | 'contained' | 'elevated' | 'contained-tonal',
    style?: object, 
    onPress?: ()=> void
}

const Button: React.FC<buttonInterface> = ({
  text, 
  color = '129990', 
  textColor='FFF', 
  width = 'auto', 
  style = {},
  variant= 'contained',
  onPress
}) => {
  return (
    <PButton 
        buttonColor={`${ ['outlined', 'text'].includes(variant) ? '' : `#${color}` }`}
        textColor={`${ ['outlined', 'text'].includes(variant) ? `#${color}` : `#${textColor}` }`}
        mode={variant}
        style={{ 
          width: width,
          ...style
        }}
        onPress={onPress}
        >
        {text}
    </PButton>
  )
}

export default Button