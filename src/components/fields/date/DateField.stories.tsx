import { action } from "storybook/actions";
import { z } from "zod/v4-mini";

import {
  useForm,
  FormProvider,
  isDirty,
  useFormData,
  getFieldValue,
} from "@conform-to/react/future";
import { coerceFormValue } from "@conform-to/zod/v4/future";
import { DateField } from "./DateField";
import { dateTimeLocalSchema, formatDateTimeLocal } from "./dateTimeLocal";
import { Button } from "../../button";
import type { Meta } from "@storybook/react-vite";

const meta = {
  title: "Components/fields/Date",
  component: DateField,
} satisfies Meta<typeof DateField>;
export default meta;

const onChangeAction = action("onChange");

const formSchema = coerceFormValue(
  z.object({
    startDate: dateTimeLocalSchema,
  }),
);

const defaultValue = {
  startDate: formatDateTimeLocal(new Date("2002-02-28T13:00:00Z"), "Europe/Paris"),
};

const Playbook = () => {
  const { form, fields } = useForm(formSchema, {
    defaultValue,
    onSubmit(event, ctx) {
      event.preventDefault();
      onChangeAction(ctx.value);
    },
  });

  const dirty = useFormData(form.id, (formData) => isDirty(formData, { defaultValue }) ?? false);
  const value = useFormData(form.id, (formData) =>
    getFieldValue(formData, fields.startDate.name, { type: "string" }),
  );
  return (
    <>
      <FormProvider context={form.context}>
        <form {...form.props} method="post">
          <DateField label="Start date" name={fields.startDate.name} />

          <Button>Valider</Button>
        </form>
      </FormProvider>
      <div className="shadow-sm w-64 rounded-xl mt-4 p-2">
        <dl className="p8n-setting">
          <dt>dirty</dt>
          <dd>{dirty ? "true" : "false"}</dd>
        </dl>
        <dl className="p8n-setting">
          <dt>value</dt>
          <dd>{value}</dd>
        </dl>
      </div>
    </>
  );
};

export { Playbook as DateField };
