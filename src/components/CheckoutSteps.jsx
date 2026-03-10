import { Box, Check, Circle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CheckoutSteps = ({ step1, step2, step3, step4 }) => {
  const steps = [
    { name: 'Sign In', active: step1, path: '/login' },
    { name: 'Shipping', active: step2, path: '/shipping' },
    { name: 'Payment', active: step3, path: '/payment' },
    { name: 'Place Order', active: step4, path: '/placeorder' },
  ];

  return (
    <nav className="flex items-center justify-center space-x-4 mb-12">
      {steps.map((step, index) => (
        <div key={step.name} className="flex items-center">
          <Link
            to={step.path}
            disabled={!step.active}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
              step.active
                ? 'bg-primary text-primary-foreground shadow-md scale-105'
                : 'text-muted-foreground hover:text-foreground pointer-events-none opacity-50'
            }`}
          >
            {step.active ? (
              <Check className="w-4 h-4" />
            ) : (
              <Circle className="w-4 h-4 fill-current opacity-20" />
            )}
            <span>{step.name}</span>
          </Link>
          {index < steps.length - 1 && (
            <ArrowRight className="w-4 h-4 mx-4 text-muted-foreground/30" />
          )}
        </div>
      ))}
    </nav>
  );
};

export default CheckoutSteps;
