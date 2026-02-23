import { ActivityIndicator, Text, TouchableOpacity } from "react-native";

const CustomButton = ({
  title,
  handlePress,
  containerStyles,
  textStyles,
  isLoading,
  variant = "white",
}) => {
  const isOutline = variant === "outline";
  const isWhite = variant === "white" || !variant || isOutline;
  const bg = isWhite ? "#ffffff" : "#FF9C01";
  const textColor = "#161622";

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.7}
      className={`rounded-xl min-h-[56px] flex flex-row justify-center items-center ${containerStyles || ""} ${
        isLoading ? "opacity-50" : ""
      }`}
      style={{
        backgroundColor: bg,
        borderRadius: 12,
        minHeight: 56,
        borderWidth: isOutline ? 2 : 0,
        borderColor: isOutline ? "#ffffff" : "transparent",
      }}
      disabled={isLoading}
    >
      <Text
        className={`font-psemibold text-lg ${textStyles || ""}`}
        style={{ color: textColor, fontWeight: "600", fontSize: 16 }}
      >
        {title}
      </Text>

      {isLoading && (
        <ActivityIndicator
          animating={isLoading}
          color={textColor}
          size="small"
          style={{ marginLeft: 8 }}
        />
      )}
    </TouchableOpacity>
  );
};

export default CustomButton;
