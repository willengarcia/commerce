"use client";

import type { AddressResponseDTO } from "lib/api/addresses";
import Link from "next/link";
import { useActionState } from "react";
import type { AddressFormState } from "app/(account)/account/addresses/actions";
import { SubmitButton } from "./submit-button";

type AddressAction = (
  state: AddressFormState,
  formData: FormData,
) => Promise<AddressFormState>;

export function AddressForm({
  action,
  address,
}: {
  action: AddressAction;
  address?: AddressResponseDTO;
}) {
  const [state, formAction] = useActionState(action, {});
  const inputClass =
    "mt-1 w-full rounded-md border border-red-200 bg-white px-3 py-2 dark:border-red-950 dark:bg-black";

  return (
    <form action={formAction} className="space-y-4">
      {state.error ? (
        <p
          className="rounded-md bg-red-50 p-3 text-sm text-red-700"
          role="alert"
        >
          {state.error}
        </p>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Nome Endereço
          <input
            name="nomeEndereco"
            defaultValue={address?.nomeEndereco}
            required
            className={inputClass}
            placeholder="Ex.: Casa da praia"
            minLength={3}
            pattern="[A-Za-zÀ-ÖØ-öø-ÿ]+(?:[ '-][A-Za-zÀ-ÖØ-öø-ÿ]+)+"
            title="Informe um apelido com pelo menos duas palavras, como “Casa da praia”."
            aria-describedby="nome-endereco-hint"
          />
          <span
            id="nome-endereco-hint"
            className="mt-1 block text-xs font-normal text-neutral-600 dark:text-neutral-400"
          >
            Use pelo menos duas palavras para identificar o endereço.
          </span>
        </label>
        <label className="block text-sm font-medium">
          Tipo
          <select
            name="tipoEndereco"
            defaultValue={address?.tipoEndereco ?? "CASA"}
            className={inputClass}
          >
            <option value="CASA">Casa</option>
            <option value="TRABALHO">Trabalho</option>
            <option value="OUTRO">Outro</option>
          </select>
        </label>
      </div>
      <label className="block text-sm font-medium">
        Nome do destinatário
        <input
          name="nomeDestinatario"
          defaultValue={address?.nomeDestinatario}
          autoComplete="name"
          maxLength={100}
          required
          className={inputClass}
        />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          CEP
          <input
            name="cep"
            defaultValue={address?.cep}
            autoComplete="postal-code"
            inputMode="numeric"
            placeholder="12345678"
            pattern="\\d{8}"
            maxLength={8}
            title="Digite os 8 números do CEP, sem traços."
            required
            className={inputClass}
          />
        </label>
        <label className="block text-sm font-medium">
          Estado
          <input
            name="estado"
            defaultValue={address?.estado}
            autoComplete="address-level1"
            maxLength={2}
            required
            className={inputClass}
          />
        </label>
      </div>
      <label className="block text-sm font-medium">
        Rua
        <input
          name="rua"
          defaultValue={address?.rua}
          autoComplete="address-line1"
          maxLength={150}
          required
          className={inputClass}
        />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Número
          <input
            name="numero"
            defaultValue={address?.numero}
            maxLength={10}
            required
            className={inputClass}
          />
        </label>
        <label className="block text-sm font-medium">
          Complemento
          <input
            name="complemento"
            defaultValue={address?.complemento}
            autoComplete="address-line2"
            className={inputClass}
          />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Bairro
          <input
            name="bairro"
            defaultValue={address?.bairro}
            maxLength={100}
            required
            className={inputClass}
          />
        </label>
        <label className="block text-sm font-medium">
          Cidade
          <input
            name="cidade"
            defaultValue={address?.cidade}
            autoComplete="address-level2"
            maxLength={100}
            required
            className={inputClass}
          />
        </label>
      </div>
      <label className="block text-sm font-medium">
        Referência
        <input
          name="referencia"
          defaultValue={address?.referencia}
          maxLength={255}
          className={inputClass}
        />
      </label>
      <label className="flex items-center gap-2 text-sm font-medium">
        <input
          name="enderecoPrincipal"
          type="checkbox"
          defaultChecked={address?.enderecoPrincipal}
        />
        Definir como endereço principal
      </label>
      <div className="flex flex-col gap-3 sm:flex-row-reverse sm:items-center">
        <div className="sm:w-1/2">
          <SubmitButton>Salvar endereço</SubmitButton>
        </div>
        <Link
          href="/account/addresses"
          className="mt-2 text-center text-sm underline"
        >
          Cancelar
        </Link>
      </div>
    </form>
  );
}
