import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { CameraView, CameraType, useCameraPermissions } from "expo-camera";
import NextStepsScreen from "./NextStepsScreen";
import {
  containers,
  text,
  buttons,
  progress,
  camera,
  alerts,
  spacing,
} from "./styles/sharedStyles";

export default function WrappingVerificationScreen({ onBack, palletId }) {
  const [isApproved, setIsApproved] = useState(false);
  const [currentScreen, setCurrentScreen] = useState("verification");
  const [permission, requestPermission] = useCameraPermissions();
  const [scannedCount, setScannedCount] = useState(0);
  const cameraRef = useRef(null);

  const handleApprove = () => {
    setIsApproved(true);
    setCurrentScreen("nextSteps");
    console.log("Wrapping verified for pallet:", palletId);
  };

  const handleReject = () => {
    setIsApproved(false);
    alert(
      "Wrapping verification failed. Please re-wrap the pallet according to the instructions."
    );
    // Here you could add logic to handle rejection
    console.log("Wrapping rejected for pallet:", palletId);
  };

  const handleScanVerification = () => {
    if (scannedCount < 4) {
      setScannedCount(scannedCount + 1);
    }
  };

  // Navigate to next steps screen
  if (currentScreen === "nextSteps") {
    return <NextStepsScreen onBack={() => setCurrentScreen("verification")} />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>3. Wrapping Verification</Text>

        <View style={styles.palletInfoContainer}>
          <Text style={styles.palletLabel}>Pallet ID:</Text>
          <Text style={styles.palletValue}>{palletId}</Text>
        </View>

        <View style={styles.instructionContainer}>
          <Text style={styles.instructionText}>
            Please scan all four sides of the pallet to confirm the proper
            wrapping of this pallet.
          </Text>
        </View>

        <View style={styles.plackardContainer}>
          <View style={styles.plackardCard}>
            {!permission ? (
              <View style={styles.cameraPlaceholder}>
                <Text>Requesting camera permission...</Text>
              </View>
            ) : !permission.granted ? (
              <View style={styles.cameraPlaceholder}>
                <Text>Camera permission denied</Text>
                <TouchableOpacity
                  style={styles.permissionButton}
                  onPress={requestPermission}
                >
                  <Text style={styles.permissionButtonText}>
                    Grant Permission
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.cameraContainer}>
                <CameraView style={styles.camera} ref={cameraRef} />
              </View>
            )}

            {/* Progress Bar */}
            <View style={styles.progressContainer}>
              <Text style={styles.progressTitle}>
                Verified: {scannedCount}/4
              </Text>
              <View style={styles.progressDots}>
                {[1, 2, 3, 4].map((index) => (
                  <View
                    key={index}
                    style={[
                      styles.progressDot,
                      index <= scannedCount
                        ? styles.progressDotActive
                        : styles.progressDotInactive,
                    ]}
                  />
                ))}
              </View>
              <TouchableOpacity
                style={styles.scanButton}
                onPress={handleScanVerification}
                disabled={scannedCount >= 4}
              >
                <Text style={styles.scanButtonText}>
                  {scannedCount >= 4 ? "All Verified" : "Simulate Verification"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {isApproved && (
          <View style={styles.approvalStatusContainer}>
            <Text style={styles.approvalStatusText}>✅ Wrapping Verified</Text>
          </View>
        )}
      </View>

      <View style={styles.bottomContainer}>
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[
              styles.button,
              styles.approveButton,
              scannedCount < 4 && styles.buttonDisabled,
            ]}
            onPress={handleApprove}
            disabled={scannedCount < 4}
          >
            <Text
              style={[
                styles.approveButtonText,
                scannedCount < 4 && styles.buttonTextDisabled,
              ]}
            >
              Approve
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: containers.main,
  content: containers.content,
  title: {
    ...text.title,
    marginBottom: spacing.hxs,
  },
  palletInfoContainer: {
    ...containers.cardSmall,
    padding: spacing.xs,
    marginBottom: spacing.xs,
    alignItems: "center",
  },
  palletLabel: text.labelSmall,
  palletValue: text.valueSmall,
  instructionContainer: alerts.info,
  instructionText: alerts.infoText,
  plackardContainer: {
    flex: 1,
    marginBottom: spacing.hsm,
  },
  plackardCard: containers.card,
  cameraContainer: camera.container,
  camera: {
    flex: 1,
  },
  cameraPlaceholder: camera.placeholder,
  permissionButton: camera.permissionButton,
  permissionButtonText: camera.permissionButtonText,
  progressContainer: progress.container,
  progressTitle: progress.title,
  progressDots: progress.dots,
  progressDot: progress.dot,
  progressDotActive: progress.dotActive,
  progressDotInactive: progress.dotInactive,
  scanButton: {
    ...buttons.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    opacity: 1,
  },
  scanButtonDisabled: {
    opacity: 0.5,
  },
  scanButtonText: buttons.primaryText,
  approvalStatusContainer: alerts.success,
  approvalStatusText: alerts.successText,
  bottomContainer: containers.bottomContainer,
  buttonRow: buttons.row,
  button: {
    ...buttons.primary,
    flex: 1,
  },
  rejectButton: {
    backgroundColor: "#F5F5F5",
    borderWidth: 2,
    borderColor: "#D32F2F",
  },
  rejectButtonText: {
    color: "#D32F2F",
    fontSize: 16,
    fontWeight: "600",
  },
  approveButton: {
    backgroundColor: "#4CAF50",
  },
  approveButtonText: buttons.successText,
  buttonDisabled: {
    opacity: 0.3,
    backgroundColor: "#E0E0E0",
  },
  buttonTextDisabled: {
    opacity: 0.5,
    color: "#999999",
  },
});
