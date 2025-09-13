// src/types/react-native.d.ts
import 'react-native';

declare module 'react-native' {
  // Extend common RN props with `className`
  interface ViewProps {
    className?: string;
  }
  interface TextProps {
    className?: string;
  }
  interface ImageProps {
    className?: string;
  }
  interface ScrollViewProps {
    className?: string;
  }
  interface SafeAreaViewProps {
    className?: string;
  }
  interface TouchableOpacityProps {
    className?: string;
  }
  interface ButtonProps {
    className?: string;
  }
}
