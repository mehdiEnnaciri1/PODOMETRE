import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image } from "react-native";

import { icons } from "../constants";

const inputContainerStyle = {
  minHeight: 56,
  paddingHorizontal: 16,
  borderRadius: 12,
  backgroundColor: "#1E1E2D",
  borderWidth: 1,
  borderColor: "#232533",
  flexDirection: "row",
  alignItems: "center",
  width: "100%",
};

const FormField = ({
  title,
  value,
  placeholder,
  handleChangeText,
  otherStyles,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View className={otherStyles} style={{ marginBottom: 4 }}>
      <Text style={{ color: "#CDCDE0", fontSize: 14, fontWeight: "500", marginBottom: 8 }}>
        {title}
      </Text>

      <View style={inputContainerStyle}>
        <TextInput
          className="flex-1"
          value={value}
          placeholder={placeholder}
          placeholderTextColor="#7B7B8B"
          onChangeText={(text) => handleChangeText(typeof text === "string" ? text : (text?.target?.value ?? ""))}
          secureTextEntry={(title === "Password" || title === "Mot de passe") && !showPassword}
          style={{ color: "#fff", fontSize: 16, flex: 1, outlineStyle: "none", paddingVertical: 14 }}
          {...props}
        />

        {(title === "Password" || title === "Mot de passe") && (
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={{ padding: 4 }}>
            <Image
              source={!showPassword ? icons.eye : icons.eyeHide}
              style={{ width: 24, height: 24, tintColor: "#CDCDE0" }}
              resizeMode="contain"
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default FormField;
