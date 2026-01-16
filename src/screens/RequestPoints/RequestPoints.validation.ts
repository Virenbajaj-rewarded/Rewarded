import * as Yup from 'yup';

export const requestPointsValidationSchema = Yup.object().shape({
  points: Yup.number().required('Points are required').min(0.01, 'Points must be greater than 0'),
  comment: Yup.string().optional(),
});
