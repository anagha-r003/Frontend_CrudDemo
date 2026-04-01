import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchFiles, uploadFile, deleteFile } from "./fileSlice";
import API from "../../services/api";
import { useNavigate, useLocation } from "react-router-dom";
import { handleCommonLogout } from "../../utils/logout";

function FileDashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { files, loading, error } = useSelector((state) => state.files);

  const [searchText, setSearchText] = useState("");

  // load files when page opens
  useEffect(() => {
    dispatch(fetchFiles());
  }, [dispatch]);

  // upload files
  const handleUpload = async (e) => {
    const uploadedFiles = Array.from(e.target.files);

    for (let file of uploadedFiles) {
      const result = await dispatch(uploadFile(file));

      if (uploadFile.rejected.match(result)) {
        alert(result.payload);
        return;
      }
    }

    dispatch(fetchFiles());
  };

  // delete file from backend
  const handleDelete = (id) => {
    dispatch(deleteFile(id));
  };

  // view file from backend
  const handleView = async (file) => {
    try {
      const response = await API.get(`/files/${file.id}/download-link`);
      window.open(response.data.data, "_blank");
    } catch (error) {
      alert("Unable to view file");
    }
  };

  // search filter
  const filteredFiles = files.filter((file) =>
    file.fileName.toLowerCase().includes(searchText.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-[#0b1326] text-[#dae2fd]">
      {/* TOP NAVBAR */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-[#0b1326] px-8 flex items-center justify-between z-50">
        <div className="flex items-center gap-8">
          {/* LOGO */}
          <h1 className="text-3xl font-bold text-[#c0c1ff]">TaskVault</h1>

          {/* NAV LINKS */}
          <div className="flex gap-6">
            <button
              onClick={() => navigate("/tasks")}
              className={`pb-1 ${
                location.pathname === "/tasks"
                  ? "border-b-2 border-[#4b4dd8] text-white"
                  : "text-gray-300"
              }`}
            >
              Tasks
            </button>

            <button
              onClick={() => navigate("/files")}
              className={`pb-1 ${
                location.pathname === "/files"
                  ? "border-b-2 border-[#4b4dd8] text-white"
                  : "text-gray-300"
              }`}
            >
              Files
            </button>
          </div>
        </div>

        {/* SEARCH */}
        {/* SEARCH + LOGOUT */}
        <div className="flex items-center gap-4">
          <input
            placeholder={
              location.pathname === "/tasks"
                ? "Search tasks..."
                : "Search files..."
            }
            className="bg-[#060e20] px-4 py-2 rounded w-64 outline-none"
          />

          <button
            onClick={handleCommonLogout}
            className="border border-red-400 text-red-300 px-4 py-2 rounded-lg hover:bg-red-500/10 transition-all"
          >
            Logout
          </button>
        </div>
      </header>

      {/* MAIN */}
      <main className="pt-20 px-8">
        <h2 className="text-4xl font-bold mb-2">My Files</h2>
        <p className="text-gray-400 mb-10">
          Upload, manage, search, and view your files securely in one place.
        </p>

        {/* UPLOAD ZONE */}
        <label className="border-2 border-dashed border-gray-600 rounded-xl p-16 flex flex-col items-center justify-center cursor-pointer hover:bg-[#171f33] transition-all">
          <span className="text-5xl mb-4">☁️</span>
          <h3 className="text-xl font-semibold mb-2">Deploy new assets</h3>
          <p className="text-gray-400">
            Drag and drop files here or browse local system
          </p>
          <input type="file" hidden multiple onChange={handleUpload} />
        </label>

        {/* FILE LIST */}
        <section className="mt-16">
          <div className="flex justify-between mb-8">
            <h2 className="text-2xl font-bold">File Viewing</h2>
            <span className="text-sm text-gray-400">
              {filteredFiles.length} items total
            </span>
          </div>

          {loading && <p className="text-gray-400">Loading files...</p>}

          <div className="space-y-3">
            {filteredFiles.length === 0 ? (
              <p className="text-gray-400">No files uploaded</p>
            ) : (
              filteredFiles.map((file) => (
                <div
                  key={file.id}
                  className="flex justify-between items-center bg-[#171f33] p-4 rounded-lg"
                >
                  <div>
                    <p className="font-medium">{file.fileName}</p>
                    <p className="text-xs text-gray-400">
                      {(file.fileSize / 1024).toFixed(2)} KB
                    </p>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => handleView(file)}
                      className="text-cyan-400 hover:text-cyan-500"
                    >
                      View
                    </button>

                    <button
                      onClick={() => handleDelete(file.id)}
                      className="text-red-400 hover:text-red-500"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default FileDashboard;
