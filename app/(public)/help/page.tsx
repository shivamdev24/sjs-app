import Link from "next/link";
import { CircleHelp, Mail, MessageCircle, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function HelpPage() {
  return (
    <main className="space-y-8 p-6 mx-auto max-w-7xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Help & Support</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Find answers or contact the Refinix Solutions support team.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10">
              <CircleHelp className="size-5 text-primary" />
            </div>
            <CardTitle>Frequently Asked Questions</CardTitle>
            <CardDescription>
              Find answers to common questions about managing your website and
              admin dashboard.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline">
              <Link href="/faq" className="flex gap-2 items-center">
                <span> View FAQs</span> <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10">
              <MessageCircle className="size-5 text-primary" />
            </div>
            <CardTitle>WhatsApp Support</CardTitle>
            <CardDescription>
              Contact our support team directly for assistance.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline">
              <a
                href="https://wa.me/919412190210"
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-2 items-center"
              >
                <span>Contact Support</span>{" "}
                <ArrowRight className="ml-2 size-4" />
              </a>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10">
              <Mail className="size-5 text-primary" />
            </div>
            <CardTitle>Email Support</CardTitle>
            <CardDescription>
              Send us your questions or report a technical issue.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline">
              <a
                href="mailto:info@refinix.in"
                className="flex gap-2 items-center"
              >
                <span>Send Email</span> <ArrowRight className="ml-2 size-4" />
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
