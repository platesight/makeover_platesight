"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Calculator, RotateCcw } from "lucide-react";

type CurrencyCode = "INR" | "USD";

const DEFAULTS: Record<
    CurrencyCode,
    {
        coversPerDay: number;
        wasteGramsPerCover: number;
        operatingDays: number;
        costPerKg: number;
        symbol: string;
        locale: string;
    }
> = {
    INR: {
        coversPerDay: 280,
        wasteGramsPerCover: 95,
        operatingDays: 30,
        costPerKg: 260,
        symbol: "INR ",
        locale: "en-IN",
    },
    USD: {
        coversPerDay: 280,
        wasteGramsPerCover: 95,
        operatingDays: 30,
        costPerKg: 6.5,
        symbol: "$",
        locale: "en-US",
    },
};

export function FoodWasteCalculator() {
    const [currency, setCurrency] = useState<CurrencyCode>("INR");
    const [coversPerDay, setCoversPerDay] = useState<number>(DEFAULTS.INR.coversPerDay);
    const [wasteGramsPerCover, setWasteGramsPerCover] = useState<number>(
        DEFAULTS.INR.wasteGramsPerCover
    );
    const [operatingDays, setOperatingDays] = useState<number>(DEFAULTS.INR.operatingDays);
    const [costPerKg, setCostPerKg] = useState<number>(DEFAULTS.INR.costPerKg);

    function handleCurrencyChange(next: CurrencyCode) {
        setCurrency(next);
        setCostPerKg(DEFAULTS[next].costPerKg);
    }

    function handleReset() {
        const d = DEFAULTS[currency];
        setCoversPerDay(d.coversPerDay);
        setWasteGramsPerCover(d.wasteGramsPerCover);
        setOperatingDays(d.operatingDays);
        setCostPerKg(d.costPerKg);
    }

    const safeCovers = Math.max(0, Number.isFinite(coversPerDay) ? coversPerDay : 0);
    const safeGrams = Math.max(0, Number.isFinite(wasteGramsPerCover) ? wasteGramsPerCover : 0);
    const safeDays = Math.min(31, Math.max(1, Number.isFinite(operatingDays) ? operatingDays : 1));
    const safeCost = Math.max(0, Number.isFinite(costPerKg) ? costPerKg : 0);

    const dailyWasteKg = (safeCovers * safeGrams) / 1000;
    const monthlyWasteKg = dailyWasteKg * safeDays;
    const annualWasteKg = monthlyWasteKg * 12;

    const monthlyEstimatedCost = monthlyWasteKg * safeCost;
    const annualEstimatedCost = annualWasteKg * safeCost;

    const fmtKg = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 1 });
    const fmtMoney = new Intl.NumberFormat(DEFAULTS[currency].locale, {
        maximumFractionDigits: 0,
    });

    const formatMoney = (val: number) =>
        currency === "INR" ? `Rs. ${fmtMoney.format(val)}` : `$${fmtMoney.format(val)}`;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Inputs Card */}
            <div className="lg:col-span-6 rounded-[28px] bg-[#ECE5D8] border border-[#1C241E]/12 p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F3026]">
                        <Calculator className="h-4 w-4 text-[#8A612B]" aria-hidden="true" />
                        <span>Enter your operational assumptions</span>
                    </div>

                    <div
                        role="group"
                        aria-label="Currency selection"
                        className="inline-flex rounded-full bg-[#F6F2EB] border border-[#1C241E]/15 p-1 text-xs font-semibold"
                    >
                        {(["INR", "USD"] as const).map((code) => (
                            <button
                                key={code}
                                type="button"
                                onClick={() => handleCurrencyChange(code)}
                                aria-pressed={currency === code}
                                className={`px-3.5 py-1.5 rounded-full transition-colors ${
                                    currency === code
                                        ? "bg-[#1F3026] text-[#F6F2EB]"
                                        : "text-[#4E564E] hover:text-[#1C241E]"
                                }`}
                            >
                                {code === "INR" ? "INR (Rs.)" : "USD ($)"}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="space-y-4">
                    <label className="block space-y-1.5">
                        <span className="text-sm font-medium text-[#1C241E]">
                            Average daily guest covers or event PAX
                        </span>
                        <input
                            type="number"
                            min={0}
                            step={10}
                            value={coversPerDay}
                            onChange={(e) => setCoversPerDay(Number(e.target.value))}
                            className="w-full min-h-[46px] px-4 rounded-xl bg-[#F6F2EB] border border-[#1C241E]/15 text-[#1C241E] text-sm font-medium focus:outline-none focus:border-[#8A612B]"
                        />
                    </label>

                    <label className="block space-y-1.5">
                        <span className="text-sm font-medium text-[#1C241E]">
                            Assumed average food waste per guest (grams)
                        </span>
                        <input
                            type="number"
                            min={0}
                            step={5}
                            value={wasteGramsPerCover}
                            onChange={(e) => setWasteGramsPerCover(Number(e.target.value))}
                            className="w-full min-h-[46px] px-4 rounded-xl bg-[#F6F2EB] border border-[#1C241E]/15 text-[#1C241E] text-sm font-medium focus:outline-none focus:border-[#8A612B]"
                        />
                        <span className="block text-xs text-[#4E564E]">
                            Use your kitchen&apos;s historical spot-check average if known, or test sensitivity values such as 60g to 140g.
                        </span>
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <label className="block space-y-1.5">
                            <span className="text-sm font-medium text-[#1C241E]">
                                Service days per month
                            </span>
                            <input
                                type="number"
                                min={1}
                                max={31}
                                value={operatingDays}
                                onChange={(e) => setOperatingDays(Number(e.target.value))}
                                className="w-full min-h-[46px] px-4 rounded-xl bg-[#F6F2EB] border border-[#1C241E]/15 text-[#1C241E] text-sm font-medium focus:outline-none focus:border-[#8A612B]"
                            />
                        </label>

                        <label className="block space-y-1.5">
                            <span className="text-sm font-medium text-[#1C241E]">
                                Verified food cost per kg ({currency === "INR" ? "Rs." : "$"})
                            </span>
                            <input
                                type="number"
                                min={0}
                                step={currency === "INR" ? 10 : 0.5}
                                value={costPerKg}
                                onChange={(e) => setCostPerKg(Number(e.target.value))}
                                className="w-full min-h-[46px] px-4 rounded-xl bg-[#F6F2EB] border border-[#1C241E]/15 text-[#1C241E] text-sm font-medium focus:outline-none focus:border-[#8A612B]"
                            />
                        </label>
                    </div>
                </div>

                <div className="pt-1 flex items-center justify-between gap-4 border-t border-[#1C241E]/10">
                    <p className="text-xs text-[#4E564E]">
                        Interactive estimator only, not a replacement for weighed measurements.
                    </p>
                    <button
                        type="button"
                        onClick={handleReset}
                        className="min-h-[38px] px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F3026] hover:text-[#8A612B] transition-colors shrink-0"
                    >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Reset example</span>
                    </button>
                </div>
            </div>

            {/* Output & Transparency Panel */}
            <div className="lg:col-span-6 space-y-6">
                <div className="surface-cinema rounded-[28px] bg-[#18201B] text-[#F6F2EB] border border-white/10 p-6 sm:p-8 space-y-6">
                    <div className="space-y-1">
                        <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#DFC295]">
                            Estimated scenario output
                        </p>
                        <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#F6F2EB]">
                            Calculated waste volume and cost exposure
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-4 space-y-1">
                            <p className="text-xs text-[#C9C4BA]">Estimated daily waste</p>
                            <p className="font-serif text-3xl text-[#DFC295] tabular-nums">
                                {fmtKg.format(dailyWasteKg)} kg
                            </p>
                        </div>
                        <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-4 space-y-1">
                            <p className="text-xs text-[#C9C4BA]">Estimated monthly waste</p>
                            <p className="font-serif text-3xl text-[#F6F2EB] tabular-nums">
                                {fmtKg.format(monthlyWasteKg)} kg
                            </p>
                        </div>
                        <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-4 space-y-1">
                            <p className="text-xs text-[#C9C4BA]">Estimated monthly cost impact</p>
                            <p className="font-serif text-3xl text-[#DFC295] tabular-nums">
                                {formatMoney(monthlyEstimatedCost)}
                            </p>
                        </div>
                        <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-4 space-y-1">
                            <p className="text-xs text-[#C9C4BA]">Projected 12-month exposure</p>
                            <p className="font-serif text-3xl text-[#F6F2EB] tabular-nums">
                                {formatMoney(annualEstimatedCost)}
                            </p>
                        </div>
                    </div>

                    <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2 text-xs text-[#C9C4BA] leading-relaxed">
                        <p className="font-semibold text-[#F6F2EB]">
                            Transparent formulas and limitations
                        </p>
                        <p>
                            Daily kg = (Covers x Grams per guest) / 1,000. Monthly cost impact = Daily kg x Service days x Cost per kg. Annual projection = Monthly cost x 12.
                        </p>
                        <p>
                            This tool shows arithmetic estimates from your inputs rather than measured operational truth. High-value proteins, gravies, and staples carry very different per-kg costs, which is why item-wise kitchen tracking matters before adjusting production.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <Link
                            href="/ai-waste-management"
                            className="min-h-[46px] px-5 rounded-full bg-[#DFC295] text-[#18201B] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#EAD2AB] transition-colors"
                        >
                            <span>Explore AI waste analytics</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                        <Link
                            href="/contact?topic=pilot"
                            className="min-h-[46px] px-5 rounded-full border border-white/18 text-[#F6F2EB] text-sm font-medium inline-flex items-center hover:bg-white/[0.08] transition-colors"
                        >
                            Discuss a hospitality pilot
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
