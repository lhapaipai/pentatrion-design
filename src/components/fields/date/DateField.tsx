import type { FieldName } from "@conform-to/react/future";
import { useField } from "@conform-to/react/future";
import type { FieldProps } from "../field/Field";
import { Field } from "../field/Field";
import { Input } from "../text/Input";

type DateInputType = "datetime-local" | "date";

interface Props extends Omit<FieldProps, "children" | "group"> {
  name: FieldName<string | null | undefined>;
  type?: DateInputType;
  min?: string;
  max?: string;
}

const defaultMax: Record<DateInputType, string> = {
  "datetime-local": "9999-12-31T23:59",
  date: "9999-12-31",
};

// the value is a wall-clock time without time zone: converting it to an instant
// is up to the consumer, who knows the time zone of the place
export function DateField({
  name,
  type = "datetime-local",
  id: forcedId,
  min,
  max = defaultMax[type],
  ...rest
}: Props) {
  const field = useField(name);
  const id = forcedId ?? field.id;

  return (
    <Field id={id} errors={field.errors} data-testid={field.name} {...rest}>
      <Input name={field.name} defaultValue={field.defaultValue} type={type} min={min} max={max} />
    </Field>
  );
}
