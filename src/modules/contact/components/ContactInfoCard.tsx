import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

export function ContactInfoCard() {
  return (
    <Card className="h-fit">
      <CardContent className="space-y-8 p-8">
        <div>
          <h2 className="text-2xl font-semibold">Get in Touch</h2>

          <p className="mt-2 text-muted-foreground">
            Feel free to contact us through any of the following methods.
            Our support team is available during business hours.
          </p>
        </div>

        <div className="space-y-6">
          <div className="flex gap-4">
            <MapPin className="mt-1 h-5 w-5 text-primary" />

            <div>
              <h3 className="font-medium">Address</h3>

              <p className="text-sm text-muted-foreground">
                Farmgate, Dhaka
                <br />
                Dhaka 1215, Bangladesh
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <Mail className="mt-1 h-5 w-5 text-primary" />

            <div>
              <h3 className="font-medium">Email</h3>

              <p className="text-sm text-muted-foreground">
                sakib.cse.333@gmail.com
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <Phone className="mt-1 h-5 w-5 text-primary" />

            <div>
              <h3 className="font-medium">Phone</h3>

              <p className="text-sm text-muted-foreground">
                +880 1955-207333
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <Clock className="mt-1 h-5 w-5 text-primary" />

            <div>
              <h3 className="font-medium">Office Hours</h3>

              <p className="text-sm text-muted-foreground">
                Monday - Friday
                <br />
                9:00 AM - 6:00 PM
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-lg border bg-muted/30 p-5">
          <h3 className="font-medium">Need immediate assistance?</h3>

          <p className="mt-2 text-sm text-muted-foreground">
            For urgent issues, please call our support line during business
            hours. We strive to respond to all email inquiries within 24
            hours.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
