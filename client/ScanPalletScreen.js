import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  SafeAreaView,
  Image,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { Camera } from "expo-camera";
import PlackardApprovalScreen from "./plackard-approval";
import {
  containers,
  text,
  buttons,
  inputs,
  layout,
  spacing,
} from "./styles/sharedStyles";

export default function ScanPalletScreen({ onBack }) {
  const [palletId, setPalletId] = useState("bh2r3k-23khjbd-23g4g2");
  const [hasScanned, setHasScanned] = useState(false);
  const [currentScreen, setCurrentScreen] = useState("scanPallet");

  const clearPalletId = () => {
    setPalletId("");
  };

  const handleNext = () => {
    // Navigate to plackard approval screen
    console.log("Next button pressed with pallet ID:", palletId);
    setCurrentScreen("plackardApproval");
  };

  const handleScanPallet = () => {};

  const onScan = ({ type, data }) => {
    console.log(
      `Bar code with type ${type} and data ${data} has been scanned!`
    );
  };

  const cameraCapture = ({ onScan }) => {
    const camera = useRef(null);

    return (
      <Camera
        style={styles.camera}
        type={Camera.Constants.Type.back}
        ref={camera}
        onBarCodeScanned={onScan}
      >
        <View style={styles.cameraContainer}>
          <Text>Scan Pallet QR Code</Text>
        </View>
      </Camera>
    );
  };

  // Navigate to plackard approval screen
  if (currentScreen === "plackardApproval") {
    return (
      <PlackardApprovalScreen
        onBack={() => setCurrentScreen("scanPallet")}
        palletId={palletId}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>1. Scan Pallet QR Code</Text>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.palletInput}
            value={palletId}
            onChangeText={setPalletId}
            placeholder="Enter pallet ID"
            placeholderTextColor="#999"
          />
          <TouchableOpacity
            style={styles.cameraButton}
            onPress={handleScanPallet}
          >
            <Text style={styles.cameraIcon}>📷</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.description}>
          Scan the completed pallet QR code to start the packing validation and
          pallet wrapping process
        </Text>

        <View style={styles.illustrationContainer}>
          <Image
            source={require("./scan-pallet.png")}
            style={styles.palletImage}
          />
        </View>
      </View>

      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={styles.nextButton}
          onPress={handleNext}
          disabled={hasScanned}
        >
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      </View>

      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: containers.main,
  header: {
    ...layout.rowBetween,
    paddingHorizontal: spacing.wsm,
    paddingTop: spacing.hxs,
    paddingBottom: spacing.hsm,
  },
  iconText: {
    fontSize: 18,
  },
  content: containers.content,
  title: text.title,
  inputContainer: {
    ...layout.row,
    marginBottom: spacing.hsm,
  },
  palletInput: {
    ...inputs.textWithButtons,
    marginRight: spacing.sm,
  },
  cameraButton: inputs.cameraButton,
  cameraIcon: inputs.cameraButtonText,
  separator: layout.separator,
  separatorLine: layout.separatorLine,
  separatorText: layout.separatorText,
  createButton: {
    ...buttons.secondary,
    backgroundColor: "#333",
    marginBottom: spacing.hxl,
  },
  createButtonText: {
    ...buttons.secondaryText,
    color: "#FFFFFF",
  },
  illustrationContainer: {
    ...layout.flex1,
    ...layout.center,
    position: "relative",
  },
  camera: {
    ...layout.flex1,
    ...layout.center,
  },
  cameraContainer: {
    ...layout.flex1,
    ...layout.center,
  },
  bottomContainer: containers.bottomContainer,
  nextButton: buttons.primary,
  nextButtonText: buttons.primaryText,
  palletImage: {
    width: "90%",
    height: "90%",
    resizeMode: "contain",
  },
  description: {
    ...text.bodySecondary,
    textAlign: "center",
    marginBottom: spacing.hsm,
    paddingHorizontal: spacing.wsm,
  },
});
