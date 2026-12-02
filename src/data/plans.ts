export type PlanId = "HERO" | "ON" | "PREMIUM" | "BASIC" | "ECONOMICO";
export type CardId = 'visa' | 'elo' | 'hiper';

// From pricing-plans.tsx
export interface PlanRates {
    debito: string
    creditoAVista: string
    credito12x: string
}

export const planRates: Record<PlanId, PlanRates> = {
    HERO: {
        debito: "1,45%",
        creditoAVista: "3,21%",
        credito12x: "12,21%",
    },
    ON: {
        debito: "1,45%",
        creditoAVista: "2,97%",
        credito12x: "11,62%",
    },
    PREMIUM: {
        debito: "1,15%",
        creditoAVista: "3,05%",
        credito12x: "11,31%",
    },
    BASIC: {
        debito: "1,49%",
        creditoAVista: "3,74%",
        credito12x: "13,71%",
    },
    ECONOMICO: {
        debito: "1,15%",
        creditoAVista: "2,26%",
        credito12x: "2,84%",
    },
};

// From pricing-plans.tsx
export interface PaymentRate {
    modalidade: string
    taxa: {
        hero: number
        on: number
        premium: number
        basic: number
        economico: number
    }
}

export const paymentRates: Record<CardId, PaymentRate[]> = {
    visa: [
        { modalidade: 'PIX', taxa: { hero: 0.56, on: 0.56, premium: 0.56, basic: 0.56, economico: 0.56 } },
        { modalidade: 'Débito', taxa: { hero: 1.45, on: 1.45, premium: 1.15, basic: 1.49, economico: 1.15 } },
        { modalidade: 'Crédito à vista', taxa: { hero: 3.21, on: 2.97, premium: 3.05, basic: 3.74, economico: 2.26 } },
        { modalidade: 'Parcelado 2x', taxa: { hero: 5.11, on: 4.63, premium: 4.40, basic: 5.17, economico: 2.51 } },
        { modalidade: 'Parcelado 3x', taxa: { hero: 5.78, on: 5.36, premium: 5.11, basic: 6.06, economico: 2.51 } },
        { modalidade: 'Parcelado 4x', taxa: { hero: 6.47, on: 6.07, premium: 5.82, basic: 6.93, economico: 2.51 } },
        { modalidade: 'Parcelado 5x', taxa: { hero: 7.13, on: 6.79, premium: 6.53, basic: 7.80, economico: 2.51 } },
        { modalidade: 'Parcelado 6x', taxa: { hero: 7.80, on: 7.49, premium: 7.23, basic: 8.65, economico: 2.51 } },
        { modalidade: 'Parcelado 7x', taxa: { hero: 9.01, on: 8.24, premium: 7.96, basic: 9.65, economico: 2.84 } },
        { modalidade: 'Parcelado 8x', taxa: { hero: 9.66, on: 8.92, premium: 8.64, basic: 10.48, economico: 2.84 } },
        { modalidade: 'Parcelado 9x', taxa: { hero: 10.30, on: 9.61, premium: 9.32, basic: 11.30, economico: 2.84 } },
        { modalidade: 'Parcelado 10x', taxa: { hero: 10.95, on: 10.29, premium: 9.99, basic: 12.11, economico: 2.84 } },
        { modalidade: 'Parcelado 11x', taxa: { hero: 11.58, on: 10.96, premium: 10.65, basic: 12.91, economico: 2.84 } },
        { modalidade: 'Parcelado 12x', taxa: { hero: 12.21, on: 11.62, premium: 11.31, basic: 13.71, economico: 2.84 } },
        { modalidade: 'Parcelado 13x', taxa: { hero: 12.83, on: 12.28, premium: 11.96, basic: 14.49, economico: 2.86 } },
        { modalidade: 'Parcelado 14x', taxa: { hero: 13.45, on: 12.93, premium: 12.60, basic: 15.27, economico: 2.86 } },
        { modalidade: 'Parcelado 15x', taxa: { hero: 14.06, on: 13.57, premium: 13.24, basic: 16.03, economico: 2.86 } },
        { modalidade: 'Parcelado 16x', taxa: { hero: 14.67, on: 14.21, premium: 13.87, basic: 16.79, economico: 2.86 } },
        { modalidade: 'Parcelado 17x', taxa: { hero: 15.27, on: 14.84, premium: 14.49, basic: 17.54, economico: 2.86 } },
        { modalidade: 'Parcelado 18x', taxa: { hero: 15.86, on: 15.47, premium: 15.11, basic: 18.28, economico: 2.86 } },
    ],
    elo: [
        { modalidade: 'PIX', taxa: { hero: 0.56, on: 0.56, premium: 0.56, basic: 0.56, economico: 0.56 } },
        { modalidade: 'Débito', taxa: { hero: 1.51, on: 1.51, premium: 1.41, basic: 1.99, economico: 1.45 } },
        { modalidade: 'Crédito à vista', taxa: { hero: 3.50, on: 3.30, premium: 3.31, basic: 4.74, economico: 2.31 } },
        { modalidade: 'Parcelado 2x', taxa: { hero: 5.26, on: 4.78, premium: 4.60, basic: 5.72, economico: 2.70 } },
        { modalidade: 'Parcelado 3x', taxa: { hero: 5.93, on: 5.51, premium: 5.31, basic: 6.61, economico: 2.70 } },
        { modalidade: 'Parcelado 4x', taxa: { hero: 6.62, on: 6.22, premium: 6.02, basic: 7.48, economico: 2.70 } },
        { modalidade: 'Parcelado 5x', taxa: { hero: 7.28, on: 6.94, premium: 6.73, basic: 8.35, economico: 2.70 } },
        { modalidade: 'Parcelado 6x', taxa: { hero: 7.95, on: 7.64, premium: 7.43, basic: 9.20, economico: 2.70 } },
        { modalidade: 'Parcelado 7x', taxa: { hero: 9.31, on: 8.44, premium: 8.16, basic: 10.50, economico: 3.00 } },
        { modalidade: 'Parcelado 8x', taxa: { hero: 9.96, on: 9.12, premium: 8.84, basic: 11.33, economico: 3.00 } },
        { modalidade: 'Parcelado 9x', taxa: { hero: 10.60, on: 9.81, premium: 9.52, basic: 12.15, economico: 3.00 } },
        { modalidade: 'Parcelado 10x', taxa: { hero: 11.25, on: 10.49, premium: 10.19, basic: 12.96, economico: 3.00 } },
        { modalidade: 'Parcelado 11x', taxa: { hero: 11.88, on: 11.16, premium: 10.85, basic: 13.76, economico: 3.00 } },
        { modalidade: 'Parcelado 12x', taxa: { hero: 12.51, on: 11.82, premium: 11.51, basic: 14.56, economico: 3.00 } },
        { modalidade: 'Parcelado 13x', taxa: { hero: 13.13, on: 12.48, premium: 12.16, basic: 15.34, economico: 3.06 } },
        { modalidade: 'Parcelado 14x', taxa: { hero: 13.75, on: 13.13, premium: 12.80, basic: 16.12, economico: 3.06 } },
        { modalidade: 'Parcelado 15x', taxa: { hero: 14.36, on: 13.77, premium: 13.44, basic: 16.88, economico: 3.06 } },
        { modalidade: 'Parcelado 16x', taxa: { hero: 14.97, on: 14.41, premium: 14.07, basic: 17.64, economico: 3.06 } },
        { modalidade: 'Parcelado 17x', taxa: { hero: 15.57, on: 15.04, premium: 14.69, basic: 18.39, economico: 3.06 } },
        { modalidade: 'Parcelado 18x', taxa: { hero: 16.16, on: 15.67, premium: 15.31, basic: 19.13, economico: 3.06 } },
    ],
    hiper: [
        { modalidade: 'PIX', taxa: { hero: 0.56, on: 0.56, premium: 0.56, basic: 0.56, economico: 0.56 } },
        { modalidade: 'Débito', taxa: { hero: 1.66, on: 1.85, premium: 1.55, basic: 1.99, economico: 1.45 } },
        { modalidade: 'Crédito à vista', taxa: { hero: 3.50, on: 3.30, premium: 3.31, basic: 4.74, economico: 2.56 } },
        { modalidade: 'Parcelado 2x', taxa: { hero: 5.26, on: 4.78, premium: 4.60, basic: 5.72, economico: 2.70 } },
        { modalidade: 'Parcelado 3x', taxa: { hero: 5.93, on: 5.51, premium: 5.31, basic: 6.61, economico: 2.70 } },
        { modalidade: 'Parcelado 4x', taxa: { hero: 6.62, on: 6.22, premium: 6.02, basic: 7.48, economico: 2.70 } },
        { modalidade: 'Parcelado 5x', taxa: { hero: 7.28, on: 6.94, premium: 6.73, basic: 8.35, economico: 2.70 } },
        { modalidade: 'Parcelado 6x', taxa: { hero: 7.95, on: 7.64, premium: 7.43, basic: 9.20, economico: 2.70 } },
        { modalidade: 'Parcelado 7x', taxa: { hero: 9.31, on: 8.44, premium: 8.16, basic: 10.50, economico: 3.00 } },
        { modalidade: 'Parcelado 8x', taxa: { hero: 9.96, on: 9.12, premium: 8.84, basic: 11.33, economico: 3.00 } },
        { modalidade: 'Parcelado 9x', taxa: { hero: 10.60, on: 9.81, premium: 9.52, basic: 12.15, economico: 3.00 } },
        { modalidade: 'Parcelado 10x', taxa: { hero: 11.25, on: 10.49, premium: 10.19, basic: 12.96, economico: 3.00 } },
        { modalidade: 'Parcelado 11x', taxa: { hero: 11.88, on: 11.16, premium: 10.85, basic: 13.76, economico: 3.00 } },
        { modalidade: 'Parcelado 12x', taxa: { hero: 12.51, on: 11.82, premium: 11.51, basic: 14.56, economico: 3.00 } },
        { modalidade: 'Parcelado 13x', taxa: { hero: 13.13, on: 12.48, premium: 12.16, basic: 15.34, economico: 3.11 } },
        { modalidade: 'Parcelado 14x', taxa: { hero: 13.75, on: 13.13, premium: 12.80, basic: 16.12, economico: 3.11 } },
        { modalidade: 'Parcelado 15x', taxa: { hero: 14.36, on: 13.77, premium: 13.44, basic: 16.88, economico: 3.11 } },
        { modalidade: 'Parcelado 16x', taxa: { hero: 14.97, on: 14.41, premium: 14.07, basic: 17.64, economico: 3.11 } },
        { modalidade: 'Parcelado 17x', taxa: { hero: 15.57, on: 15.04, premium: 14.69, basic: 18.39, economico: 3.11 } },
        { modalidade: 'Parcelado 18x', taxa: { hero: 16.16, on: 15.67, premium: 15.31, basic: 19.13, economico: 3.11 } },
    ],
};

// From calculator.tsx
export interface InstallmentOption {
    value: number
    label: string
    taxa: {
        HERO: number
        ON: number
        PREMIUM: number
        BASIC: number
        ECONOMICO: number
    }
    comparativo: {
        brother: number | null
        infinitepay: number | null
    }
}

export const installmentOptions: InstallmentOption[] = [
    {
        value: 1,
        label: 'PIX',
        taxa: { HERO: 0.56, ON: 0.56, PREMIUM: 0.56, BASIC: 0.56, ECONOMICO: 0.56 },
        comparativo: { brother: 0.99, infinitepay: 0.00 }
    },
    {
        value: 2,
        label: 'Débito',
        taxa: { HERO: 1.45, ON: 1.45, PREMIUM: 1.15, BASIC: 1.49, ECONOMICO: 1.15 },
        comparativo: { brother: 1.45, infinitepay: 1.37 }
    },
    {
        value: 3,
        label: 'Crédito à vista',
        taxa: { HERO: 3.21, ON: 2.97, PREMIUM: 3.05, BASIC: 3.74, ECONOMICO: 2.26 },
        comparativo: { brother: 3.51, infinitepay: 3.15 }
    },
    {
        value: 4,
        label: 'Parcelado 2x',
        taxa: { HERO: 5.11, ON: 4.63, PREMIUM: 4.40, BASIC: 5.17, ECONOMICO: 2.51 },
        comparativo: { brother: 6.99, infinitepay: 5.39 }
    },
    {
        value: 5,
        label: 'Parcelado 3x',
        taxa: { HERO: 5.78, ON: 5.36, PREMIUM: 5.11, BASIC: 6.06, ECONOMICO: 2.51 },
        comparativo: { brother: 6.99, infinitepay: 6.12 }
    },
    {
        value: 6,
        label: 'Parcelado 4x',
        taxa: { HERO: 6.47, ON: 6.07, PREMIUM: 5.82, BASIC: 6.93, ECONOMICO: 2.51 },
        comparativo: { brother: 7.99, infinitepay: 6.85 }
    },
    {
        value: 7,
        label: 'Parcelado 5x',
        taxa: { HERO: 7.13, ON: 6.79, PREMIUM: 6.53, BASIC: 7.80, ECONOMICO: 2.51 },
        comparativo: { brother: 9.99, infinitepay: 7.57 }
    },
    {
        value: 8,
        label: 'Parcelado 6x',
        taxa: { HERO: 7.80, ON: 7.49, PREMIUM: 7.23, BASIC: 8.65, ECONOMICO: 2.51 },
        comparativo: { brother: 10.99, infinitepay: 8.28 }
    },
    {
        value: 9,
        label: 'Parcelado 7x',
        taxa: { HERO: 9.01, ON: 8.24, PREMIUM: 7.96, BASIC: 9.65, ECONOMICO: 2.84 },
        comparativo: { brother: 11.99, infinitepay: 8.99 }
    },
    {
        value: 10,
        label: 'Parcelado 8x',
        taxa: { HERO: 9.66, ON: 8.92, PREMIUM: 8.64, BASIC: 10.48, ECONOMICO: 2.84 },
        comparativo: { brother: 11.99, infinitepay: 9.69 }
    },
    {
        value: 11,
        label: 'Parcelado 9x',
        taxa: { HERO: 10.30, ON: 9.61, PREMIUM: 9.32, BASIC: 11.30, ECONOMICO: 2.84 },
        comparativo: { brother: 12.99, infinitepay: 10.38 }
    },
    {
        value: 12,
        label: 'Parcelado 10x',
        taxa: { HERO: 10.95, ON: 10.29, PREMIUM: 9.99, BASIC: 12.11, ECONOMICO: 2.84 },
        comparativo: { brother: 13.99, infinitepay: 11.06 }
    },
    {
        value: 13,
        label: 'Parcelado 11x',
        taxa: { HERO: 11.58, ON: 10.96, PREMIUM: 10.65, BASIC: 12.91, ECONOMICO: 2.84 },
        comparativo: { brother: 14.79, infinitepay: 11.74 }
    },
    {
        value: 14,
        label: 'Parcelado 12x',
        taxa: { HERO: 12.21, ON: 11.62, PREMIUM: 11.31, BASIC: 13.71, ECONOMICO: 2.84 },
        comparativo: { brother: 14.79, infinitepay: 12.40 }
    },
    {
        value: 15,
        label: 'Parcelado 13x',
        taxa: { HERO: 12.83, ON: 12.28, PREMIUM: 11.96, BASIC: 14.49, ECONOMICO: 2.86 },
        comparativo: { brother: null, infinitepay: null }
    },
    {
        value: 16,
        label: 'Parcelado 14x',
        taxa: { HERO: 13.45, ON: 12.93, PREMIUM: 12.60, BASIC: 15.27, ECONOMICO: 2.86 },
        comparativo: { brother: null, infinitepay: null }
    },
    {
        value: 17,
        label: 'Parcelado 15x',
        taxa: { HERO: 14.06, ON: 13.57, PREMIUM: 13.24, BASIC: 16.03, ECONOMICO: 2.86 },
        comparativo: { brother: null, infinitepay: null }
    },
    {
        value: 18,
        label: 'Parcelado 16x',
        taxa: { HERO: 14.67, ON: 14.21, PREMIUM: 13.87, BASIC: 16.79, ECONOMICO: 2.86 },
        comparativo: { brother: null, infinitepay: null }
    },
    {
        value: 19,
        label: 'Parcelado 17x',
        taxa: { HERO: 15.27, ON: 14.84, PREMIUM: 14.49, BASIC: 17.54, ECONOMICO: 2.86 },
        comparativo: { brother: null, infinitepay: null }
    },
    {
        value: 20,
        label: 'Parcelado 18x',
        taxa: { HERO: 15.86, ON: 15.47, PREMIUM: 15.11, BASIC: 18.28, ECONOMICO: 2.86 },
        comparativo: { brother: null, infinitepay: null }
    },
];
