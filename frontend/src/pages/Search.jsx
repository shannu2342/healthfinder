import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosClient";
import SearchFilters from "../components/SearchFilters";
import ServiceCard from "../components/ServiceCard";
import DisclaimerBanner from "../components/DisclaimerBanner";

const Search = () => {
  const navigate = useNavigate();
  const [centers, setCenters] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [loadingCenters, setLoadingCenters] = useState(false);
  const [filters, setFilters] = useState({
    diseaseId: "",
    disease: "",
    page: 1
  });

  useEffect(() => {
    const fetchApprovedCenters = async () => {
      setLoadingCenters(true);
      try {
        const res = await api.get("/centers", { params: { page: 1 } });
        setCenters(res.data.centers || []);
        setPagination(res.data.pagination || { page: 1, pages: 1, total: 0 });
      } catch (_err) {
        setCenters([]);
      } finally {
        setLoadingCenters(false);
      }
    };

    fetchApprovedCenters();
  }, []);

  const handleSearchSubmit = (submittedFilters) => {
    const params = new URLSearchParams();
    const payload = submittedFilters || filters;
    if (payload.diseaseId) params.set("diseaseId", payload.diseaseId);
    if (payload.disease) params.set("disease", payload.disease);
    params.set("page", "1");
    navigate(`/search/results?${params.toString()}`);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 sm:py-8 space-y-6">
      <div className="text-center pt-2">
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-teal-700">
          Kaaya Kalpa
        </h1>
        <p className="text-sm text-slate-500 mt-2">Find trusted treatment centers by disease</p>
      </div>

      <DisclaimerBanner />

      <SearchFilters filters={filters} onChange={setFilters} onSearch={handleSearchSubmit} />

      <section className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-slate-900">Browse Approved Centers</h2>
          {!loadingCenters && pagination.total > 0 && (
            <span className="text-sm text-slate-500">{pagination.total} centers available</span>
          )}
        </div>

        {loadingCenters && (
          <div className="text-sm text-slate-500">Loading approved centers...</div>
        )}

        {!loadingCenters && centers.length === 0 && (
          <div className="text-sm text-slate-500 bg-slate-50 p-4 rounded-lg">
            No approved centers available right now.
          </div>
        )}

        {!loadingCenters && centers.length > 0 && (
          <div className="grid md:grid-cols-2 gap-4 mt-2">
            {centers.map((center) => (
              <ServiceCard key={center._id} service={center} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Search;
