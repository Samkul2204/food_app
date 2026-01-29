import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, fontSize, shadowStyles } from '../styles/colors';

const BarcodeScanner = ({ navigation, route }) => {
  const [facing] = useState('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleBarCodeScanned = ({ type, data }) => {
    if (scanned) return;

    setScanned(true);
    console.log(`Barcode scanned: ${data}`);

    Alert.alert(
      'Barcode Scanned',
      `Barcode: ${data}`,
      [
        {
          text: 'Scan Again',
          onPress: () => setScanned(false),
        },
        {
          text: 'Analyze',
          onPress: () => {
            navigation.navigate('Results', { barcode: data });
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing={facing}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ['ean13', 'ean8', 'upc_a', 'upc_e', 'code128'],
        }}
      >
        <View style={styles.overlay}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="close-circle" size={36} color={colors.surface} />
          </TouchableOpacity>

          <View style={styles.scanArea}>
            <View style={styles.scanCorner} />
            <View style={[styles.scanCorner, styles.scanCornerTopRight]} />
            <View style={[styles.scanCorner, styles.scanCornerBottomLeft]} />
            <View style={[styles.scanCorner, styles.scanCornerBottomRight]} />

            <View style={styles.scanLine} />
          </View>

          <Text style={styles.instruction}>
            Position barcode within the frame
          </Text>

          <TouchableOpacity
            style={styles.flashButton}
            onPress={() => {}}
          >
            <Ionicons name="flashlight" size={28} color={colors.surface} />
          </TouchableOpacity>
        </View>
      </CameraView>

      {scanned && (
        <TouchableOpacity
          style={styles.scanAgainButton}
          onPress={() => setScanned(false)}
        >
          <Ionicons name="refresh" size={20} color={colors.textPrimary} />
          <Text style={styles.scanAgainText}>Scan Again</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    justifyContent: 'space-between',
    padding: spacing.lg,
  },
  backButton: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: borderRadius.round,
    padding: spacing.sm,
  },
  scanArea: {
    width: 280,
    height: 200,
    alignSelf: 'center',
    marginTop: spacing.xl,
    position: 'relative',
  },
  scanCorner: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderColor: colors.primary,
    borderTopLeftRadius: 8,
  },
  scanCornerTopRight: {
    left: undefined,
    right: 0,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 8,
    borderLeftWidth: 0,
    borderRightWidth: 4,
  },
  scanCornerBottomLeft: {
    top: undefined,
    bottom: 0,
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 8,
    borderTopWidth: 0,
    borderBottomWidth: 4,
  },
  scanCornerBottomRight: {
    top: undefined,
    bottom: 0,
    left: undefined,
    right: 0,
    borderTopLeftRadius: 0,
    borderBottomRightRadius: 8,
    borderTopWidth: 0,
    borderBottomWidth: 4,
    borderLeftWidth: 0,
    borderRightWidth: 4,
  },
  scanLine: {
    position: 'absolute',
    top: '50%',
    left: 10,
    right: 10,
    height: 2,
    backgroundColor: colors.primary,
    opacity: 0.7,
  },
  instruction: {
    textAlign: 'center',
    color: colors.surface,
    fontSize: fontSize.md,
    fontWeight: '600',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: spacing.md,
    borderRadius: borderRadius.md,
  },
  flashButton: {
    alignSelf: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: borderRadius.round,
    padding: spacing.md,
  },
  message: {
    textAlign: 'center',
    paddingBottom: spacing.md,
    color: colors.textPrimary,
    fontSize: fontSize.md,
  },
  button: {
    backgroundColor: colors.primary,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    margin: spacing.lg,
  },
  buttonText: {
    color: colors.surface,
    textAlign: 'center',
    fontSize: fontSize.md,
    fontWeight: 'bold',
  },
  scanAgainButton: {
    position: 'absolute',
    bottom: spacing.xl,
    left: spacing.lg,
    right: spacing.lg,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.md,
    ...shadowStyles.large,
  },
  scanAgainText: {
    fontSize: fontSize.md,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginLeft: spacing.sm,
  },
});

export default BarcodeScanner;
