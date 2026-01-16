import { FastImageProps, Priority, ResizeMode } from 'react-native-fast-image';
import { ViewStyle } from 'react-native';

export type CustomFastImageProps = Omit<FastImageProps, 'source'> & {
  uri?: string;
  placeholder?: React.ReactNode;
  showLoader?: boolean;
  loaderColor?: string;
  placeholderText?: string;
  placeholderStyle?: ViewStyle;
  onLoadStart?: () => void;
  onLoad?: () => void;
  onError?: () => void;
  priority?: Priority;
  cache?: any;
  resizeMode?: ResizeMode;
};
