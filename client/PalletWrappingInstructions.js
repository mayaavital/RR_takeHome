import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import WrappingVerificationScreen from "./WrappingVerificationScreen";
import {
  containers,
  text,
  buttons,
  progress,
  alerts,
  headers,
  layout,
  spacing,
} from "./styles/sharedStyles";

export default function PalletWrappingInstructions({ onBack, palletId }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [isCompleted, setIsCompleted] = useState(false);
  const [currentScreen, setCurrentScreen] = useState("instructions");

  const steps = [
    {
      id: 1,
      title: "Check Visible Carton Labels",
      description:
        "If pallet doesn't meet these standards, please reject the pallet in the previous screen.",
      details: [
        "Check that all items are properly stacked",
        "Ensure the labels on each visable carton are bright green 4”x4” firearm labels",
        "Verify pallet is not damaged",
        "Ensure adequate clearance around the pallet",
      ],
    },
    {
      id: 2,
      title: "Apply Black Shrink Wrap or Dark Stretch Film",
      description: "Clear Wrap is NOT allowed for this pallet.",
      details: [
        "Ensure the the opaque wrap conceals the contents from view to comply with security requirements.",
      ],
    },
    {
      id: 3,
      title: "Add Pallet Top",
      description: "A pallet Top is required to prevent tampering.",
      details: [
        "Inspect that all edges are sealed with stretch film and no openings are visible",
        "Add a pallet top to the pallet, ensuring it is securely attached and not easily removable",
      ],
    },
    {
      id: 4,
      title: "Secure Pallet With Plastic Straps",
      description:
        "secure with plastic strapping, metal banding materials are NOT allowed on this pallet.",
      details: [
        "Use two straps to secure the pallet, one on each side of the pallet",
        "Ensure that only plastic strapping is used, metal bands are prohibited",
        "Check that straps are not cutting into cartons or damaging product packaging",
      ],
    },
  ];

  const handleNextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    // Navigate to verification screen
    console.log("Pallet wrapping completed for:", palletId);
    setCurrentScreen("verification");
  };

  const currentStepData = steps.find((step) => step.id === currentStep);

  // Navigate to verification screen
  if (currentScreen === "verification") {
    return (
      <WrappingVerificationScreen
        onBack={() => setCurrentScreen("instructions")}
        palletId={palletId}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pallet Wrapping</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.content}>
        <View style={styles.palletInfo}>
          <Text style={styles.palletLabel}>Pallet ID:</Text>
          <Text style={styles.palletValue}>{palletId}</Text>
        </View>

        <View style={styles.progressContainer}>
          <Text style={styles.progressTitle}>
            Step {currentStep} of {steps.length}
          </Text>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${(currentStep / steps.length) * 100}%` },
              ]}
            />
          </View>
        </View>

        <ScrollView style={styles.instructionsContainer}>
          <View style={styles.stepCard}>
            <Text style={styles.stepTitle}>{currentStepData.title}</Text>
            <Text style={styles.stepDescription}>
              {currentStepData.description}
            </Text>

            <View style={styles.detailsContainer}>
              <Text style={styles.detailsTitle}>Instructions:</Text>
              {currentStepData.details.map((detail, index) => (
                <View key={index} style={styles.detailItem}>
                  <Text style={styles.bulletPoint}>•</Text>
                  <Text style={styles.detailText}>{detail}</Text>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>

        {isCompleted ? (
          <View style={styles.completionContainer}>
            <Text style={styles.completionTitle}>✅ Wrapping Complete!</Text>
            <Text style={styles.completionText}>
              The pallet has been successfully wrapped and is ready for
              shipment.
            </Text>
            <TouchableOpacity
              style={styles.completeButton}
              onPress={handleComplete}
            >
              <Text style={styles.completeButtonText}>Verify Wrapping</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[
                styles.navButton,
                styles.previousButton,
                currentStep === 1 && styles.buttonDisabled,
              ]}
              onPress={handlePreviousStep}
              disabled={currentStep === 1}
            >
              <Text
                style={[
                  styles.navButtonText,
                  currentStep === 1 && styles.buttonTextDisabled,
                ]}
              >
                Previous
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.navButton, styles.nextButton]}
              onPress={handleNextStep}
            >
              <Text style={styles.navButtonText}>
                {currentStep === steps.length ? "Complete" : "Next"}
              </Text>
            </TouchableOpacity>
          </View>
        )}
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
    ...headers.main,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
  },
  backButton: headers.backButton,
  backButtonText: headers.backButtonText,
  headerTitle: headers.title,
  placeholder: {
    width: 60,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  palletInfo: {
    ...containers.cardSmall,
    marginBottom: spacing.lg,
    alignItems: "center",
  },
  palletLabel: text.label,
  palletValue: {
    ...text.value,
    fontSize: 18,
  },
  progressContainer: {
    marginBottom: spacing.lg,
  },
  progressTitle: {
    ...text.subtitle,
    textAlign: "center",
  },
  progressBar: {
    ...progress.bar,
    height: 8,
  },
  progressFill: {
    ...progress.barFill,
    backgroundColor: "#FFB800",
  },
  instructionsContainer: {
    flex: 1,
    marginBottom: 20,
  },
  stepCard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
    textAlign: "center",
  },
  stepDescription: {
    fontSize: 16,
    color: "#666",
    marginBottom: 20,
    textAlign: "center",
    lineHeight: 22,
  },
  detailsContainer: {
    marginTop: 10,
  },
  detailsTitle: text.subtitle,
  detailItem: {
    ...layout.row,
    marginBottom: spacing.sm,
    alignItems: "flex-start",
  },
  bulletPoint: {
    ...text.body,
    color: "#FFB800",
    marginRight: spacing.sm,
    fontWeight: "bold",
  },
  detailText: {
    ...text.body,
    flex: 1,
  },
  buttonContainer: {
    ...buttons.row,
    marginBottom: spacing.lg,
  },
  navButton: {
    ...buttons.primary,
    flex: 1,
  },
  previousButton: buttons.secondary,
  nextButton: buttons.primary,
  navButtonText: buttons.primaryText,
  buttonDisabled: buttons.disabled,
  buttonTextDisabled: buttons.disabledText,
  completionContainer: {
    backgroundColor: "#E8F5E8",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#4CAF50",
    marginBottom: 20,
  },
  completionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2E7D32",
    marginBottom: 10,
  },
  completionText: {
    fontSize: 16,
    color: "#2E7D32",
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 22,
  },
  completeButton: {
    backgroundColor: "#4CAF50",
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
  },
  completeButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
