import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { CameraView, CameraType, useCameraPermissions } from "expo-camera";
import { Platform } from "react-native";
import PalletWrappingInstructions from "./PalletWrappingInstructions";
import {
  containers,
  text,
  buttons,
  progress,
  camera,
  alerts,
  spacing,
} from "./styles/sharedStyles";

export default function PlackardApprovalScreen({ onBack, palletId }) {
  const [isApproved, setIsApproved] = useState(false);
  const [currentScreen, setCurrentScreen] = useState("approval");
  const [permission, requestPermission] = useCameraPermissions();
  const [scannedCount, setScannedCount] = useState(0);
  const cameraRef = useRef(null);

  const handleApprove = () => {
    setIsApproved(true);
    setCurrentScreen("wrappingInstructions");
    console.log("Plackard approved for pallet:", palletId);
  };

  const handleReject = () => {
    setIsApproved(false);
    alert(
      "This Pallet is incorrectly labeled (this would lead into a different workflow to fix this pallet)"
    );
    // Here you could add logic to handle rejection
    console.log("Plackard rejected for pallet:", palletId);
  };

  const handleScanPlackard = () => {
    if (scannedCount < 4) {
      setScannedCount(scannedCount + 1);
    }
  };

  // Navigate to wrapping instructions screen
  if (currentScreen === "wrappingInstructions") {
    return (
      <PalletWrappingInstructions
        onBack={() => setCurrentScreen("approval")}
        palletId={palletId}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>2. Plackard Approval</Text>

        <View style={styles.palletInfoContainer}>
          <Text style={styles.palletLabel}>Pallet ID:</Text>
          <Text style={styles.palletValue}>{palletId}</Text>
        </View>

        <View style={styles.instructionContainer}>
          <Text style={styles.instructionText}>
            Please scan each of the four green plackards on this pallet to
            validate the palletization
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
                Scanned: {scannedCount}/4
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
                onPress={handleScanPlackard}
                disabled={scannedCount >= 4}
              >
                <Text style={styles.scanButtonText}>
                  {scannedCount >= 4 ? "All Scanned" : "Simulate Scan"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <View></View>

        {isApproved && (
          <View style={styles.approvalStatusContainer}>
            <Text style={styles.approvalStatusText}>✅ Plackard Approved</Text>
          </View>
        )}
      </View>

      <View style={styles.bottomContainer}>
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, styles.rejectButton]}
            onPress={handleReject}
          >
            <Text style={styles.rejectButtonText}>Reject</Text>
          </TouchableOpacity>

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
  plackardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20,
    textAlign: "center",
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  infoLabel: {
    fontSize: 16,
    color: "#666",
    flex: 1,
  },
  infoValue: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
    flex: 1,
    textAlign: "right",
  },
  warningText: {
    color: "#D32F2F",
    fontWeight: "600",
  },
  successText: {
    color: "#388E3C",
    fontWeight: "600",
  },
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
  rejectButton: buttons.danger,
  rejectButtonText: buttons.dangerText,
  approveButton: buttons.success,
  approveButtonText: buttons.successText,
  buttonDisabled: buttons.disabled,
  buttonTextDisabled: buttons.disabledText,
});
