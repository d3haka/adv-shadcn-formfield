// import {
//   Controller,
//   ControllerProps,
//   FieldPath,
//   FieldValues,
// } from "react-hook-form";
// import {
//   Field,
//   FieldLabel,
//   FieldError,
//   FieldContent,
//   FieldDescription,
// } from "./ui/field";
// import { Input } from "./ui/input";
// import { ReactNode } from "react";
// import { Textarea } from "./ui/textarea";
// import { Select, SelectContent, SelectTrigger, SelectValue } from "./ui/select";
// import { Checkbox } from "./ui/checkbox";

// type FormControlProps<
//   TFieldValues extends FieldValues = FieldValues,
//   TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
//   TTransformedValues = TFieldValues
// > = {
//   name: TName;
//   label: ReactNode;
//   description?: ReactNode;
//   control: ControllerProps<TFieldValues, TName, TTransformedValues>["control"];
// };

// type FormBasePros<
//   TFieldValues extends FieldValues = FieldValues,
//   TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
//   TTransformedValues = TFieldValues
// > = FormControlProps<TFieldValues, TName, TTransformedValues> & {
//   horizontal?: boolean;
//   controlFirst?: boolean;
//   children: (
//     field: Parameters<
//       ControllerProps<TFieldValues, TName, TTransformedValues>["render"]
//     >[0]["field"] & {
//       "aria-invalid": boolean;
//       id: string;
//     }
//   ) => ReactNode;
// };

// type FormControlFunc<
//   ExtraProps extends Record<string, unknown> = Record<never, never>
// > = <
//   TFieldValues extends FieldValues = FieldValues,
//   TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
//   TTransformedValues = TFieldValues
// >(
//   props: FormControlProps<TFieldValues, TName, TTransformedValues> & ExtraProps
// ) => ReactNode;

// function FormBase<
//   TFieldValues extends FieldValues = FieldValues,
//   TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
//   TTransformedValues = TFieldValues
// >({
//   children,
//   control,
//   label,
//   name,
//   description,
//   horizontal,
//   controlFirst,
// }: FormBasePros<TFieldValues, TName, TTransformedValues>) {
//   return (
//     <Controller
//       name={name}
//       control={control}
//       render={({ field, fieldState }) => {
//         const labelElem = (
//           <>
//             <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
//             {description && <FieldDescription>{description}</FieldDescription>}
//           </>
//         );

//         const control = children({
//           ...field,
//           id: field.name,
//           "aria-invalid": fieldState.invalid,
//         });

//         const errElem = fieldState.invalid && (
//           <FieldError errors={[fieldState.error]} />
//         );

//         return (
//           <Field
//             data-invalid={fieldState.invalid}
//             orientation={horizontal ? "horizontal" : undefined}
//           >
//             {controlFirst ? (
//               <>
//                 {control}
//                 <FieldContent>
//                   {labelElem}
//                   {errElem}
//                 </FieldContent>
//               </>
//             ) : (
//               <>
//                 <FieldContent>{labelElem}</FieldContent>
//                 {control}
//                 {errElem}
//               </>
//             )}
//           </Field>
//         );
//       }}
//     />
//   );
// }

// export const FormInput: FormControlFunc = (props) => {
//   return <FormBase {...props}>{(field) => <Input {...field} />}</FormBase>;
// };

// export const FormTextarea: FormControlFunc = (props) => {
//   return <FormBase {...props}>{(field) => <Textarea {...field} />}</FormBase>;
// };

// export const FormSelect: FormControlFunc<{ children: ReactNode }> = ({
//   children,
//   ...props
// }) => {
//   return (
//     <FormBase {...props}>
//       {({ onChange, onBlur, ...field }) => (
//         <Select {...field} onValueChange={onChange}>
//           <SelectTrigger
//             aria-invalid={field["aria-invalid"]}
//             id={field.id}
//             onBlur={onBlur}
//           >
//             <SelectValue />
//           </SelectTrigger>
//           <SelectContent>{children}</SelectContent>
//         </Select>
//       )}
//     </FormBase>
//   );
// };

// export const FormCheckbox: FormControlFunc = (props) => {
//   return (
//     <FormBase {...props} horizontal controlFirst>
//       {({ onChange, value, ...field }) => (
//         <Checkbox {...field} checked={value} onCheckedChange={onChange} />
//       )}
//     </FormBase>
//   );
// };
