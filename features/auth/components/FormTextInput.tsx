import { forwardRef } from "react";
import {
  StyleProp,
  TextInput,
  TextInputProps,
  TextStyle,
} from "react-native";
import { FormTextInputStyles } from "./FormTextInput.styles";

type FormTextInputProps = TextInputProps & {
  style?: StyleProp<TextStyle>;
};

const FormTextInput = forwardRef<TextInput, FormTextInputProps>(
  ({ style, ...props }, ref) => {
    return <TextInput ref={ref} style={[FormTextInputStyles.input, style]} {...props} />;
  }
);

export default FormTextInput;