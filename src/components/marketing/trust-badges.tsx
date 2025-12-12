import { ShieldCheck, GraduationCap, Lock } from 'lucide-react';

const features = [
  {
    icon: <ShieldCheck className="w-12 h-12 text-blue-600" />,
    title: 'Enhanced DBS Checked',
    desc: 'Safety First',
  },
  {
    icon: <GraduationCap className="w-12 h-12 text-blue-600" />,
    title: 'Top Uni Experts',
    desc: 'Oxbridge & Russell Group',
  },
  {
    icon: <Lock className="w-12 h-12 text-blue-600" />,
    title: 'No Hidden Fees',
    desc: 'Pay As You Go',
  },
];

export function TrustBadges() {
  return (
    <section className="py-12 bg-gray-50 sm:py-16 lg:py-20">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 text-center sm:grid-cols-2 md:grid-cols-3 lg:gap-y-16">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center">
              {feature.icon}
              <h3 className="mt-4 text-lg font-semibold text-gray-900">{feature.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
