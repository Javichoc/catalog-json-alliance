import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Environment {
    id: string;
    name: string;
    ssoUrl: string;
    queueUrl: string;
    queueIdentifier: string;
}

interface EnvironmentState {
    environments: Environment[];
    activeId: string;
    saveEnvironment: (env: Omit<Environment, "id"> & { id?: string }) => void;
    deleteEnvironment: (id: string) => void;
    setActiveId: (id: string) => void;
}

const DEFAULT_ENVIRONMENT: Environment = {
    id: "default",
    name: "Test",
    ssoUrl: "https://testidentityapi.logiztikalliance.com/apiIdentitySSO/Account/LoginTarjeta",
    queueUrl: "https://testpubapi.logiztikalliance.com/ChangeTrafficAwbEvent",
    queueIdentifier: "ChangeTrafficAwbEvent",
};

export const useEnvironmentStore = create<EnvironmentState>()(
    persist(
        (set) => ({
            environments: [DEFAULT_ENVIRONMENT],
            activeId: DEFAULT_ENVIRONMENT.id,
            saveEnvironment: ({ id, ...data }) =>
                set((state) => {
                    if (id && state.environments.some((e) => e.id === id)) {
                        return { environments: state.environments.map((e) => (e.id === id ? { id, ...data } : e)) };
                    }
                    return { environments: [...state.environments, { id: crypto.randomUUID(), ...data }] };
                }),
            deleteEnvironment: (id) =>
                set((state) => {
                    // The last environment cannot be deleted: the app always needs an active one.
                    if (state.environments.length <= 1) return state;
                    const environments = state.environments.filter((e) => e.id !== id);
                    return { environments, activeId: state.activeId === id ? environments[0].id : state.activeId };
                }),
            setActiveId: (activeId) => set({ activeId }),
        }),
        {
            name: "environments",
            partialize: (state) => ({ environments: state.environments, activeId: state.activeId }),
            // Rehydrated on mount (see EnvironmentManager) to avoid SSR hydration mismatches.
            skipHydration: true,
        }
    )
);

export const useActiveEnvironment = () =>
    useEnvironmentStore((state) => state.environments.find((e) => e.id === state.activeId) ?? state.environments[0]);
