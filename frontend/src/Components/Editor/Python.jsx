import React, { useState } from 'react';
import LangList from './LangList';
import { toast } from 'react-hot-toast';
import { FiPlay, FiCopy, FiDownload, FiTrash2 } from 'react-icons/fi';

function Python() {
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!code.trim()) {
      toast.error("Please enter some code first");
      return;
    }

    setLoading(true);
    const toastId = toast.loading('Executing Python code...');

    try {
      const response = await fetch("http://localhost:5000/runpy", {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language: "py", code })
      });
      const data = await response.json();

      if (response.ok) {
        setOutput(data.output);
        toast.success("Execution Complete", { id: toastId });
      } else {
        setOutput(data.error || "An error occurred");
        toast.error("Execution Failed", { id: toastId });
      }
    } catch (err) {
      setOutput("Error connecting to server. Is the backend running?");
      toast.error("Connection Error", { id: toastId });
    } finally {
      setLoading(false);
    }
  }

  const clear = () => {
    setOutput("");
    toast.success('Output Cleared');
  }

  const copyContent = () => {
    navigator.clipboard.writeText(code);
    toast.success("Code Copied!");
  }

  const downloadCode = () => {
    const blob = new Blob([code], { type: "text/python" });
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.download = "main.py";
    link.click();
    toast.success('Downloading file...');
  }

  return (
    <div className="flex flex-col h-[85vh]">
      <LangList />

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-0">
        {/* Editor Section */}
        <div className="glass-panel flex flex-col overflow-hidden">
          <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
            <h2 className="font-bold text-gray-300">main.py</h2>
            <div className="flex gap-2">
              <button onClick={copyContent} className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors" title="Copy">
                <FiCopy />
              </button>
              <button onClick={downloadCode} className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors" title="Download">
                <FiDownload />
              </button>
            </div>
          </div>
          <textarea
            className="flex-1 bg-transparent p-4 font-mono text-sm resize-none focus:outline-none text-gray-200 leading-relaxed custom-scrollbar placeholder-gray-600"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder='# Write your Python code here&#10;print("Hello, CodoFile!")'
            spellCheck="false"
          />
        </div>

        {/* Output Section */}
        <div className="glass-panel flex flex-col overflow-hidden">
          <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
            <h2 className="font-bold text-gray-300">Output console</h2>
            <button onClick={clear} className="p-2 hover:bg-red-500/20 rounded-lg text-gray-400 hover:text-red-400 transition-colors" title="Clear Output">
              <FiTrash2 />
            </button>
          </div>
          <div className="flex-1 bg-black/40 p-4 font-mono text-sm overflow-auto text-green-400 whitespace-pre-wrap">
            {output || <span className="text-gray-600 italic">Run code to see output...</span>}
          </div>
          <div className="p-4 border-t border-white/10">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full glass-button bg-green-600/20 hover:bg-green-600/40 text-green-400 border-green-500/30 flex items-center justify-center gap-2 py-3 font-bold"
            >
              {loading ? 'Running...' : <><FiPlay /> Run Code</>}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Python