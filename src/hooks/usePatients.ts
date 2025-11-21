import { useState, useEffect } from "react";
import { Patient } from "@/lib/types";
import { getPatients } from "@/lib/api";

export function usePatients() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchPatients() {
      try {
        setIsLoading(true);
        const data = await getPatients();
        setPatients(data);
      } catch (err) {
        setError(err as Error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchPatients();
  }, []);

  return { patients, isLoading, error };
}

