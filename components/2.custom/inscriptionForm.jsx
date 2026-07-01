"use client"; // créer un îlot

import { useState } from "react";

import { WindowBorder } from "@/components/2.custom/windowBorder";

export const InscriptionForm = ({ onClose }) => {
  //const [close, setClose] = useState(false);
  //const onSubmit = () => {};

  return (
    <WindowBorder asChild variant="light">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="md:w-fit max-w-86 w-86 py-8 px-4 rounded-2xl flex flex-col gap-3 bg-[#F6F6F6] [&_input]:bg-transparent [&_input]:text-base [&_input]:caret-[#1b1b1b] [&_label]:text-base [&_input:not([type=radio])]:py-1.5 [&_input:not([type=radio])]:px-2.5 [&_input:not([type=radio])]:w-full"
        //onSubmit={handleSubmit(onSubmit)}
      >
        <div className="bg-surface-1 rounded-xl py-2 px-2.5" draggable={true}>
          <fieldset>
            <label htmlFor="name" />
            <input
              type="text"
              id="name"
              placeholder="Votre prénom"
              autoFocus={true}
              autoComplete="given-name"
              autoCapitalize="words"
              autoCorrect="off"
              spellCheck={false}
              inputMode="text"
              enterKeyHint="next"
              tabIndex={0}
              className="bg-transparent text-base w-full py-1.5 border-b border-black/10"
              //aria-invalid={}
              aria-label="Votre prénom et votre nom"
            />
            <label htmlFor="tel" />
            <input
              type="tel"
              id="tel"
              placeholder="Votre numéro de téléphone"
              inputMode="tel"
              autoComplete="tel"
              aria-autocomplete="tel"
              aria-label="Votre numéro de téléphone"
              className="bg-transparent text-base w-full py-1.5 border-b border-black/10"
              //aria-invalid={}
            />
            <label htmlFor="email" />
            <input
              type="email"
              id="email"
              placeholder="Votre email principal (optionnel)"
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              inputMode="email"
              className="bg-transparent text-base w-full py-1.5"
              aria-label="Votre email principal : optionnel"
              //aria-invalid={}
            />
          </fieldset>
        </div>

        <div className="bg-surface-1 border border-white/20 rounded-xl py-2.5 px-4">
          <fieldset className="flex flex-col gap-2">
            <legend className="text-base my-xs font-medium text-[#7b7b7b]">
              Je souhaite m'inscrire :
            </legend>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                className="cursor-pointer peer size-3 shrink-0 appearance-none rounded-full bg-clip-padding border-[3px] border-transparent bg-blue-500/0 ring-[1px] ring-[#7b7b7b] transition-colors duration-100 ease-[ease] checked:bg-blue-500 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 motion-reduce:transition-none"
                type="radio"
                name="requestType"
                value="trial"
                required
              />
              <span className="text-base font-medium text-[#5b5b5b] transition-colors duration-100 ease-[ease] peer-checked:text-blue-500">
                Aux entraînements offerts
              </span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                className="cursor-pointer peer size-3 shrink-0 appearance-none rounded-full bg-clip-padding border-[3px] border-transparent bg-blue-500/0 ring-[1px] ring-[#7b7b7b] transition-colors duration-100 ease-[ease] checked:bg-blue-500 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 motion-reduce:transition-none"
                type="radio"
                name="requestType"
                value="registration"
              />
              <span className="text-base font-medium text-[#5b5b5b] transition-colors duration-100 ease-[ease] peer-checked:text-blue-500">
                Pour la saison
              </span>
            </label>
          </fieldset>
        </div>
        <div className="bg-surface-1 rounded-xl py-2.5 px-4">
          <label htmlFor="text" />
          <textarea
            id="text"
            rows={2}
            placeholder="Des questions ? (optionnel)"
            autoCapitalize="sentences"
            autoCorrect="on"
            spellCheck={true}
            inputMode="text"
            aria-label="Avez-vous des questions ? Optionnel"
            className="bg-transparent text-base w-full py-1.5 resize-none overscroll-none"
            //aria-invalid={}
          />
        </div>
        <div className="flex flex-col gap-1.5 sm:flex-row items-center">
          <button
            type="button"
            onClick={onClose}
            className="text-red-500 font-light text-base rounded-xl px-4 py-2 bg-transparent border border-black/10 w-full"
          >
            Annuler
          </button>
          <button
            type="submit"
            className="text-white text-base font-semibold rounded-xl px-4 py-2 bg-green-400 w-full"
          >
            M'inscrire
          </button>
        </div>
      </form>
    </WindowBorder>
  );
};
