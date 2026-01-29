import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
} from 'react-native';
import React from 'react';


interface Props {
  title: string;
  onPress: () => string;
  loading?: boolean;
  disabled?: boolean;
}

export default function PrimaryButton({
  title,
  onPress,
  loading,
  disabled,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={styles.Button}
    >
      {loading ? (
        <ActivityIndicator color={'#FFF'} />
      ) : (
        <Text style={styles.text}> {title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  Button: {
    height: 54,
    backgroundColor: 'blue',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 12,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5,
  },

  text: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
