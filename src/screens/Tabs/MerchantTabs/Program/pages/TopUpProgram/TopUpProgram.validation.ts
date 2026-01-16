import * as Yup from 'yup';

export const topUpProgramValidationSchema = Yup.object().shape({
  amount: Yup.number().required('Points are required').min(0.01, 'Points must be greater than 0'),
});
