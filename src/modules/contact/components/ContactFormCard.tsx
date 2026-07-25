import { Controller, useForm } from "react-hook-form";
import { Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

type ContactFormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export function ContactFormCard() {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = (values: ContactFormValues) => {
    console.log(values);
  };

  return (
    <Card className="border border-border/60 shadow-sm">
      <CardContent className="p-6 sm:p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/*──1. Form Content────────────────────────────*/}
          <div className="space-y-2.5">
            <Label htmlFor="name" className="text-sm font-medium">
              Name <span className="text-destructive">*</span>
            </Label>

            <Input
              id="name"
              className="h-11 bg-background/60 px-3"
              placeholder="Enter your name"
              {...register("name", {
                required: "Name is required",
              })}
            />

            {errors.name && (
              <p className="text-xs font-medium text-destructive">
                {errors.name.message}
              </p>
            )}
          </div>

          <div className="space-y-2.5">
            <Label htmlFor="email" className="text-sm font-medium">
              Email <span className="text-destructive">*</span>
            </Label>

            <Input
              id="email"
              type="email"
              className="h-11 bg-background/60 px-3"
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
              })}
            />

            {errors.email && (
              <p className="text-xs font-medium text-destructive">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="space-y-2.5">
            <Label className="text-sm font-medium">
              Subject <span className="text-destructive">*</span>
            </Label>

            <Controller
              control={control}
              name="subject"
              rules={{
                required: "Subject is required",
              }}
              render={({ field }) => (
                <Select
                  value={field.value}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger className="h-11 w-full px-3">
                    <SelectValue placeholder="Select a subject" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="general">
                      General Inquiry
                    </SelectItem>

                    <SelectItem value="sales">Sales</SelectItem>

                    <SelectItem value="support">
                      Technical Support
                    </SelectItem>

                    <SelectItem value="feedback">Feedback</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />

            {errors.subject && (
              <p className="text-xs font-medium text-destructive">
                {errors.subject.message}
              </p>
            )}
          </div>

          <div className="space-y-2.5">
            <Label htmlFor="message" className="text-sm font-medium">
              Message <span className="text-destructive">*</span>
            </Label>

            <Textarea
              id="message"
              rows={6}
              className="min-h-36 resize-none bg-background/60 px-3"
              placeholder="Write your message..."
              {...register("message", {
                required: "Message is required",
              })}
            />

            {errors.message && (
              <p className="text-xs font-medium text-destructive">
                {errors.message.message}
              </p>
            )}
          </div>

          <Button type="submit" className="h-11 w-full shadow-sm">
            <Send className="mr-2 h-4 w-4" />
            Send Message
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
