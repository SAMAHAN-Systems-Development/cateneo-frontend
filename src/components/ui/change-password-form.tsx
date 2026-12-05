"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import {
  changePasswordFormSchema,
  type ChangePasswordFormData,
  type ChangePasswordSubmitData,
} from "@/schemas/change-password-form-schema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RoundedButton } from "@/components/ui/rounded-button";

type ChangePasswordFormProps = {
  onSubmit?: (values: ChangePasswordSubmitData) => void | Promise<void>;
  onCancel?: () => void;
};

const inputClass =
  "h-9 rounded-lg border-2 border-cateneo-darkbrown bg-cateneo-white font-gaegu text-sm text-cateneo-black placeholder:text-cateneo-black/50 focus-visible:border-cateneo-darkbrown focus-visible:ring-0";

export default function ChangePasswordForm({
  onSubmit,
  onCancel,
}: ChangePasswordFormProps) {
  const form = useForm<ChangePasswordFormData>({
    resolver: zodResolver(changePasswordFormSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
  });

  const handleSubmit = async (values: ChangePasswordFormData) => {
    await onSubmit?.({
      currentPassword: values.currentPassword,
      confirmNewPassword: values.confirmNewPassword,
    });
    form.reset();
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
      return;
    }

    form.reset();
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="w-full space-y-4"
      >
        <FormField
          control={form.control}
          name="currentPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-playpen text-sm font-semibold text-cateneo-darkbrown">
                Current Password
              </FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="Enter your current password"
                  className={inputClass}
                  {...field}
                />
              </FormControl>
              <FormMessage className="font-gaegu text-sm" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="newPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-playpen text-sm font-semibold text-cateneo-darkbrown">
                New Password
              </FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="Enter a new password"
                  className={inputClass}
                  {...field}
                />
              </FormControl>
              <FormMessage className="font-gaegu text-sm" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="confirmNewPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-playpen text-sm font-semibold text-cateneo-darkbrown">
                Confirm New Password
              </FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="Re-enter your new password"
                  className={inputClass}
                  {...field}
                />
              </FormControl>
              <FormMessage className="font-gaegu text-sm" />
            </FormItem>
          )}
        />

        <div className="flex items-center gap-3 pt-2">
          <RoundedButton
            type="submit"
            variant="accent"
            className="px-6 py-1.5 font-gaegu text-lg hover:scale-100"
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting ? "Saving..." : "Confirm"}
          </RoundedButton>
          <RoundedButton
            type="button"
            variant="default"
            className="px-6 py-1.5 font-gaegu text-lg hover:scale-100"
            onClick={handleCancel}
          >
            Cancel
          </RoundedButton>
        </div>
      </form>
    </Form>
  );
}
