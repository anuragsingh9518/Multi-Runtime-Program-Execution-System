import React, { useEffect, useRef, useState } from 'react';
import LangList from './LangList';
import { toast } from 'react-hot-toast';
import { FaHtml5, FaCss3Alt, FaJs } from 'react-icons/fa';
import { FiPlay } from 'react-icons/fi';

function Html() {
  const html_code = useRef(null);
  const css_code = useRef(null);
  const js_code = useRef(null);
  const result = useRef(null);

  // Initialize with some default value or empty to prevent null issues
  const [htmlVal, setHtml] = useState(localStorage.getItem('html_code') || '');
  const [cssVal, setCss] = useState(localStorage.getItem('css_code') || '');
  const [jsVal, setJs] = useState(localStorage.getItem('js_code') || '');

  const run = () => {
    const html = html_code.current.value;
    const css = css_code.current.value;

    localStorage.setItem('html_code', html);
    localStorage.setItem('css_code', css);

    // Safety check for result.current
    if (result.current) {
      result.current.contentDocument.body.innerHTML = `<style>${css}</style>` + html;
    }
  }

  const jsrun = () => {
    toast.success('Running JavaScript...');
    const js = js_code.current.value;
    localStorage.setItem('js_code', js);

    if (result.current) {
      try {
        // eslint-disable-next-line
        result.current.contentWindow.eval(js);
      } catch (e) {
        toast.error("JS Error: " + e.message);
      }
    }
  }

  useEffect(() => {
    // Initial Run on Load
    if (htmlVal || cssVal) run();
    // eslint-disable-next-line
  }, []);

  return (
    <div className="flex flex-col h-[85vh]">
      <LangList />

      <div className="flex flex-1 min-h-0 overflow-hidden gap-4 pb-4 px-4">
        {/* Editors Column */}
        <div className="w-1/3 min-w-[350px] flex flex-col gap-4">

          {/* HTML Editor */}
          <div className="flex-1 glass-panel flex flex-col overflow-hidden group hover:border-orange-500/30 transition-colors">
            <div className="flex items-center gap-3 px-4 py-2 border-b border-white/10 bg-black/20">
              <FaHtml5 className="text-orange-500 text-xl" />
              <span className="font-bold text-gray-300 text-sm">HTML</span>
            </div>
            <textarea
              ref={html_code}
              className="flex-1 bg-transparent p-3 font-mono text-sm resize-none focus:outline-none text-gray-200 leading-relaxed custom-scrollbar placeholder-gray-600 w-full"
              placeholder="<h1>Hello World</h1>"
              defaultValue={htmlVal}
              onKeyUp={run}
              spellCheck="false"
            />
          </div>

          {/* CSS Editor */}
          <div className="flex-1 glass-panel flex flex-col overflow-hidden group hover:border-blue-500/30 transition-colors">
            <div className="flex items-center gap-3 px-4 py-2 border-b border-white/10 bg-black/20">
              <FaCss3Alt className="text-blue-500 text-xl" />
              <span className="font-bold text-gray-300 text-sm">CSS</span>
            </div>
            <textarea
              ref={css_code}
              className="flex-1 bg-transparent p-3 font-mono text-sm resize-none focus:outline-none text-gray-200 leading-relaxed custom-scrollbar placeholder-gray-600 w-full"
              placeholder="body { background: #fff; }"
              defaultValue={cssVal}
              onKeyUp={run}
              spellCheck="false"
            />
          </div>

          {/* JS Editor */}
          <div className="flex-1 glass-panel flex flex-col overflow-hidden group hover:border-yellow-400/30 transition-colors">
            <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-black/20">
              <div className="flex items-center gap-3">
                <FaJs className="text-yellow-400 text-xl" />
                <span className="font-bold text-gray-300 text-sm">JavaScript</span>
              </div>
              <button
                onClick={jsrun}
                className="bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-400 text-xs px-3 py-1 rounded-md border border-yellow-500/30 flex items-center gap-1 transition-all"
              >
                <FiPlay size={10} /> RUN
              </button>
            </div>
            <textarea
              ref={js_code}
              className="flex-1 bg-transparent p-3 font-mono text-sm resize-none focus:outline-none text-gray-200 leading-relaxed custom-scrollbar placeholder-gray-600 w-full"
              placeholder="console.log('Hello');"
              defaultValue={jsVal}
              spellCheck="false"
            />
          </div>

        </div>

        {/* Preview Column */}
        <div className="flex-1 glass-panel flex flex-col overflow-hidden bg-white relative">
          <div className="absolute top-0 left-0 bg-blue-600 text-white text-xs px-2 py-1 rounded-br-lg z-10 font-bold opacity-50 hover:opacity-100 transition-opacity pointer-events-none">
            Preview
          </div>
          <iframe
            title='result'
            data-testid="result"
            id='result'
            ref={result}
            className="w-full h-full border-none bg-white"
          ></iframe>
        </div>
      </div>
    </div>
  )
}

export default Html;