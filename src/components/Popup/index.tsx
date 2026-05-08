import React, { useEffect } from 'react';
import {
  View,
  Modal,
  Text,
  TouchableOpacity,
  Dimensions,
  Animated,
  ViewStyle,
} from 'react-native';
import styles from './style';
interface PopupProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  showCloseButton?: boolean;
  position?: 'center' | 'bottom' | 'top' | 'left' | 'right';
  backdropOpacity?: number;
  onBackdropPress?: () => void;
  duration?: number;
  width?: number | string;
  height?: number | string;
  style?: ViewStyle;
}
const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
export const Popupcom: React.FC<PopupProps> = ({
  visible,
  onClose,
  title,
  children,
  showCloseButton = true,
  position = 'center',
  backdropOpacity = 0.5,
  onBackdropPress,
  duration = 280,
  width,
  height,
  style,
}) => {
  const [show, setShow] = React.useState(visible);
  const opacity = React.useRef(new Animated.Value(0)).current;
  const backdropAnim = React.useRef(new Animated.Value(0)).current;
  const translateY = React.useRef(new Animated.Value(0)).current;
  const translateX = React.useRef(new Animated.Value(0)).current;

  // 计算初始动画值
  const getInitialTransform = React.useCallback(() => {
    switch (position) {
      case 'bottom':
        return { y: screenHeight, x: 0 };
      case 'top':
        return { y: -screenHeight, x: 0 };
      case 'left':
        return { y: 0, x: -screenWidth };
      case 'right':
        return { y: 0, x: screenWidth };
      default:
        return { y: 50, x: 0 };
    }
  }, [position]);

  // 动画逻辑
  useEffect(() => {
    if (visible) {
      setShow(true);
      const initial = getInitialTransform();
      translateY.setValue(initial.y);
      translateX.setValue(initial.x);

      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration,
          useNativeDriver: true,
        }),
        Animated.timing(backdropAnim, {
          toValue: backdropOpacity,
          duration,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration,
          useNativeDriver: true,
        }),
        Animated.timing(translateX, {
          toValue: 0,
          duration,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      const initial = getInitialTransform();
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 0,
          duration,
          useNativeDriver: true,
        }),
        Animated.timing(backdropAnim, {
          toValue: 0,
          duration,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: initial.y,
          duration,
          useNativeDriver: true,
        }),
        Animated.timing(translateX, {
          toValue: initial.x,
          duration,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setShow(false);
      });
    }
  }, [
    visible,
    duration,
    getInitialTransform,
    opacity,
    backdropAnim,
    backdropOpacity,
    translateY,
    translateX,
  ]);

  // 动态样式
  const popupStyle: ViewStyle = {
    width:
      typeof width === 'number' || typeof width === 'string'
        ? width
        : position === 'bottom' || position === 'top'
        ? '100%'
        : screenWidth * 0.88,
    height:
      typeof height === 'number' || typeof height === 'string'
        ? height
        : undefined,
    borderRadius: 16,
    backgroundColor: '#fff',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 15,
    ...(position === 'bottom' && {
      borderBottomLeftRadius: 0,
      borderBottomRightRadius: 0,
    }),
    ...(position === 'left' && {
      borderTopRightRadius: 0,
      borderBottomRightRadius: 0,
    }),
    ...(position === 'right' && {
      borderTopLeftRadius: 0,
      borderBottomLeftRadius: 0,
    }),
  };

  const handleBackdropPress = () => {
    if (onBackdropPress) {
      onBackdropPress();
    } else {
      onClose();
    }
  };

  if (!show) return null;
  return (
    <Modal
      transparent
      visible={show}
      animationType="none"
      onRequestClose={onClose}
    >
      {/* 背景 */}
      <Animated.View style={[styles.backdrop, { opacity: backdropAnim }]}>
        <TouchableOpacity
          style={styles.backdropTouch}
          activeOpacity={1}
          onPress={handleBackdropPress}
        />
      </Animated.View>
      {/* 内容 */}
      <Animated.View
        style={[
          styles.popup,
          popupStyle,
          position === 'center' && styles.centerPosition,
          position === 'top' && styles.topPosition,
          position === 'bottom' && styles.bottomPosition,
          position === 'left' && styles.leftPosition,
          position === 'right' && styles.rightPosition,
          {
            opacity,
            transform: [
              {
                translateY:
                  position === 'left' || position === 'right' ? 0 : translateY,
              },
              {
                translateX:
                  position === 'left' || position === 'right' ? translateX : 0,
              },
            ],
          },
          style,
        ]}
      >
        {/* 标题栏 */}
        {(title || showCloseButton) && (
          <View style={styles.header}>
            <Text style={styles.title}>{title || ''}</Text>
            {showCloseButton && (
              <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
                <Text style={styles.closeText}>×</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
        {/* 内容区域 */}
        <View style={styles.content}>{children}</View>
      </Animated.View>
    </Modal>
  );
};
