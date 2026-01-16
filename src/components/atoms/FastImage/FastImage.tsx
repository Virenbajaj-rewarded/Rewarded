import { useState, useEffect, memo } from 'react';
import { View, StyleSheet, type DimensionValue } from 'react-native';
import FastImageLib from 'react-native-fast-image';
import { Typography } from '@/components';
import { Skeleton } from '@/components/atoms/Skeleton';
import { styles } from './FastImage.styles';
import { CustomFastImageProps } from './FastImage.types';

const FastImageComponent = ({
  uri,
  style,
  placeholder,
  showLoader = true,
  placeholderText = 'Logo',
  placeholderStyle,
  onLoadStart,
  onLoad,
  onError,
  priority = FastImageLib.priority.normal,
  cache = FastImageLib.cacheControl.immutable,
  resizeMode = FastImageLib.resizeMode.cover,
  ...props
}: CustomFastImageProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setIsLoading(false);
    setHasError(false);
  }, [uri]);

  const handleLoadStart = () => {
    setIsLoading(true);
    setHasError(false);
    onLoadStart?.();
  };

  const handleLoad = () => {
    setIsLoading(false);
    onLoad?.();
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
    onError?.();
  };

  if (!uri || hasError) {
    if (placeholder) {
      return <View style={style}>{placeholder}</View>;
    }

    return (
      <View style={[styles.placeholder, placeholderStyle || style]}>
        <Typography fontVariant="bold" fontSize={24} color="#FFFFFF">
          {placeholderText}
        </Typography>
      </View>
    );
  }

  // Extract dimensions from style for skeleton
  const getDimensions = (): { width: DimensionValue; height: DimensionValue } => {
    if (!style) return { width: '100%', height: '100%' };
    const flatStyle = StyleSheet.flatten(style);
    return {
      width: (flatStyle.width as DimensionValue) || '100%',
      height: (flatStyle.height as DimensionValue) || '100%',
    };
  };

  const dimensions = getDimensions();

  return (
    <View style={style}>
      <FastImageLib
        source={{
          uri,
          priority,
          cache,
        }}
        style={style}
        resizeMode={resizeMode}
        onLoadStart={handleLoadStart}
        onLoad={handleLoad}
        onError={handleError}
        {...props}
      />
      {isLoading && showLoader && (
        <View style={[styles.loader, StyleSheet.absoluteFill]}>
          <Skeleton
            loading={true}
            width={dimensions.width}
            height={dimensions.height}
            style={StyleSheet.absoluteFill}
          />
        </View>
      )}
    </View>
  );
};

export default memo(FastImageComponent);
