import PageTransition from '../components/PageTransition.jsx';
import HeroSection from '../components/HeroSection.jsx';
import LoginForm from '../components/LoginForm.jsx';

export default function LandingLogin() {
  return (
    <PageTransition>
      <main className="min-h-screen bg-edison-cloud p-4 dark:bg-[#090b10] sm:p-6 lg:p-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
          <HeroSection />
          <section className="flex min-h-[620px] items-center justify-center rounded-[2rem] bg-white/70 p-5 dark:bg-white/5 sm:p-8">
            <LoginForm />
          </section>
        </div>
      </main>
    </PageTransition>
  );
}
