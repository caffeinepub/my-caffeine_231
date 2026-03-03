import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { RentType } from "../backend.d";
import { useActor } from "./useActor";

export function useSubmitQuoteRequest() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      name,
      phone,
      carName,
      rentType,
      message,
    }: {
      name: string;
      phone: string;
      carName: string;
      rentType: RentType;
      message?: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      await actor.submitQuoteRequest(
        name,
        phone,
        carName,
        rentType,
        message ?? null,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["quoteRequests"] });
    },
  });
}
