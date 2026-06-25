import { features } from '../data/store';
import { DynamicIcon } from '../components/DynamicIcon';
import { SectionHeading } from '../components/SectionHeading';
import { Stagger, StaggerItem } from '../components/Reveal';

export function WhyChoose() {
  return (
    <section id="about" className="py-20 bg-slate-50 dark:bg-slate-900/40">
      <div className="container-x">
        <SectionHeading
          eyebrow="The NovaMart promise"
          title="Why Choose NovaMart"
          subtitle="We obsess over every detail of your shopping experience — from discovery to delivery."
        />

        <Stagger className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f) => (
            <StaggerItem key={f.title}>
              <div className="group card p-6 h-full hover:shadow-glow hover:-translate-y-1 transition-all duration-300">
                <div className="grid place-items-center h-12 w-12 rounded-2xl bg-royal-gradient text-white shadow-soft group-hover:scale-110 transition-transform">
                  <DynamicIcon name={f.icon} className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">{f.title}</h3>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
