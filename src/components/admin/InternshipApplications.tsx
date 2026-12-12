import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from "../../utils/axiosAuth";

interface Application {
  _id: string;
  name: string;
  enrollmentId: string;
  phone: string;
  email: string;
  areaOfInterest: string;
  backlogs: string;
  college: string;
  cgpa: number;
  resumeName: string;
  createdAt: string;
}

const HEADINGS = [
  "Name",
  "Enrollment ID",
  "Phone",
  "Email",
  "Area of Interest",
  "Backlogs",
  "College/University",
  "CGPA",
  "Date",
  "Resume",
];

const InternshipApplications: React.FC = () => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [status, setStatus] = useState("Loading...");

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/admin/internships`)
      .then((res) => {
        setApplications(res.data.data);
        setStatus(res.data.data.length ? "" : "No applications yet.");
      })
      .catch(() =>
        setStatus("Could not load applications. Try logging in again.")
      );
  }, []);

  // The download needs the admin token, so a plain link will not work.
  const downloadResume = async ({ _id, resumeName }: Application) => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/admin/internships/${_id}/resume`,
        { responseType: "blob" }
      );
      const url = URL.createObjectURL(res.data);
      const link = document.createElement("a");
      link.href = url;
      link.download = resumeName;
      link.click();
      URL.revokeObjectURL(url);
    } catch {
      toast.error("Could not download the resume.");
    }
  };

  return (
    <section className="bg-gray-900/80 rounded-2xl shadow-lg p-8 border border-purple-700">
      <h2 className="text-2xl font-bold text-purple-400 mb-6">
        Internship Applications
      </h2>
      <div className="overflow-x-auto rounded-lg shadow">
        <table className="min-w-full bg-gray-800 rounded-lg text-gray-200">
          <thead className="bg-gray-900">
            <tr>
              {HEADINGS.map((h) => (
                <th
                  key={h}
                  className="p-3 text-left border-b border-purple-700 whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {applications.map((a) => (
              <tr key={a._id} className="border-b border-gray-700">
                <td className="p-3">{a.name}</td>
                <td className="p-3">{a.enrollmentId}</td>
                <td className="p-3 whitespace-nowrap">{a.phone}</td>
                <td className="p-3">{a.email}</td>
                <td className="p-3">{a.areaOfInterest}</td>
                <td className="p-3">{a.backlogs}</td>
                <td className="p-3">{a.college}</td>
                <td className="p-3">{a.cgpa}</td>
                <td className="p-3">{new Date(a.createdAt).toLocaleString()}</td>
                <td className="p-3">
                  <button
                    className="btn btn-xs bg-purple-600 hover:bg-purple-700 text-white rounded px-3 py-1"
                    onClick={() => downloadResume(a)}
                  >
                    Download
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {status && <p className="text-gray-400 mt-4">{status}</p>}
    </section>
  );
};

export default InternshipApplications;
