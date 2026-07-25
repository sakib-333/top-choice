import { ContactFormCard } from "../components/ContactFormCard";
import { ContactInfoCard } from "../components/ContactInfoCard";

const ContactPage = () => {
    return (
        <div className="container mx-auto px-4 py-12">
            {/*──1. Page Header────────────────────────────*/}
            <div className="mb-10 text-center">
                <h1 className="text-4xl font-bold tracking-tight">
                    Contact Us
                </h1>

                <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                    We'd love to hear from you. Whether you have a question,
                    feedback, or need support, simply send us a message and our
                    team will get back to you as soon as possible.
                </p>
            </div>

            {/*──2. Main Grid─────────────────────────────*/}
            <div className="grid gap-8 lg:grid-cols-2">
                {/*──2. Contact Information────────────────────────────*/}
                <ContactInfoCard />

                {/*──3. Form Content────────────────────────────*/}
                <ContactFormCard />
            </div>
        </div>
    );
};

export default ContactPage;