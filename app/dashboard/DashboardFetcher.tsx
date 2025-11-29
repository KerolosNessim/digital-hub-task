import { getProjects } from "@/lib/services/projects";
import DashboardClient from "./DashboardClient";

export default async function DashboardFetcher() {
  // Fetch data on the server
  const initialData = await getProjects({
    page: 1,
    pageSize: 1000,
    search: "",
    status: "all",
    sortBy: "name",
    sortDir: "asc",
  });

  return <DashboardClient initialData={initialData} />;
}
