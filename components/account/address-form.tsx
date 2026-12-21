"use client";

import type { AddressResponseDTO } from "lib/api/addresses";
import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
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
  const [cep, setCep] = useState(() => (address?.cep ?? "").replace(/\D/g, "").slice(0, 8));
  const [cepMessage, setCepMessage] = useState("");
  const [cepLoading, setCepLoading] = useState(false);
  const [addressFields, setAddressFields] = useState({
    rua: address?.rua ?? "",
    bairro: address?.bairro ?? "",
    cidade: address?.cidade ?? "",
    estado: address?.estado ?? "",
  });
  const requestId = useRef(0);
  const inputClass =
    "mt-1 w-full rounded-md border border-red-200 bg-white px-3 py-2 dark:border-red-950 dark:bg-black";

  useEffect(() => {
    const digits = cep.replace(/\D/g, "");
    if (digits.length !== 8) {
      setCepMessage("");
      return;
    }

    const currentRequest = ++requestId.current;
    const controller = new AbortController();
    setCepLoading(true);
    setCepMessage("Buscando endereço pelo CEP...");

    fetch(`https://viacep.com.br/ws/${digits}/json/`, {
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) throw new Error("Falha na busca do CEP.");
        return (await response.json()) as {
          erro?: boolean;
          logradouro?: string;
          bairro?: string;
          localidade?: string;
          uf?: string;
        };
      })
      .then((result) => {
        if (currentRequest !== requestId.current) return;
        if (result.erro) {
          setCepMessage("CEP não encontrado. Preencha o endereço manualmente.");
          return;
        }
        setAddressFields((current) => ({
          rua: result.logradouro || current.rua,
          bairro: result.bairro || current.bairro,
          cidade: result.localidade || current.cidade,
          estado: result.uf || current.estado,
        }));
        setCepMessage("Endereço localizado. Confira os dados antes de salvar.");
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === "AbortError") return;
        if (currentRequest === requestId.current)
          setCepMessage("Não foi possível consultar o CEP. Preencha o endereço manualmente.");
      })
      .finally(() => {
        if (currentRequest === requestId.current) setCepLoading(false);
      });

    return () => controller.abort();
  }, [cep]);

  function updateCep(value: string) {
    const digits = value.replace(/\D/g, "").slice(0, 8);
    setCep(digits);
  }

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
            value={cep.length > 5 ? `${cep.slice(0, 5)}-${cep.slice(5)}` : cep}
            onChange={(event) => updateCep(event.target.value)}
            autoComplete="postal-code"
            inputMode="numeric"
            placeholder="00000-000"
            pattern="\d{5}-?\d{3}"
            maxLength={9}
            title="Digite um CEP com 8 números, com ou sem hífen. Exemplo: 12345-678."
            aria-describedby="cep-hint"
            required
            className={inputClass}
          />
          <span id="cep-hint" className="mt-1 block text-xs font-normal text-neutral-600 dark:text-neutral-400" aria-live="polite">
            {cepLoading ? cepMessage : cepMessage || "Digite os 8 números do CEP. A busca preenche rua, bairro, cidade e estado quando encontrados."}
          </span>
        </label>
        <label className="block text-sm font-medium">
          Estado
          <input
            name="estado"
            value={addressFields.estado}
            onChange={(event) =>
              setAddressFields((current) => ({
                ...current,
                estado: event.target.value.toUpperCase().slice(0, 2),
              }))
            }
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
          value={addressFields.rua}
          onChange={(event) =>
            setAddressFields((current) => ({ ...current, rua: event.target.value }))
          }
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
            value={addressFields.bairro}
            onChange={(event) =>
              setAddressFields((current) => ({ ...current, bairro: event.target.value }))
            }
            maxLength={100}
            required
            className={inputClass}
          />
        </label>
        <label className="block text-sm font-medium">
          Cidade
          <input
            name="cidade"
            value={addressFields.cidade}
            onChange={(event) =>
              setAddressFields((current) => ({ ...current, cidade: event.target.value }))
            }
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
