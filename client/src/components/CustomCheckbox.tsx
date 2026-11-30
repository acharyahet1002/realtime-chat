import {
  Checkbox,
  FormControlLabelProps,
  FormControlLabel,
  Typography,
  CheckboxProps
} from "@mui/material";

type Props = Pick<FormControlLabelProps, "label"> & CheckboxProps;

const CustomCheckbox = ({ label, ...rest }: Props) => {
  return (
    <FormControlLabel
      label={
        <Typography variant="caption" sx={{ color: "#64748B" }}>
          {label}
        </Typography>
      }
      control={<Checkbox checked={true} onChange={() => {}} {...rest} />}
    />
  );
};

export default CustomCheckbox;
