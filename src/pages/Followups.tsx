
import { useEffect, useState } from "react";

import { apiRequest } from "../services/api";

import type {
  FollowupCaseRow,
  RemarkCategory,
  RemarkReason,
  CallHistoryItem,
  CallCreatePayload,
} from "../types";

function getTodayDate() {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function Followups() {

  // ==========================================
  // STATES
  // ==========================================

  const [cases, setCases] = useState<FollowupCaseRow[]>([]);

  const [categories, setCategories] = useState<RemarkCategory[]>([]);

  const [reasons, setReasons] = useState<RemarkReason[]>([]);

  const [history, setHistory] = useState<CallHistoryItem[]>([]);

  const [loading, setLoading] = useState(false);

  const [saving, setSaving] = useState(false);

  const [showForm, setShowForm] = useState(false);

  const [selectedCase, setSelectedCase] = useState<number | null>(null);

  const [historyCase, setHistoryCase] = useState<number | null>(null);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  // ==========================================
  // FORM STATE
  // ==========================================

  const [form, setForm] = useState({
    callDate: getTodayDate(),

    contacted: "Yes" as "Yes" | "No",

    remarkCategoryId: "",

    remarkReasonId: "",

    additionalRemarks: "",

    followupDate: "",
  });

  // ==========================================
  // FETCH FOLLOW-UP CASES
  // ==========================================

  const fetchCases = async () => {

    try {

      setLoading(true);

      setError("");

      const data = await apiRequest<FollowupCaseRow[]>(
        "/api/followups/"
      );

      setCases(data);

    } catch (err) {

      setError(
        err instanceof Error
          ? err.message
          : "Unable to fetch follow-up cases"
      );

    } finally {

      setLoading(false);

    }

  };

  // ==========================================
  // FETCH REMARK CATEGORIES
  // ==========================================

  const fetchCategories = async () => {

    try {

      const data = await apiRequest<RemarkCategory[]>(
        "/api/followups/categories"
      );

      setCategories(data);

      // Load reasons for first category
      if (data.length > 0) {

        await fetchReasons(data[0].id);

        setForm(old => ({
          ...old,
          remarkCategoryId: String(data[0].id),
        }));

      }

    } catch (err) {

      setError(
        err instanceof Error
          ? err.message
          : "Unable to fetch remark categories"
      );

    }

  };

  // ==========================================
  // FETCH REMARK REASONS
  // ==========================================

  const fetchReasons = async (categoryId: number) => {

    try {

      const data = await apiRequest<RemarkReason[]>(
        `/api/followups/reasons/${categoryId}`
      );

      setReasons(data);

      setForm(old => ({
        ...old,
        remarkReasonId: data.length
          ? String(data[0].id)
          : "",
      }));

    } catch (err) {

      setReasons([]);

      setForm(old => ({
        ...old,
        remarkReasonId: "",
      }));

      setError(
        err instanceof Error
          ? err.message
          : "Unable to fetch remark reasons"
      );

    }

  };

  // ==========================================
  // INITIAL LOAD
  // ==========================================

  useEffect(() => {

    fetchCases();

    fetchCategories();

  }, []);

  // ==========================================
  // OPEN CALL FORM
  // ==========================================

  const openCallForm = (caseId: number) => {

    setSelectedCase(caseId);

    setForm({
      callDate: getTodayDate(),

      contacted: "Yes",

      remarkCategoryId: categories.length
        ? String(categories[0].id)
        : "",

      remarkReasonId: "",

      additionalRemarks: "",

      followupDate: "",
    });

    setShowForm(true);

    setHistoryCase(null);

    setError("");

    setSuccess("");

    if (categories.length > 0) {
      fetchReasons(categories[0].id);
    }

  };

  // ==========================================
  // CONTACTED STATUS CHANGE
  // ==========================================

  const handleContactedChange = (
    value: "Yes" | "No"
  ) => {

    setForm(old => ({
      ...old,

      contacted: value,

      remarkCategoryId: value === "Yes"
        ? old.remarkCategoryId
        : "",

      remarkReasonId: value === "Yes"
        ? old.remarkReasonId
        : "",

      followupDate: value === "No"
        ? ""
        : old.followupDate,
    }));

  };

  // ==========================================
  // CATEGORY CHANGE
  // ==========================================

  const handleCategoryChange = async (
    categoryId: string
  ) => {

    setForm(old => ({
      ...old,
      remarkCategoryId: categoryId,
      remarkReasonId: "",
    }));

    setReasons([]);

    if (categoryId) {

      await fetchReasons(Number(categoryId));

    }

  };

  // ==========================================
  // SAVE CUSTOMER CALL
  // ==========================================

  const saveCall = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault();

    if (selectedCase === null) return;

    setError("");

    setSuccess("");

    // Validate call details
    if (
      form.contacted === "Yes" &&
      (!form.remarkCategoryId || !form.remarkReasonId)
    ) {

      setError("Please select remark category and reason.");

      return;

    }

    if (
      form.followupDate &&
      form.followupDate < form.callDate
    ) {

      setError("Follow-up date cannot be before call date.");

      return;

    }

    const payload: CallCreatePayload = {

      call_date: form.callDate,

      contacted_status: form.contacted,

      remark_category_id:
        form.contacted === "Yes"
          ? Number(form.remarkCategoryId)
          : null,

      remark_reason_id:
        form.contacted === "Yes"
          ? Number(form.remarkReasonId)
          : null,

      additional_remarks:
        form.additionalRemarks.trim() || null,

      followup_date:
        form.followupDate || null,

    };

    try {

      setSaving(true);

      const response = await apiRequest<{
        message: string;
        call_id: number;
        call_number: number;
        case_status: string;
      }>(
        `/api/followups/${selectedCase}/calls`,
        {
          method: "POST",

          body: JSON.stringify(payload),
        }
      );

      setSuccess(
        `Call #${response.call_number} recorded successfully.`
      );

      setShowForm(false);

      setSelectedCase(null);

      // Refresh updated database records
      await fetchCases();

    } catch (err) {

      setError(
        err instanceof Error
          ? err.message
          : "Unable to save customer call"
      );

    } finally {

      setSaving(false);

    }

  };

  // ==========================================
  // FETCH CALL HISTORY
  // ==========================================

  const fetchHistory = async (caseId: number) => {

    try {

      setError("");

      setHistoryCase(caseId);

      setShowForm(false);

      const data = await apiRequest<CallHistoryItem[]>(
        `/api/followups/${caseId}/history`
      );

      setHistory(data);

    } catch (err) {

      setError(
        err instanceof Error
          ? err.message
          : "Unable to fetch call history"
      );

    }

  };

  // ==========================================
  // CLOSE FORM
  // ==========================================

  const closeForm = () => {

    setShowForm(false);

    setSelectedCase(null);

    setError("");

  };

  // ==========================================
  // RENDER
  // ==========================================

  return (

    <div>

      {/* PAGE HEADER */}

      <div className="page-header">

        <div>

          <h1>Follow-up Management</h1>

          <p>
            Contact customers and record service follow-ups.
          </p>

        </div>

      </div>

      {/* ERROR MESSAGE */}

      {error && (

        <div className="error-message">

          {error}

        </div>

      )}

      {/* SUCCESS MESSAGE */}

      {success && (

        <div className="success-message">

          {success}

        </div>

      )}

      {/* ==================================
          RECORD CALL FORM
      ================================== */}

      {showForm && (

        <div className="form-card">

          <h2>Record Customer Call</h2>

          <form
            onSubmit={saveCall}
            className="form-grid"
          >

            {/* CALL DATE */}

            <div>

              <label>Call Date</label>

              <input
                type="date"
                value={form.callDate}
                max={getTodayDate()}
                onChange={e =>
                  setForm(old => ({
                    ...old,
                    callDate: e.target.value,
                  }))
                }
                required
              />

            </div>

            {/* CONTACTED */}

            <div>

              <label>Contacted</label>

              <select
                value={form.contacted}
                onChange={e =>
                  handleContactedChange(
                    e.target.value as "Yes" | "No"
                  )
                }
              >

                <option value="Yes">Yes</option>

                <option value="No">No</option>

              </select>

            </div>

            {/* REMARK CATEGORY */}

            {form.contacted === "Yes" && (

              <>

                <div>

                  <label>Remark Category</label>

                  <select
                    value={form.remarkCategoryId}
                    onChange={e =>
                      handleCategoryChange(e.target.value)
                    }
                    required
                  >

                    <option value="">
                      Select Category
                    </option>

                    {categories.map(category => (

                      <option
                        key={category.id}
                        value={category.id}
                      >

                        {category.category_name}

                      </option>

                    ))}

                  </select>

                </div>

                {/* REMARK REASON */}

                <div>

                  <label>Remark Reason</label>

                  <select
                    value={form.remarkReasonId}
                    onChange={e =>
                      setForm(old => ({
                        ...old,
                        remarkReasonId: e.target.value,
                      }))
                    }
                    required
                  >

                    <option value="">
                      Select Reason
                    </option>

                    {reasons.map(reason => (

                      <option
                        key={reason.id}
                        value={reason.id}
                      >

                        {reason.reason_name}

                      </option>

                    ))}

                  </select>

                </div>

              </>

            )}

            {/* ADDITIONAL REMARKS */}

            <div className="full-width">

              <label>Additional Remarks</label>

              <textarea
                value={form.additionalRemarks}
                onChange={e =>
                  setForm(old => ({
                    ...old,
                    additionalRemarks: e.target.value,
                  }))
                }
                placeholder="Enter customer feedback..."
              />

            </div>

            {/* FOLLOW-UP DATE */}

            {form.contacted === "Yes" && (

              <div>

                <label>Next Follow-up Date</label>

                <input
                  type="date"
                  min={form.callDate}
                  value={form.followupDate}
                  onChange={e =>
                    setForm(old => ({
                      ...old,
                      followupDate: e.target.value,
                    }))
                  }
                />

              </div>

            )}

            {/* FORM BUTTONS */}

            <div className="form-actions">

              <button
                type="submit"
                className="primary-btn"
                disabled={saving}
              >

                {saving ? "Saving..." : "Save Call"}

              </button>

              <button
                type="button"
                className="secondary-btn"
                onClick={closeForm}
                disabled={saving}
              >

                Cancel

              </button>

            </div>

          </form>

        </div>

      )}

      {/* ==================================
          CALL HISTORY
      ================================== */}

      {historyCase !== null && (

        <div className="table-card">

          <div className="table-header">

            <h2>
              Call History - Case #{historyCase}
            </h2>

            <button
              className="secondary-btn"
              onClick={() => setHistoryCase(null)}
            >

              Close History

            </button>

          </div>

          <div className="table-container">

            <table>

              <thead>

                <tr>

                  <th>Call No.</th>

                  <th>Call Date</th>

                  <th>Contacted</th>

                  <th>Category</th>

                  <th>Reason</th>

                  <th>Remarks</th>

                  <th>Next Follow-up</th>

                  <th>Caller</th>

                </tr>

              </thead>

              <tbody>

                {history.length === 0 ? (

                  <tr>

                    <td colSpan={8}>
                      No call history found.
                    </td>

                  </tr>

                ) : (

                  history.map(call => (

                    <tr key={call.id}>

                      <td>{call.call_number}</td>

                      <td>{call.call_date}</td>

                      <td>{call.contacted_status}</td>

                      <td>{call.category || "-"}</td>

                      <td>{call.reason || "-"}</td>

                      <td>{call.additional_remarks || "-"}</td>

                      <td>{call.followup_date || "-"}</td>

                      <td>{call.caller_name}</td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        </div>

      )}

      {/* ==================================
          FOLLOW-UP CASES TABLE
      ================================== */}

      <div className="table-card">

        <div className="table-header">

          <h2>Assigned Follow-up Cases</h2>

          <span className="date-label">

            {cases.length} Cases

          </span>

        </div>

        <div className="table-container">

          <table>

            <thead>

              <tr>

                <th>Customer</th>

                <th>Mobile</th>

                <th>Vehicle</th>

                <th>VIN</th>

                <th>Caller</th>

                <th>Status</th>

                <th>Total Calls</th>

                <th>Next Follow-up</th>

                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {loading ? (

                <tr>

                  <td colSpan={9}>
                    Loading follow-up cases...
                  </td>

                </tr>

              ) : cases.length === 0 ? (

                <tr>

                  <td colSpan={9}>
                    No follow-up cases found.
                  </td>

                </tr>

              ) : (

                cases.map(item => (

                  <tr key={item.followup_case_id}>

                    <td>{item.customer_name}</td>

                    <td>{item.mobile_number}</td>

                    <td>{item.model || "-"}</td>

                    <td>{item.vin}</td>

                    <td>{item.caller_name || "Unassigned"}</td>

                    <td>

                      <span
                        className={`status ${
                          item.status
                            .toLowerCase()
                            .replace(/\s+/g, "-")
                        }`}
                      >

                        {item.status}

                      </span>

                    </td>

                    <td>{item.total_calls}</td>

                    <td>
                      {item.next_followup_date || "-"}
                    </td>

                    <td>

                      <div className="form-actions">

                        <button
                          className="primary-btn small-btn"
                          disabled={
                            item.status === "Completed" ||
                            item.status === "Cancelled"
                          }
                          onClick={() =>
                            openCallForm(item.followup_case_id)
                          }
                        >

                          Record Call

                        </button>

                        <button
                          className="secondary-btn small-btn"
                          onClick={() =>
                            fetchHistory(item.followup_case_id)
                          }
                        >

                          History

                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}

export default Followups;
