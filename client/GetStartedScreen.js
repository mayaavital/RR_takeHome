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
  headers,
  layout,
  spacing,
} from "./styles/sharedStyles";

//This is just a dummy screen to get started with my add on to the workflow
//considering only 2 hours should be spent on coding I'll skip the specific packing workflow and requirements
//that dick's has for firearms and just focus on creating a tool for pallet wrapping validation!
export default function GetStartedScreen({ onBack }) {
  const [orderId, setOrderId] = useState("");
  const [specializedWorkflow, setSpecializedWorkflow] = useState(true);
  const [currentScreen, setCurrentScreen] = useState("getStarted");

  const handleBeginPalletWrapping = () => {
    setCurrentScreen("scanPallet");
  };

  if (currentScreen === "scanPallet") {
    return <ScanPalletScreen onBack={() => setCurrentScreen("getStarted")} />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}></View>

      <View style={styles.content}>
        <Text style={styles.title}>Get Started</Text>

        <View style={styles.inputContainer}>
          <TextInput style={styles.orderInput} value={orderId} />
          <TouchableOpacity style={styles.clearButton}>
            <Text style={styles.clearButtonText}>✕</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.cameraButton}
            onPress={() => alert("not implemented sorry 😅😅")}
          >
            <Text style={styles.cameraButtonText}>📷</Text>
          </TouchableOpacity>
        </View>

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
            <View style={styles.progressCircle} />
            <Text style={styles.progressText}>
              Pallet Wrapping & Validation
            </Text>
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
            Begin Pallete Wrapping & Validation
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
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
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
    paddingHorizontal: spacing.lg,
  },
  title: text.title,
  inputContainer: {
    position: "relative",
    marginBottom: spacing.lg,
  },
  orderInput: inputs.textWithButtons,
  clearButton: inputs.buttonSecondary,
  clearButtonText: inputs.buttonText,
  cameraButton: inputs.button,
  cameraButtonText: inputs.buttonText,
  orderCard: {
    ...containers.card,
    marginBottom: spacing.xxl,
  },
  orderLabel: {
    ...text.label,
    marginTop: spacing.sm,
  },
  orderValue: text.value,
  progressContainer: {
    marginBottom: 30,
  },
  progressStep: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  progressCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#E0E0E0",
    marginRight: 15,
  },
  activeCircle: {
    backgroundColor: "#333",
    borderColor: "#333",
  },
  progressTextContainer: {
    flex: 1,
  },
  progressText: {
    fontSize: 16,
    color: "#333",
    marginBottom: 5,
  },
  progressBar: {
    height: 4,
    backgroundColor: "#E0E0E0",
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#333",
    borderRadius: 2,
  },
  beginButton: {
    ...buttons.primary,
    marginBottom: spacing.lg,
  },
  beginButtonText: buttons.primaryText,
});
