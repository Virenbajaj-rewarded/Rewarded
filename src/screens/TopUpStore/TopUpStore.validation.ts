import * as Yup from 'yup';

export const topUpStoreValidationSchema = (balance: number | undefined) =>
  Yup.object().shape({
    points: Yup.number()
      .required('Points are required')
      .min(0.01, 'Points must be greater than 0')
      .test('balance-check', 'Not enough balance', function (value) {
        if (!value || !balance) return true;
        return value <= balance;
      }),
  });
