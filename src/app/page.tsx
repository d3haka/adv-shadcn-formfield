"use client";

import { createProject } from "@/actions/project";
import {
  FormCheckbox,
  FormInput,
  FormSelect,
  FormTextarea,
} from "@/components/form";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { SelectItem } from "@/components/ui/select";
import { PROJECT_STATUSES, projectSchema } from "@/schemas/project";
import { zodResolver } from "@hookform/resolvers/zod";
import { XIcon } from "lucide-react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

export default function Home() {
  const form = useForm({
    // const form = useForm<z.infer<typeof projectSchema>>({
    defaultValues: {
      name: "",
      //use as const so resolver dont default it to string and show error
      status: "draft" as const,
      description: "",
      notifications: {
        email: false,
        sms: false,
        push: false,
      },
      users: [{ email: "" }],
    },
    resolver: zodResolver(projectSchema),
  });

  const {
    fields: users,
    append: addUser,
    remove: removeUser,
  } = useFieldArray({
    control: form.control,
    name: "users",
  });

  async function onSubmit(data: z.infer<typeof projectSchema>) {
    const res = await createProject(data);
    if (res.success) {
      form.reset();
      toast.success("Project created successfully", {
        description: (
          <span className="text-foreground">
            {JSON.stringify(data, null, 2)}
          </span>
        ),
        className: "whitespace-pre-wrap font-mono text-black",
      });
    } else {
      toast.error("Failed to create the project");
    }
    //
  }

  return (
    <div className="container px-4 mx-auto my-6">
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FieldGroup>
          <FormInput name="name" label="Name" control={form.control} />

          <FormSelect control={form.control} name="status" label="Status">
            {PROJECT_STATUSES.map((status) => (
              <SelectItem key={status} value={status}>
                {status}
              </SelectItem>
            ))}
          </FormSelect>

          <FormTextarea
            name="description"
            control={form.control}
            label="Description"
            description="Be as specific as possible"
          />

          {/* field set for grouping up things into a field */}
          <FieldSet>
            <FieldContent>
              <FieldLegend>Notifications</FieldLegend>
              <FieldDescription>
                Select how you would like to recieve notifications.
              </FieldDescription>
            </FieldContent>

            <FieldGroup data-slot="checkbox-group">
              <FormCheckbox
                control={form.control}
                name="notifications.email"
                label="Email"
              />

              <FormCheckbox
                control={form.control}
                name="notifications.sms"
                label="Text"
              />

              <FormCheckbox
                control={form.control}
                name="notifications.push"
                label="In App"
              />
            </FieldGroup>
          </FieldSet>

          <FieldSeparator />

          <FieldSet>
            <div className="flex justify-between gap-2 items-center">
              <FieldContent>
                <FieldLegend variant="label" className="mb-0">
                  User Email Addresses
                </FieldLegend>
                <FieldDescription>
                  Add up to 5 people to this project (including yourself)
                </FieldDescription>
                {form.formState.errors.users?.root && (
                  <FieldError errors={[form.formState.errors.users?.root]} />
                )}
              </FieldContent>

              <Button
                variant="outline"
                type="button"
                size="sm"
                onClick={() => addUser({ email: "" })}
              >
                Add User
              </Button>
            </div>

            <FieldGroup>
              {users.map((user, index) => (
                <Controller
                  key={user.id}
                  name={`users.${index}.email`}
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <InputGroup>
                        <InputGroupInput
                          {...field}
                          type="email"
                          aria-label={`User ${index + 1} email`}
                          id={field.name}
                          aria-invalid={fieldState.invalid}
                        />
                        <InputGroupAddon align="inline-end">
                          <InputGroupButton
                            type="button"
                            variant="ghost"
                            size="icon-xs"
                            onClick={() => removeUser(index)}
                            aria-label={`Remove user ${index + 1}`}
                          >
                            <XIcon />
                          </InputGroupButton>
                        </InputGroupAddon>
                      </InputGroup>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              ))}
            </FieldGroup>
          </FieldSet>

          <Button>Create</Button>
        </FieldGroup>
      </form>
    </div>
  );
}
