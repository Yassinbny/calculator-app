import CalculatorButton from "@/components/CalculatorButton";
import ThemeText from "@/components/ThemeText";
import { Colors } from "@/constants/theme";
import { Operator, useCalculator } from "@/hooks/useCalculator";
import { globalStyles } from "@/styles/global-styles";
import React from "react";
import { View } from "react-native";

const CalculatorApp = () => {
  const {
    formula,
    cleanNumber,
    prevNumber,
    deleteLastEntry,
    toggleSign,
    buildNumber,
    doOperation,
    calculateSubresult,
  } = useCalculator();

  return (
    <View style={globalStyles.calculatorContainer}>
      <View style={{ paddingHorizontal: 30, paddingBottom: 20 }}>
        <ThemeText variant="h1">{formula}</ThemeText>
        {formula === prevNumber ? (
          <ThemeText variant="h1"> </ThemeText>
        ) : (
          <ThemeText variant="h1">{prevNumber}</ThemeText>
        )}
      </View>

      <View style={globalStyles.row}>
        <CalculatorButton
          onPress={cleanNumber}
          blackText
          color={Colors.lightGray}
          label="C"
        />
        <CalculatorButton
          onPress={toggleSign}
          blackText
          color={Colors.lightGray}
          label="+/-"
        />
        <CalculatorButton
          onPress={deleteLastEntry}
          blackText
          color={Colors.lightGray}
          label="Del"
        />
        <CalculatorButton
          onPress={() => doOperation(Operator.Divide)}
          color={Colors.orange}
          label="÷"
        />
      </View>
      <View style={globalStyles.row}>
        <CalculatorButton
          onPress={() => {
            buildNumber("7");
          }}
          color={Colors.darkGray}
          label="7"
        />
        <CalculatorButton
          onPress={() => {
            buildNumber("8");
          }}
          color={Colors.darkGray}
          label="8"
        />
        <CalculatorButton
          onPress={() => {
            buildNumber("9");
          }}
          color={Colors.darkGray}
          label="9"
        />
        <CalculatorButton
          onPress={() => {
            doOperation(Operator.Multiply);
          }}
          color={Colors.orange}
          label="×"
        />
      </View>
      <View style={globalStyles.row}>
        <CalculatorButton
          onPress={() => {
            buildNumber("4");
          }}
          color={Colors.darkGray}
          label="4"
        />
        <CalculatorButton
          onPress={() => {
            buildNumber("5");
          }}
          color={Colors.darkGray}
          label="5"
        />
        <CalculatorButton
          onPress={() => {
            buildNumber("6");
          }}
          color={Colors.darkGray}
          label="6"
        />

        <CalculatorButton
          onPress={() => {
            doOperation(Operator.Subtract);
          }}
          color={Colors.orange}
          label="−"
        />
      </View>
      <View style={globalStyles.row}>
        <CalculatorButton
          onPress={() => {
            buildNumber("1");
          }}
          color={Colors.darkGray}
          label="1"
        />
        <CalculatorButton
          onPress={() => {
            buildNumber("2");
          }}
          color={Colors.darkGray}
          label="2"
        />
        <CalculatorButton
          onPress={() => {
            buildNumber("3");
          }}
          color={Colors.darkGray}
          label="3"
        />
        <CalculatorButton
          onPress={() => {
            doOperation(Operator.Add);
          }}
          color={Colors.orange}
          label="+"
        />
      </View>

      <View style={globalStyles.row}>
        <CalculatorButton
          onPress={() => {
            buildNumber("0");
          }}
          color={Colors.darkGray}
          doubleSized
          label="0"
        />
        <CalculatorButton
          onPress={() => {
            buildNumber(".");
          }}
          color={Colors.darkGray}
          label="."
        />

        <CalculatorButton
          onPress={() => {
            calculateSubresult();
          }}
          color={Colors.orange}
          label="="
        />
      </View>
    </View>
  );
};

export default CalculatorApp;
