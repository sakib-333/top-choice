import { AboutCTA } from '../components/AboutCTA';
import { AboutHero } from '../components/AboutHero';
import { AboutValues } from '../components/AboutValues';

const AboutPage = () => {
    return (
        <div className="bg-background">
            <div className="mx-auto flex max-w-7xl flex-col gap-10 py-8 sm:gap-12 sm:py-10 lg:py-12">
                {/*──1. About Hero────────────────────────────*/}
                <AboutHero />

                {/*──2. About Story──────────────────────────*/}
                <AboutValues />

                {/*──3. About CTA─────────────────────────────*/}
                <AboutCTA />
            </div>
        </div>
    );
};

export default AboutPage;