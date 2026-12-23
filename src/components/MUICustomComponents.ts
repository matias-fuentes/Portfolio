import { indigo } from '@mui/material/colors';
import { styled, Button, ButtonProps } from '@mui/material';

const PrimaryButton = styled(Button)<ButtonProps>(({ theme }) => ({
  borderRadius: 32,
  padding: '0.75rem 1.5rem',
  backgroundColor: indigo[900],
  color: theme.palette.getContrastText(indigo[900]),
  '&:hover': {
    backgroundColor: indigo[800],
  },
}));

const SecondaryButton = styled(Button)<ButtonProps>(() => ({
  padding: '0.75rem 1.75rem',
}));

export { PrimaryButton, SecondaryButton };
