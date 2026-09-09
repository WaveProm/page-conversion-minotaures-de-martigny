"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { CTAIcon } from "@/components/1.custom/CTA";
import { cn } from "@/lib/utils";
import { submitRegistration } from "./actions";
import { formatSwissPhone, normalizeSwissPhone } from "./telephone";

const CATEGORIES = [
  { value: "junior", label: "Junior (9-15 ans)" },
  { value: "adult", label: "Adulte" },
];

const radioClass =
  "cursor-pointer peer size-3 shrink-0 appearance-none rounded-full bg-clip-padding border-[3px] border-transparent bg-blue-500/0 ring-[1px] ring-[#7b7b7b] transition-colors duration-100 ease-[ease] checked:bg-blue-500 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 motion-reduce:transition-none";
const radioLabelClass =
  "text-base text-[#5b5b5b] transition-colors duration-100 ease-[ease] peer-checked:text-blue-500";

export const InscriptionForm = ({ onClose }) => {
  const [state, formAction, pending] = useActionState(submitRegistration, null);
  const router = useRouter();

  const loading = pending || Boolean(state?.ok);

  useEffect(() => {
    if (!state?.ok) return;
    const id = window.setTimeout(() => router.push("/confirmation"), 400);
    return () => window.clearTimeout(id);
  }, [state?.ok, router]);

  const maskPhone = (event) => {
    if (event.nativeEvent.inputType === "insertReplacementText") return;
    const field = event.target;
    if (field.selectionStart === field.value.length)
      field.value = formatSwissPhone(field.value);
  };

  const checkPhone = (event) => {
    const field = event.target;
    field.value = formatSwissPhone(field.value);
    const invalid = field.value !== "" && !normalizeSwissPhone(field.value).ok;
    field.setAttribute("aria-invalid", invalid ? "true" : "false");
  };

  return (
    <form
      action={formAction}
      className="relative max-w-86 w-86 md:max-w-96 md:w-96 pt-12 pb-8 px-4 md:px-6 rounded-2xl flex flex-col gap-3 bg-[#F6F6F6] [&_input]:bg-transparent [&_input]:text-base [&_input]:caret-[#1b1b1b] [&_label]:text-base [&_input:not([type=radio])]:py-1.5 [&_input:not([type=radio])]:px-2.5 [&_input:not([type=radio])]:w-full"
    >
      {}
      <button
        type="button"
        onClick={onClose}
        aria-label="Fermer"
        className="absolute top-3 right-3 grid size-8 place-items-center text-[#7b7b7b] transition-colors duration-100 ease-[ease] hover:text-[#1b1b1b]"
      >
        <svg
          width="10"
          height="10"
          viewBox="0 0 12 12"
          fill="none"
          stroke="#ff0000"
          strokeWidth="1.5"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M1 1l10 10M11 1L1 11" />
        </svg>
      </button>

      <div className="bg-surface-1 border border-white/20 rounded-xl py-2.5 px-4">
        <fieldset className="flex flex-col gap-2">
          <legend className="text-base my-xs text-[#7b7b7b]">Pour qui ?</legend>
          {CATEGORIES.map(({ value, label }) => (
            <label
              key={value}
              className="flex items-center gap-3 cursor-pointer"
            >
              <input
                type="radio"
                name="category"
                value={value}
                required
                defaultChecked={state?.values?.category === value}
                className={radioClass}
              />
              <span className={radioLabelClass}>{label}</span>
            </label>
          ))}
        </fieldset>
      </div>

      <div className="bg-surface-1 rounded-xl py-2 px-2.5">
        <fieldset>
          {}
          <label htmlFor="firstName" className="sr-only">
            Prénom
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            placeholder="Prénom"
            required
            defaultValue={state?.values?.firstName}
            autoComplete="given-name"
            autoCapitalize="words"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="next"
            className="border-b border-black/10"
          />
          <label htmlFor="lastName" className="sr-only">
            Nom
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            placeholder="Nom"
            required
            defaultValue={state?.values?.lastName}
            autoComplete="family-name"
            autoCapitalize="words"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="next"
            className="border-b border-black/10"
          />
          <label htmlFor="phone" className="sr-only">
            Téléphone
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            placeholder="Téléphone"
            required
            defaultValue={state?.values?.phone}
            inputMode="tel"
            autoComplete="tel"
            enterKeyHint="done"
            aria-describedby="phone-error"
            onInput={maskPhone}
            onBlur={checkPhone}
            className="peer"
          />
          {}
          <p
            id="phone-error"
            className="min-h-5 pt-0.5 px-2.5 text-sm leading-tight text-red-600 invisible peer-aria-invalid:visible"
          >
            Numéro suisse invalide (ex. 079 123 45 67).
          </p>
        </fieldset>
      </div>

      {}
      <p
        aria-live="polite"
        className="min-h-5 px-2.5 text-sm leading-tight text-red-600"
      >
        {state?.error}
      </p>

      <button
        type="submit"
        disabled={loading}
        className="group inline-flex w-full items-center justify-center gap-xs rounded-xl bg-green-400 px-3 py-2 lg:text-[14px] text-base text-white"
      >
        {loading ? (
          <span className="flex h-lh w-full items-center justify-center">
            <span className="h-1 w-37.5 overflow-hidden rounded-full bg-white/20">
              <span
                className={cn(
                  "block h-full w-full origin-left rounded-full bg-white transition-transform",
                  state?.ok
                    ? "scale-x-100 duration-200 ease-out"
                    : "scale-x-[0.9] duration-2500 ease-[cubic-bezier(0.05,0.85,0.1,1)] starting:scale-x-0",
                )}
              />
            </span>
            <span className="sr-only">Envoi en cours</span>
          </span>
        ) : (
          <>
            Je profite de mes essais offerts
            <CTAIcon />
          </>
        )}
      </button>
    </form>
  );
};
