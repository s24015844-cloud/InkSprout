// import React from 'react';
// import { Link } from 'react-router-dom';
// import {AssignmentTurnedInOutlined, CheckCircle, LocalShippingOutlined, PaymentOutlined} from "@mui/icons-material";
//
// export default function CheckoutStep({ shipping, confirmOrder, payment }) {
//     const steps = [
//         {
//             name: 'Shipping',
//             link: '/shipping',
//             active: shipping,
//             icon: <LocalShippingOutlined fontSize="small" />,
//         },
//         {
//             name: 'Confirm Order',
//             link: '/order/confirm',
//             active: confirmOrder,
//             icon: <AssignmentTurnedInOutlined fontSize="small" />,
//         },
//         {
//             name: 'Payment',
//             link: '/payment',
//             active: payment,
//             icon: <PaymentOutlined fontSize="small" />,
//         },
//     ];
//
//     return (
//         <nav aria-label="Checkout Progress" className="w-full max-w-3xl mx-auto my-8 px-4">
//             <ol className="flex items-center justify-between w-full relative">
//
//                 {/* Background Connecting Line */}
//                 <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-800 -translate-y-1/2 z-0" />
//
//                 {steps.map((step, index) => {
//                     const isCompleted = step.active;
//                     const isNextStepDisabled = !step.active && (index === 0 || steps[index - 1]?.active);
//
//                     return (
//                         <li key={step.name} className="relative z-10 flex flex-col items-center">
//                             <Link
//                                 to={step.link}
//                                 className={`group flex flex-col items-center gap-2 transition-all duration-200 ${
//                                     !step.active ? 'pointer-events-none opacity-60' : 'pointer-events-auto'
//                                 }`}
//                             >
//                                 {/* Step Circle Icon */}
//                                 <div
//                                     className={`w-11 h-11 rounded-full flex items-center justify-center border-2 transition-all shadow-md ${
//                                         isCompleted
//                                             ? 'bg-indigo-600 border-indigo-500 text-white shadow-indigo-500/20 group-hover:bg-indigo-500'
//                                             : 'bg-slate-900 border-slate-700 text-slate-400 group-hover:border-slate-500'
//                                     }`}
//                                 >
//                                     {isCompleted ? (
//                                         <CheckCircle className="text-white" fontSize="small" />
//                                     ) : (
//                                         step.icon
//                                     )}
//                                 </div>
//
//                                 {/* Step Title Label */}
//                                 <span
//                                     className={`text-xs sm:text-sm font-medium transition-colors ${
//                                         isCompleted ? 'text-indigo-400 font-semibold' : 'text-slate-400'
//                                     }`}
//                                 >
//                                     {step.name}
//                                 </span>
//                             </Link>
//                         </li>
//                     );
//                 })}
//             </ol>
//         </nav>
//     );
// }



import React from 'react';
import { Link } from 'react-router-dom';
import {
    AssignmentTurnedInOutlined,
    Check,
    LocalShippingOutlined,
    PaymentOutlined,
} from "@mui/icons-material";

export default function CheckoutStep({ shipping, confirmOrder, payment }) {
    // Determine current active step index based on props
    // Pass current step prop as true (e.g. shipping={true}, confirmOrder={false})
    const steps = [
        {
            name: 'Shipping',
            link: '/shipping',
            active: shipping,
            icon: <LocalShippingOutlined className="w-5 h-5" />,
        },
        {
            name: 'Confirm Order',
            link: '/order/confirm',
            active: confirmOrder,
            icon: <AssignmentTurnedInOutlined className="w-5 h-5" />,
        },
        {
            name: 'Payment',
            link: '/payment',
            active: payment,
            icon: <PaymentOutlined className="w-5 h-5" />,
        },
    ];

    // Find active step index (last completed/active step)
    const currentStepIndex = steps.reduce(
        (acc, step, idx) => (step.active ? idx : acc),
        0
    );

    return (
        <nav aria-label="Checkout Progress" className="w-full max-w-2xl mx-auto my-8 px-4">
            <ol className="flex items-center justify-between w-full relative">
                {steps.map((step, index) => {
                    const isCompleted = index < currentStepIndex;
                    const isCurrent = index === currentStepIndex;
                    const isAccessible = index <= currentStepIndex;

                    return (
                        <li key={step.name} className="relative flex-1 flex flex-col items-center">
                            {/* Connector Line between steps */}
                            {index < steps.length - 1 && (
                                <div className="absolute top-5 left-[50%] right-[-50%] h-[2px] z-0 bg-slate-800">
                                    <div
                                        className="h-full bg-indigo-600 transition-all duration-300 ease-in-out"
                                        style={{ width: index < currentStepIndex ? '100%' : '0%' }}
                                    />
                                </div>
                            )}

                            {/* Step Node Link */}
                            <Link
                                to={isAccessible ? step.link : '#'}
                                onClick={(e) => !isAccessible && e.preventDefault()}
                                className={`group relative z-10 flex flex-col items-center gap-2 focus:outline-none ${
                                    !isAccessible ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
                                }`}
                            >
                                {/* Icon Container with centered layout fix */}
                                <div
                                    className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-200 shadow-sm ${
                                        isCompleted
                                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-indigo-500/20'
                                            : isCurrent
                                                ? 'bg-slate-900 border-indigo-500 text-indigo-400 ring-4 ring-indigo-500/15'
                                                : 'bg-slate-900 border-slate-700 text-slate-500'
                                    }`}
                                >
                                    {isCompleted ? (
                                        <Check className="w-5 h-5 text-white stroke-[3]" />
                                    ) : (
                                        React.cloneElement(step.icon, {
                                            fontSize: "small",
                                            className: "flex items-center justify-center leading-none",
                                        })
                                    )}
                                </div>

                                {/* Step Label */}
                                <span
                                    className={`text-xs sm:text-sm font-medium tracking-wide transition-colors ${
                                        isCurrent
                                            ? 'text-indigo-400 font-semibold'
                                            : isCompleted
                                                ? 'text-slate-200'
                                                : 'text-slate-500'
                                    }`}
                                >
                                    {step.name}
                                </span>
                            </Link>
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}