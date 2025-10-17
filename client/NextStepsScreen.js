import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  SafeAreaView,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import axios from "axios";
import ScanPalletScreen from "./ScanPalletScreen";
import {
  containers,
  text,
  buttons,
  inputs,
  progress,
  alerts,
  headers,
  layout,
  spacing,
} from "./styles/sharedStyles";

export default function NextStepsScreen({ onBack }) {
  const [orderId, setOrderId] = useState("");
  const [specializedWorkflow, setSpecializedWorkflow] = useState(true);

  const handleBeginPalletWrapping = () => {
    alert("BOL Creation & Shipping Method workflow when this is clicked");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}></View>

      <View style={styles.content}>
        <Text style={styles.title}>Pallet Wrapping & Validation Complete!</Text>
        <Text style={{ ...styles.orderLabel, textAlign: "center" }}>
          Thank you for doing your part to prevent chargeback fees!
        </Text>

        <View style={styles.orderCard}>
          <Text style={styles.orderLabel}>Order ID:</Text>
          <Text style={styles.orderValue}>ORD-000547</Text>

          <Text style={styles.orderLabel}>Merchant:</Text>
          <Text style={styles.orderValue}>Peak Outdoors</Text>

          <Text style={styles.orderLabel}>Retailer:</Text>
          <Text style={styles.orderValue}>Dick's Sporting Goods</Text>
        </View>

        {specializedWorkflow ? (
          <View style={styles.specializedWorkflowContainer}>
            <Text style={styles.specializedWorkflowText}>
              This order contains firearms and ammunition which requires a
              specialized workflow ⚠️⚠️⚠️
            </Text>
          </View>
        ) : null}

        <View style={styles.progressContainer}>
          <View style={styles.progressStep}>
            <View style={[styles.progressCircle, styles.activeCircle]} />
            <View style={styles.progressTextContainer}>
              <Text style={styles.progressText}>Pack SKUs (100%)</Text>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: "100%" }]} />
              </View>
            </View>
          </View>

          <View style={styles.progressStep}>
            <View style={[styles.progressCircle, styles.activeCircle]} />
            <View style={styles.progressTextContainer}>
              <Text style={styles.progressText}>
                Pallet Wrapping & Validation (100%)
              </Text>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: "100%" }]} />
              </View>
            </View>
          </View>

          <View style={styles.progressStep}>
            <View style={styles.progressCircle} />
            <Text style={styles.progressText}>
              BOL Creation & Shipping Method
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.beginButton}
          onPress={handleBeginPalletWrapping}
        >
          <Text style={styles.beginButtonText}>
            Begin BOL Creation & Shipping
          </Text>
        </TouchableOpacity>
      </View>

      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  header: headers.main,
  specializedWorkflowContainer: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 12,
    marginBottom: 30,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    borderWidth: 1,
    borderColor: "#800000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    alignItems: "center",
  },
  specializedWorkflowText: {
    fontSize: 16,
    color: "#800000",
    fontWeight: "bold",
  },
  versionText: headers.versionText,
  profileIcon: headers.profileIcon,
  profileIconText: headers.profileIconText,
  content: {
    flex: 1,
    paddingHorizontal: spacing.wsm,
  },
  title: {
    ...text.title,
    marginBottom: spacing.hxs,
  },
  inputContainer: inputs.container,
  orderInput: inputs.textWithButtons,
  clearButton: inputs.buttonSecondary,
  clearButtonText: inputs.buttonText,
  cameraButton: inputs.button,
  cameraButtonText: inputs.buttonText,
  orderCard: {
    ...containers.card,
    marginBottom: spacing.hmd,
  },
  orderLabel: {
    ...text.label,
    marginTop: spacing.sm,
  },
  orderValue: text.value,
  progressContainer: {
    marginBottom: spacing.hmd,
  },
  progressStep: progress.step,
  progressCircle: progress.stepCircle,
  activeCircle: {
    backgroundColor: "#333",
    borderColor: "#333",
  },
  progressTextContainer: {
    flex: 1,
  },
  progressText: progress.stepText,
  progressBar: progress.bar,
  progressFill: progress.barFill,
  beginButton: {
    ...buttons.primary,
    marginBottom: spacing.hsm,
  },
  beginButtonText: buttons.primaryText,
});
