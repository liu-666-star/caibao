import React, { useEffect } from 'react';
import {
  View,
  Modal,
  Text,
  TouchableOpacity,
  Dimensions,
  Animated,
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
  style?: any;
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
  const translateY = React.useRef(new Animated.Value(0)).current;
  const translateX = React.useRef(new Animated.Value(0)).current;
  // 动态样式
  const popupStyle = {
    width:
      width ||
      (position === 'bottom' || position === 'top'
        ? '100%'
        : screenWidth * 0.88),
    height: height,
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
  const handleBackdropPress = () => {};
  if (!show) return null;
  return (
    <Modal
      transparent
      visible={show}
      animationType="none"
      onRequestClose={onClose}
    >
      {/* 背景 */}
      <Animated.View style={[styles.backdrop, { opacity: backdropOpacity }]}>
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
      ></Animated.View>
    </Modal>
  );
};
