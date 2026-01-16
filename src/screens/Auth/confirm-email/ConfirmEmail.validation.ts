import * as Yup from 'yup';

export const confirmCodeValidationSchema = Yup.object().shape({
  code: Yup.string()
    .matches(/^\d+$/, 'Code must contain only numbers')
    .required('Code is required'),
});
