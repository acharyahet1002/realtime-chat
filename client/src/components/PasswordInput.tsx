import { IconButton, InputAdornment } from "@mui/material";
import CustomInput, { CustomInputProps } from "./CustomInput";
import { Lock, Visibility, VisibilityOff } from "@mui/icons-material";
import { useState } from "react";

const PasswordInput = ({ label, placeholder, ...rest }: CustomInputProps) => {
  const [visible, setVisible] = useState(false);
  return (
    <CustomInput
      label={label}
      type={visible ? "text" : "password"}
      placeholder={placeholder}
      startAdornment={
        <InputAdornment position="start">
          <Lock
            sx={{
              fontSize: "14px"
            }}
            className="link-color"
          />
        </InputAdornment>
      }

      endAdornment={
        <InputAdornment position="end">
          <IconButton onClick={() => setVisible(!visible)}>
            {!visible ? (
              <Visibility
                sx={{
                  fontSize: "14px"
                }}
                className="link-color"
              />
            ) : (
              <VisibilityOff
                sx={{
                  fontSize: "14px"
                }}
                className="link-color"
              />
            )}
          </IconButton>
        </InputAdornment>
      }
      {...rest}
    />
  );
};

export default PasswordInput;
