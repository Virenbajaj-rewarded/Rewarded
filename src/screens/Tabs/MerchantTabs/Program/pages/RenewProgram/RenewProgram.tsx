import { View, Keyboard, TouchableWithoutFeedback } from 'react-native';
import { Typography, TextField, PrimaryButton } from '@/components';
import IconByVariant from '@/components/atoms/IconByVariant';
import SafeScreen from '@/components/templates/SafeScreen';
import { formatCurrency } from '@/utils';

import { styles } from './RenewProgram.styles';
import { RootScreenProps } from '@/navigation/types';
import { Paths } from '@/navigation/paths';
import { useRenewProgram } from './useRenewProgram';
import { FormikProvider } from 'formik';

export default function RenewProgram({ route, navigation }: RootScreenProps<Paths.RENEW_PROGRAM>) {
  const { formik, topUpProgramLoading, renewProgramLoading, handleGoBack, balance } =
    useRenewProgram({
      navigation,
      route,
    });
  const { values, errors, touched, handleChange, handleBlur } = formik;

  return (
    <FormikProvider value={formik}>
      <SafeScreen>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.container}>
            <Typography
              fontVariant="regular"
              fontSize={16}
              color="#8C8C8C"
              style={styles.description}
            >
              You need to add funds before you can renew this program. Please enter the amount to
              fund your program.
            </Typography>
            <View style={styles.contentContainer}>
              <View style={styles.programBalanceContainer}>
                <IconByVariant path="wallet" width={12} height={12} color="#639CF8" />
                <Typography fontVariant="regular" fontSize={14} color="#639CF8">
                  {formatCurrency(balance?.points || 0)} points
                </Typography>
              </View>

              <TextField
                variant="points"
                value={values.amount}
                onChangeText={handleChange('amount')}
                onBlur={handleBlur('amount')}
                keyboardType="number-pad"
                error={touched.amount && errors.amount ? errors.amount : undefined}
              />
            </View>
            <View style={styles.buttonContainer}>
              <PrimaryButton
                label={renewProgramLoading ? 'Renewing...' : 'Renew Program'}
                onPress={() => formik.handleSubmit()}
                disabled={!formik.isValid || topUpProgramLoading || renewProgramLoading}
              />
              <PrimaryButton
                label="Cancel"
                onPress={handleGoBack}
                style={styles.cancelButton}
                textStyle={styles.cancelButtonText}
              />
            </View>
          </View>
        </TouchableWithoutFeedback>
      </SafeScreen>
    </FormikProvider>
  );
}
