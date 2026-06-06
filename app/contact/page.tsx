import { Sidebar, ContactForm } from '@/app/ui';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Contact",
    robots: {
        index: false,
        follow: true
    }
}

const ContactPage = () => {
    return (
        <div className="lg:flex lg:justify-between lg:gap-4">
            <Sidebar />
            <main className="pt-24 lg:w-[52%] lg:py-24">
                <ContactForm />
            </main>
        </div>
    );
}

export default ContactPage;
