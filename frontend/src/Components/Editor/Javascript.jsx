import React, { useState, useEffect } from 'react';
import LangList from '../Editor/LangList';
import { toast } from 'react-hot-toast';
import { FiPlay, FiCopy, FiDownload, FiTrash2 } from 'react-icons/fi';

function Javascript() {
  const [code, setCode] = useState('');
  const [outputLines, setOutputLines] = useState([]);

  // Hook to capture console.log
  useEffect(() => {
    const originalConsoleLog = console.log;

    console.log = (...args) => {
      // Convert args to string for display
      const message = args.map(arg => {
        if (typeof arg === 'object') return JSON.stringify(arg, null, 2);
        return String(arg);
      }).join(' ');

      setOutputLines(prev => [...prev, message]);
      originalConsoleLog.apply(console, args);
    };

    return () => {
      console.log = originalConsoleLog;
    };
  }, []);

  const runCode = () => {
    if (!code.trim()) {
      toast.error("Please enter some code");
      return;
    }

    try {
      setOutputLines([]); // Clear previous output
      // eslint-disable-next-line
      eval(code);
      toast.success("Executed Successfully");
    } catch (err) {
      toast.error("Error in Code");
      setOutputLines(prev => [...prev, `Error: ${err.message}`]);
    }
  };

  const clear = () => {
    setOutputLines([]);
    toast.success("Output Cleared");
  }

  const copyContent = () => {
    navigator.clipboard.writeText(code);
    toast.success("Copied to Clipboard");
  }

  const codeToFile = () => {
    const blob = new Blob([code], { type: "text/javascript" });
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.download = `script-${Date.now()}.js`;
    link.click();
    toast.success("Downloading file...");
  }

  return (
    <div className="flex flex-col h-[85vh]">
      <LangList />

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-0">
        {/* Editor Section */}
        <div className="glass-panel flex flex-col overflow-hidden">
          <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
            <h2 className="font-bold text-gray-300">index.js</h2>
            <div className="flex gap-2">
              <button onClick={copyContent} className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors" title="Copy">
                <FiCopy />
              </button>
              <button onClick={codeToFile} className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors" title="Download">
                <FiDownload />
              </button>
            </div>
          </div>
          <textarea
            className="flex-1 bg-transparent p-4 font-mono text-sm resize-none focus:outline-none text-gray-200 leading-relaxed custom-scrollbar placeholder-gray-600"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder='console.log("Hello CodoPlayer");'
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
            {outputLines.length > 0 ? (
              outputLines.map((line, i) => (
                <div key={i} className="mb-1">{line}</div>
              ))
            ) : (
              <span className="text-gray-600 italic">Run code to see output...</span>
            )}
          </div>
          <div className="p-4 border-t border-white/10">
            <button
              onClick={runCode}
              className="w-full glass-button bg-yellow-600/20 hover:bg-yellow-600/40 text-yellow-400 border-yellow-500/30 flex items-center justify-center gap-2 py-3 font-bold"
            >
              <FiPlay /> Run Javascript
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Javascript


/*
Previous code

import React, { useEffect, useState } from 'react';
import LangList from '../Editor/LangList';
import voice from '../../assets/image.png';
import CodeMirror from '@uiw/react-codemirror';
import { darcula } from '@uiw/codemirror-theme-darcula';
import { javascript } from '@codemirror/lang-javascript';
import copy_icon from '../../assets/copy_icon.gif';
import download_icon from '../../assets/download_logo.png';


function Javascript() {

  const [code,setcode] = useState("");
  const [output,setOutput] = useState("");

  const runCode = ()=>{
    try {
      const result = eval(code);
      if (result !== undefined) {
        setOutput(result.toString());
      } else {
        setOutput(output);
      }
    } catch (error) {
      setOutput(error.toString());
    }
  };

  const originalConsoleLog = console.log;

  useEffect(()=>{
    console.log = function(message){
      const consoleOutput = document.getElementById('consoleOutput');
      const btn = document.querySelector('.btn1');
      btn.addEventListener('click',()=>{
        consoleOutput.innerText = "";
      })
      const paragraph = document.createElement('p');
      // const paragraph = document.querySelector(".rightplayground")
      paragraph.textContent = message;

      consoleOutput.appendChild(paragraph);
      originalConsoleLog.apply(console,arguments);
    };
  },[])

  const clear = ()=>{
    const box = document.querySelector("#consoleOutput");
    box.innerHTML = "";
  }

  return (
    <>
      <div className="jsContainer"> 
            <div className="jsBody">
                <div className="leftLang">
                    <LangList/>
                </div>
                <div className="PlaygroundMain">
                  <div className='runHeaderJS'>
                    <div className='jsleftheaderfile jsfile'>
                      <mark><h2>index.js</h2></mark>
                      <div className='runbtn'>
                      <button className='vbtn'>
                      <img className='voicebtn' src={copy_icon} alt='voice'/>
                      </button>
                      <button className='vbtn'>
                      <img className='voicebtn' src={download_icon} alt='voice'/>
                      </button>
                        <button className='btn btn1' onClick={runCode}>RUN</button>
                      </div>
                    </div>
                    <div className='jsrightheaderfile jsfile'>
                      <mark><p>OUTPUT</p></mark>
                      <button className='clear' onClick={clear}>Clear</button>
                    </div>
                  </div>
                  <div className='jsplayground playground'>
                    <div className='leftplayground snippet'>
                      <CodeMirror
                        value={code}
                        height='80vh'
                        theme={darcula}
                        // extensions={[javascript({jsx:true})]}
                        extensions={[javascript()]}
                        onChange={(value) =>{
                          setcode(value)
                        }}
                      />
                    </div>
                    <div className='rightplayground snippet' id='consoleOutput' >
                      {/* {setcode} */
/* {setOutput} */
/* {output}
</div>
</div>
</div>
</div>
</div>
</>
)
}
 
export default Javascript
*/