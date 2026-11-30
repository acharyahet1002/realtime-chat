import {
  Box,
  OutlinedInput,
  Typography,
  type OutlinedInputProps
} from "@mui/material";

export type CustomInputProps = OutlinedInputProps & { errorMessage?: string };

const CustomInput = ({ label, ...rest }: CustomInputProps) => {
  return (
    <Box className="flex flex-col gap-1.5">
      {typeof label === "string" ? (
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {label}
        </Typography>
      ) : (
        label
      )}
      <OutlinedInput {...rest} />
      {rest.error && rest.errorMessage && (
        <Typography variant="subtitle2" color="error">
          {rest.errorMessage}
        </Typography>
      )}
    </Box>
  );
};

export default CustomInput;
