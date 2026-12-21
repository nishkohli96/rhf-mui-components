'use client';

import {
  useContext,
  forwardRef,
  type ReactNode,
  type JSX,
  type ChangeEvent,
  type Ref
} from 'react';
import {
  Controller,
  type FieldError,
  type FieldValues,
  type Path,
  type Control,
  type RegisterOptions
} from 'react-hook-form';
import MUINumberStepper, { type MUINumberStepperProps } from '@nish1896/mui-components/mui/number-stepper';
import { type CustomOnChangeProps } from '@/common';
import { RHFMuiConfigContext } from '@/config/ConfigProvider';
import {
  keepLabelAboveFormField,
  mergeRefs,
  mergeSx,
  resolveRequired
} from '@/utils';

type OnValueChangeProps = {
  newValue: number | null;
  event: ChangeEvent<HTMLInputElement>;
};

export type RHFNumberStepperProps<T extends FieldValues> = {
  /**
   * Name/path of the React Hook Form field this component controls.
   */
  fieldName: Path<T>;
  /**
   * React Hook Form control object returned by `useForm`.
   */
  control: Control<T>;
  /**
   * Validation rules passed to React Hook Form for this field.
   */
  registerOptions?: RegisterOptions<T, Path<T>>;
  /**
   * Overrides the default number stepper change handling.
   * Receives the next numeric value (or `null` when empty) and the original input change event.
   * Call `rhfOnChange` with the value that should be stored; else the form value will not be updated.
   *
   * @param rhfOnChange - React Hook Form field change handler for the numeric value.
   * @param newValue - Next number, or `null` when the field is empty.
   * @param event - Original input change event.
   */
  customOnChange?: ({
    rhfOnChange,
    newValue,
    event
  }: CustomOnChangeProps<OnValueChangeProps, number | null>) => void;
  /**
   * Called after the default number stepper handler stores the next value in React Hook Form.
   *
   * ⚠️ Important:
   * This callback is not called when `customOnChange` is used.
   *
   * @param newValue - Next number, or `null` when the field is empty.
   * @param event - Original input change event.
   */
  onValueChange?: ({ newValue, event }: OnValueChangeProps) => void;
  /**
   * Custom renderer for the React Hook Form field error.
   * Receives the current field error and must return renderable content, such as `error.message` or a custom element.
   *
   * @param error - React Hook Form field error for this field.
   */
  renderError?: (error: FieldError) => ReactNode;
} & Omit<MUINumberStepperProps, 'fieldName' | 'value' | 'onValueChange'>;

const RHFNumberStepperInner = forwardRef(function RHFNumberStepper<T extends FieldValues>({
  fieldName,
  control,
  registerOptions,
  customOnChange,
  onValueChange,
  onBlur: muiOnBlur,
  disabled: muiDisabled,
  showLabelAboveFormField,
  formLabelProps,
  required,
  renderError,
  formHelperTextProps,
  ...otherNumberStepperProps
}: RHFNumberStepperProps<T>, ref: Ref<HTMLInputElement>) {
  const {
    allLabelsAboveFields,
    defaultFormLabelSx,
    defaultFormHelperTextSx
  } = useContext(RHFMuiConfigContext);

  const isLabelAboveFormField = keepLabelAboveFormField(
    showLabelAboveFormField,
    allLabelsAboveFields
  );
  const isFieldRequired = resolveRequired(required, registerOptions?.required);

  const {
    sx: formLabelSx,
    ...otherFormLabelProps
  } = formLabelProps ?? {};
  const {
    sx: formHelperTextSx,
    ...otherFormHelperTextProps
  } = formHelperTextProps ?? {};

  return (
    <Controller
      name={fieldName}
      control={control}
      rules={registerOptions}
      render={({
        field: {
          name: rhfFieldName,
          value: rhfValue,
          onChange: rhfOnChange,
          onBlur: rhfOnBlur,
          ref: rhfRef,
          disabled: rhfDisabled
        },
        fieldState: { error: fieldStateError }
      }) => {
        const isDisabled = muiDisabled || rhfDisabled;

        return (
          <MUINumberStepper
            {...otherNumberStepperProps}
            fieldName={rhfFieldName}
            inputRef={mergeRefs(rhfRef, ref)}
            value={rhfValue}
            onValueChange={({ newValue, event }) => {
              if (customOnChange) {
                customOnChange({ rhfOnChange, newValue, event });
                return;
              }
              rhfOnChange(newValue);
              onValueChange?.({ newValue, event });
            }}
            onBlur={blurEvent => {
              rhfOnBlur();
              muiOnBlur?.(blurEvent);
            }}
            disabled={isDisabled}
            required={isFieldRequired}
            showLabelAboveFormField={isLabelAboveFormField}
            formLabelProps={{
              ...otherFormLabelProps,
              sx: mergeSx(defaultFormLabelSx, formLabelSx)
            }}
            errorMessage={fieldStateError?.message?.toString()}
            renderError={() => fieldStateError
              ? renderError?.(fieldStateError)
              : undefined}
            formHelperTextProps={{
              ...otherFormHelperTextProps,
              sx: mergeSx(defaultFormHelperTextSx, formHelperTextSx)
            }}
          />
        );
      }}
    />
  );
});

/**
 * Controlled number input with always-visible `-` / `+` stepper buttons,
 * wired to a React Hook Form field via `control`.
 *
 * Parsing, sanitizing and clamping come from `RHFNumberInput`'s rules
 * (`onlyIntegers`, `nonNegative`, `maxDecimalPlaces`, `min`, `max`,
 * `stepAmount`). The stored value is a `number`, or `null` when empty.
 *
 * Docs: [RHFNumberStepper](https://rhf-mui-components.nishkohli.in/components/mui/RHFNumberStepper)
 *
 * API: [RHFNumberStepperProps](https://rhf-mui-components.nishkohli.in/components/mui/RHFNumberStepper#api)
 */
const RHFNumberStepper = RHFNumberStepperInner as <T extends FieldValues>(
  props: RHFNumberStepperProps<T> & { ref?: Ref<HTMLInputElement> }
) => JSX.Element;

export default RHFNumberStepper;
